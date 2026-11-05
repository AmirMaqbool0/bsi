/**
 * Firebase SDK access for /admin only (sign-in, reading drafts, saving, image uploads).
 * Public pages must not import this file: they read through lib/managedPosts.ts instead.
 */
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import {
  deleteObject,
  getDownloadURL,
  getStorage,
  ref,
  uploadBytes,
} from 'firebase/storage';
import { getPost } from '@/content/blog';
import { firebaseConfig } from './firebaseConfig';
import { normalizePost, slugify, type ManagedPost } from './managedPosts';

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
// The defaults keep retrying for minutes when no bucket exists.
storage.maxOperationRetryTime = 5_000;
storage.maxUploadRetryTime = 30_000;

const COLLECTION = 'blog_posts';
/** Firestore rejects documents over 1 MiB; leave room for field names and metadata. */
const MAX_DOCUMENT_BYTES = 1_000_000;
/** /blog/view is the page that renders posts published since the last build. */
const RESERVED_SLUGS = new Set(['view']);

export async function isBlogAdmin(uid: string): Promise<boolean> {
  return (await getDoc(doc(db, 'admins', uid))).exists();
}

export async function listAllPosts(): Promise<ManagedPost[]> {
  const snapshot = await getDocs(collection(db, COLLECTION));
  return snapshot.docs
    .map((item) => normalizePost(item.data(), item.id))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function deleteManagedPost(slug: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION, slug));
}

/**
 * Saves a post. A changed slug creates the new document first and removes the old one only
 * after that succeeds, so a failed save can never lose the article.
 */
export async function saveManagedPost(
  post: ManagedPost,
  originalSlug: string | null
): Promise<string> {
  const slug = slugify(post.slug || post.title);
  if (!slug) throw new Error('Please provide a valid URL slug.');
  const slugChanged = slug !== originalSlug;

  if (slugChanged) {
    if (RESERVED_SLUGS.has(slug) || getPost(slug)) {
      throw new Error(
        `The URL "/blog/${slug}" is already used by a page on the site. Choose a different slug.`
      );
    }
    if ((await getDoc(doc(db, COLLECTION, slug))).exists()) {
      throw new Error(
        `An article already uses the URL "/blog/${slug}". Choose a different slug.`
      );
    }
  }

  const contentHtml = await moveInlineImagesToStorage(post.contentHtml);
  const payload = {
    ...post,
    slug,
    contentHtml,
    // Plain-text copy of the article (the Firestore rules require a `body` string).
    body: contentHtml
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim(),
  };

  const bytes = new Blob([JSON.stringify(payload)]).size;
  if (bytes > MAX_DOCUMENT_BYTES) {
    throw new Error(
      `This article is too large to save (${Math.round(bytes / 1024)} KB of a 1,000 KB limit), usually because of images stored inside it. Remove or shrink some images, or enable Firebase Storage so images are stored separately.`
    );
  }

  await setDoc(
    doc(db, COLLECTION, slug),
    {
      ...payload,
      updatedAt: serverTimestamp(),
      ...(slugChanged ? { createdAt: serverTimestamp() } : {}),
    },
    { merge: true }
  );
  if (originalSlug && slugChanged) {
    await deleteDoc(doc(db, COLLECTION, originalSlug));
  }
  return slug;
}

/* ---------- Images ---------- */

export interface UploadedImage {
  url: string;
  /** False when Storage is unavailable and the image is embedded in the article itself. */
  hosted: boolean;
}

const UPLOAD_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'];
const MAX_SOURCE_BYTES = 15 * 1024 * 1024;
const MAX_HOSTED_BYTES = 5 * 1024 * 1024;

/** Set after the first failure, so later images this session don't wait on Storage again. */
let storageUnavailable = false;

/** Hosted uploads by URL, kept so an uploaded image can be renamed this session. */
const hostedUploads = new Map<string, { blob: Blob; path: string }>();

