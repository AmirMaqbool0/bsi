/**
 * Firebase SDK access for /admin only (sign-in, reading drafts, saving, image uploads).
 * Public pages must not import this file: they read through lib/managedPosts.ts instead.
 */
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  deleteObject,
  getDownloadURL,
  getStorage,
  ref,
  uploadBytes,
} from 'firebase/storage';
import { getPost } from '@/content/blog';
import { app, auth, db } from './firebaseClient';
import {
  DEFAULT_CATEGORIES,
  normalizeCategories,
  normalizePost,
  slugify,
  type BlogCategory,
  type ManagedPost,
} from './managedPosts';
import { uploadMedia } from './mediaAdmin';

const storage = getStorage(app);
// The defaults keep retrying for minutes when no bucket exists.
storage.maxOperationRetryTime = 5_000;
storage.maxUploadRetryTime = 30_000;

const COLLECTION = 'blog_posts';
/** Firestore rejects documents over 1 MiB; leave room for field names and metadata. */
const MAX_DOCUMENT_BYTES = 1_000_000;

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
 * Tells the website to rebuild its blog pages, sitemap and llms.txt now. Returns false when it
 * couldn't; the pages then catch up on their own within a few minutes.
 */
export async function refreshWebsite(): Promise<boolean> {
  try {
    const token = await auth.currentUser?.getIdToken();
    if (!token) return false;
    const response = await fetch('/api/revalidate-blog', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.ok;
  } catch {
    return false;
  }
}

/* ---------- Categories ---------- */

const categoriesDoc = () => doc(db, 'blog_settings', 'categories');

export async function listCategories(): Promise<BlogCategory[]> {
  const snapshot = await getDoc(categoriesDoc());
  return normalizeCategories(snapshot.data()?.items) ?? DEFAULT_CATEGORIES;
}

/**
 * Saves the category list. `moves` maps old category names to new ones (a rename, or where a
 * removed category's articles go); posts and list change together or not at all.
 */
export async function saveCategories(
  categories: BlogCategory[],
  moves: Record<string, string> = {}
): Promise<void> {
  const batch = writeBatch(db);
  if (Object.keys(moves).length) {
    for (const post of await listAllPosts()) {
      const category = moves[post.category];
      if (category) batch.update(doc(db, COLLECTION, post.slug), { category });
    }
  }
  batch.set(categoriesDoc(), {
    items: categories,
    updatedAt: serverTimestamp(),
  });
  await batch.commit();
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
    if (getPost(slug)) {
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
      `This article is ${Math.round(bytes / 1024)} KB (exceeds Firestore's 1,000 KB free document limit), usually because of images stored inside it. To save for free: paste external image URLs (e.g. from Unsplash or Postimages) or enter a free ImgBB key in Image Settings so photos are hosted in the cloud!`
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

const UPLOAD_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/gif',
];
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
        blob
          ? resolve(blob)
          : reject(new Error('Could not process the image.')),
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

/** Uploads to ImgBB using a user-provided free API key (from https://api.imgbb.com/) */
async function uploadToImgBB(
  file: File | Blob,
  key: string,
  name?: string
): Promise<string> {
  const formData = new FormData();
  formData.append('image', file);
  if (name) formData.append('name', name);
  const res = await fetch(
    `https://api.imgbb.com/1/upload?key=${encodeURIComponent(key.trim())}`,
    {
      method: 'POST',
      body: formData,
    }
  );
  const data = await res.json();
  if (data?.success && data?.data?.url) {
    return data.data.url;
  }
  throw new Error(data?.error?.message || 'ImgBB upload failed');
}

/**
 * Uploads an image. Supports:
 * 1. ImgBB free cloud hosting (if imgbb_api_key is set in localStorage)
 * 2. Firebase Storage (if enabled / Blaze plan)
 * 3. The media library (Firestore, free)
 * 4. Embedded in the article, when even that is refused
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

  // 1. Check if user configured a free ImgBB API key
  if (typeof window !== 'undefined') {
    const imgbbKey = window.localStorage.getItem('imgbb_api_key')?.trim();
    if (imgbbKey) {
      try {
        const url = await uploadToImgBB(file, imgbbKey, name);
        return { url, hosted: true };
      } catch (imgbbErr) {
        console.warn(
          'ImgBB upload failed, falling back to local compression:',
          imgbbErr
        );
      }
    }
  }

  // 2. Try Firebase Storage if available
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
      console.warn(
        'Firebase Storage is unavailable, falling back to free embedded WebP:',
        error
      );
    }
  }

  // 3. The media library: free, and it doesn't count towards the article's size limit
  try {
    return { url: (await uploadMedia(file, name)).url, hosted: true };
  } catch (error) {
    console.warn(
      'The media library is unavailable, embedding the image:',
      error
    );
  }

  // 4. Fallback: Ultra-compact WebP embedded in article (100% free, zero external accounts needed)
  let inline = await resizeToWebp(file, 1200, 0.72);
  if (inline.size > 220 * 1024) inline = await resizeToWebp(file, 960, 0.6);
  if (inline.size > 150 * 1024) inline = await resizeToWebp(file, 800, 0.5);
  return { url: await toDataUrl(inline), hosted: false };
}

/** Storage has no rename: uploads the same image under the new name, then removes the old. */
export async function renameBlogImage(
  url: string,
  newName: string
): Promise<string> {
  const upload = hostedUploads.get(url);
  if (!upload) {
    return url;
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
