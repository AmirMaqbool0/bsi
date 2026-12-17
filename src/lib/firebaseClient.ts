/** Firebase SDK for /admin only. Public pages read through firestoreRest.ts instead. */
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from './firebaseConfig';

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

/** Firestore's own messages are technical; these say what to do. */
export function explainError(cause: unknown, fallback: string): string {
  const code =
    cause && typeof cause === 'object' && 'code' in cause
      ? String((cause as { code: unknown }).code)
      : '';
  if (code.endsWith('permission-denied')) {
    return 'The database refused this. The Firestore rules may not be published yet, or your account is no longer an admin.';
  }
  if (code.endsWith('unavailable') || code.endsWith('network-request-failed')) {
    return 'No connection to the database. Check your internet and try again.';
  }
  if (code.endsWith('unauthenticated')) {
    return 'You have been signed out. Sign in again and retry.';
  }
  return cause instanceof Error && cause.message ? cause.message : fallback;
}