async function resizeToWebp(
  source: Blob,
  maxEdge: number,
  quality: number
): Promise<Blob> {
  const bitmap = await createImageBitmap(source);
  const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) =>
        blob ? resolve(blob) : reject(new Error('Could not process the image.')),
      'image/webp',
      quality
    );
  });
}

const toDataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read the image.'));
    reader.readAsDataURL(blob);
  });

const extensionOf = (type: string) =>
  ({
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/avif': 'avif',
    'image/gif': 'gif',
  })[type] ?? 'webp';

/** Also serves as the Storage check: any failure other than "not found" means it's unavailable. */
async function pathIsFree(path: string): Promise<boolean> {
  try {
    await getDownloadURL(ref(storage, path));
    return false;
  } catch (error) {
    if ((error as { code?: string }).code === 'storage/object-not-found') {
      return true;
    }
    throw error;
  }
}

/** Puts a blob in Storage under an SEO-friendly name, never overwriting another image. */
async function putInStorage(blob: Blob, name: string): Promise<string> {
  const base = slugify(name) || 'blog-image';
  const extension = extensionOf(blob.type);
  let path = `blog/${base}.${extension}`;
  if (!(await pathIsFree(path))) {
    path = `blog/${base}-${Date.now().toString(36)}.${extension}`;
  }
  const imageRef = ref(storage, path);
  await uploadBytes(imageRef, blob, { contentType: blob.type });
  const url = await getDownloadURL(imageRef);
  hostedUploads.set(url, { blob, path });
  return url;
}

/**
 * Uploads to Firebase Storage. If Storage isn't available (a new bucket needs the Blaze plan)
 * it falls back to a compressed image embedded in the article, as the other admins do.
 */
export async function uploadBlogImage(
  file: File | Blob,
  desiredName = ''
): Promise<UploadedImage> {
  if (!UPLOAD_TYPES.includes(file.type)) {
    throw new Error('Please select a JPG, PNG, WebP, AVIF or GIF image.');
  }
  if (file.size > MAX_SOURCE_BYTES) {
    throw new Error('Please select an image under 15 MB.');
  }
  const name =
    desiredName ||
    ('name' in file ? file.name.replace(/\.[^.]+$/, '') : 'blog-image');

  if (!storageUnavailable) {
    try {
      // Animated GIFs stay as they are: re-encoding would flatten them to one frame.
      const blob =
        file.type === 'image/gif' ? file : await resizeToWebp(file, 2000, 0.86);
      if (blob.size <= MAX_HOSTED_BYTES) {
        return { url: await putInStorage(blob, name), hosted: true };
      }
    } catch (error) {
      storageUnavailable = true;
      console.warn('Firebase Storage is unavailable, embedding images:', error);
    }
  }

  let inline = await resizeToWebp(file, 1400, 0.72);
  if (inline.size > 300 * 1024) inline = await resizeToWebp(file, 1000, 0.6);
  return { url: await toDataUrl(inline), hosted: false };
}

/** Storage has no rename: uploads the same image under the new name, then removes the old. */
export async function renameBlogImage(
  url: string,
  newName: string
): Promise<string> {
  const upload = hostedUploads.get(url);
  if (!upload) {
    throw new Error(
      'Only an image uploaded in this session can be renamed. Upload it again with the name you want.'
    );
  }
  const renamed = await putInStorage(upload.blob, newName);
  await deleteObject(ref(storage, upload.path)).catch(() => undefined);
  hostedUploads.delete(url);
  return renamed;
}

/** Images pasted from Word arrive embedded: store them separately whenever Storage allows. */
async function moveInlineImagesToStorage(html: string): Promise<string> {
  if (!html.includes('data:image/')) return html;
  const holder = document.createElement('div');
  holder.innerHTML = html;
  for (const image of Array.from(
    holder.querySelectorAll<HTMLImageElement>('img[src^="data:image/"]')
  )) {
    try {
      const blob = await (await fetch(image.src)).blob();
      const uploaded = await uploadBlogImage(blob, image.alt);
      image.src = uploaded.url;
    } catch (error) {
      console.warn('Could not process an embedded image:', error);
    }
  }
  return holder.innerHTML;
}
