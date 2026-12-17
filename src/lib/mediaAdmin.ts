/**
 * The media library in /admin. Pictures are compressed in the browser and kept in Firestore
 * (no paid Storage needed): a small record for the list, and the file itself in a second
 * document that /media/<file> serves.
 */
import {
  collection,
  doc,
  getDocs,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import { db } from './firebaseClient';

export interface MediaItem {
  id: string;
  /** Address on the website, e.g. /media/team-photo-k3f9.webp */
  url: string;
  name: string;
  width: number;
  height: number;
  bytes: number;
  /** Milliseconds; 0 while the save is still being confirmed. */
  createdAt: number;
}

const LIST = 'site_media';
const FILES = 'site_media_data';
export const IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/gif',
];
const MAX_SOURCE_BYTES = 25 * 1024 * 1024;
/** A document holds 1 MiB and base64 adds a third. */
const MAX_FILE_BYTES = 720 * 1024;
const EXTENSIONS: Record<string, string> = {
  'image/webp': 'webp',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/gif': 'gif',
};

async function encode(
  bitmap: ImageBitmap,
  edge: number,
  quality: number
): Promise<{ blob: Blob; width: number; height: number }> {
  const scale = Math.min(1, edge / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const to = (type: string) =>
    new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, type, quality)
    );
  let blob = await to('image/webp');
  // Safari can't write WebP and answers with a (much larger) PNG.
  if (blob?.type === 'image/png' && blob.size > MAX_FILE_BYTES) {
    blob = await to('image/jpeg');
  }
  if (!blob) throw new Error('Could not process the image.');
  return { blob, width: canvas.width, height: canvas.height };
}

/** The sharpest version that fits. */
async function shrink(file: Blob) {
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error('This file could not be opened as an image.');
  });
  try {
    if (file.type === 'image/gif' && file.size <= MAX_FILE_BYTES) {
      // Re-encoding would stop the animation.
      return { blob: file, width: bitmap.width, height: bitmap.height };
    }
    for (const [edge, quality] of [
      [2000, 0.85],
      [1920, 0.75],
      [1600, 0.7],
      [1280, 0.65],
      [960, 0.6],
    ]) {
      const result = await encode(bitmap, edge, quality);
      if (result.blob.size <= MAX_FILE_BYTES) return result;
    }
  } finally {
    bitmap.close();
  }
  throw new Error('This image is too detailed to store. Try a smaller one.');
}

async function toBase64(blob: Blob): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read the image.'));
    reader.readAsDataURL(blob);
  });
  return dataUrl.slice(dataUrl.indexOf(',') + 1);
}

export async function uploadMedia(
  file: File | Blob,
  desiredName = ''
): Promise<MediaItem> {
  if (!IMAGE_TYPES.includes(file.type)) {
    throw new Error('Please choose a JPG, PNG, WebP, AVIF or GIF image.');
  }
  if (file.size > MAX_SOURCE_BYTES) {
    throw new Error('Please choose an image under 25 MB.');
  }
  const { blob, width, height } = await shrink(file);
  const name =
    desiredName.trim() ||
    ('name' in file ? file.name.replace(/\.[^.]+$/, '') : '') ||
    'image';
  const slug =
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'image';
  // Always a new address, so browsers never show an older picture from their cache.
  const id = `${slug}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
  const url = `/media/${id}.${EXTENSIONS[blob.type] ?? 'webp'}`;
  const record = { url, name, width, height, bytes: blob.size };
  const batch = writeBatch(db);
  batch.set(doc(db, LIST, id), { ...record, createdAt: serverTimestamp() });
  batch.set(doc(db, FILES, id), { data: await toBase64(blob) });
  await batch.commit();
  return { id, ...record, createdAt: Date.now() };
}

export async function listMedia(): Promise<MediaItem[]> {
  const snapshot = await getDocs(collection(db, LIST));
  return snapshot.docs
    .map((item) => {
      const data = item.data();
      return {
        id: item.id,
        url: String(data.url ?? ''),
        name: String(data.name ?? item.id),
        width: Number(data.width) || 0,
        height: Number(data.height) || 0,
        bytes: Number(data.bytes) || 0,
        createdAt: data.createdAt?.toMillis?.() ?? 0,
      };
    })
    .filter((item) => item.url.startsWith('/media/'))
    .sort((a, b) => b.createdAt - a.createdAt);
}

export async function deleteMedia(id: string): Promise<void> {
  const batch = writeBatch(db);
  batch.delete(doc(db, LIST, id));
  batch.delete(doc(db, FILES, id));
  await batch.commit();
}
