'use client';

import { useState, type FormEvent } from 'react';
import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { Eye, EyeOff } from 'lucide-react';
import { auth, explainError } from '@/lib/firebaseClient';
import { fieldClass, Notice, primaryButton } from './ui';

const WRONG = 'Wrong email or password. Check them, or reset your password.';
const NOT_ENABLED =
  'Email sign-in is not enabled yet in Firebase Console > Authentication.';
const MESSAGES: Record<string, string> = {
  'auth/invalid-credential': WRONG,
  'auth/user-not-found': WRONG,
  'auth/wrong-password': WRONG,
  'auth/too-many-requests':
    'Too many attempts. Reset your password or try again later.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/user-disabled': 'This account has been switched off.',
  'auth/operation-not-allowed': NOT_ENABLED,
  'auth/configuration-not-found': NOT_ENABLED,
};

function messageOf(cause: unknown, fallback: string): string {
  const code = (cause as { code?: string } | null)?.code ?? '';
  return MESSAGES[code] ?? explainError(cause, fallback);
}

export function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function run(action: () => Promise<void>, fallback: string) {
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await action();
    } catch (cause) {
      setError(messageOf(cause, fallback));
    } finally {
      setBusy(false);
    }
  }

  function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void run(async () => {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    }, 'Could not sign in.');
  }

  function handleReset() {
    const address = email.trim();
    if (!address) {
      setError('Enter your email address first, then ask for the reset.');
      return;
    }
    void run(async () => {
      await sendPasswordResetEmail(auth, address);
      setNotice(
        `If ${address} has an account, a reset link is on its way. Check your inbox.`
      );
    }, 'Could not send the reset email.');
  }

  return (
    <section className="admin-root flex min-h-screen items-center justify-center px-5">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
        <p className="text-sm font-semibold text-[#0066ff]">BSi Innovation</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">
          Website dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Sign in to manage the website.
        </p>
        <form onSubmit={handleSignIn} className="mt-7 space-y-4">
          <label className="block text-sm font-semibold text-slate-900">
            Email
            <input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={`mt-1.5 ${fieldClass}`}
            />
          </label>
          <div>
            <label
              htmlFor="admin-password"
              className="block text-sm font-semibold text-slate-900"
            >
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className={`${fieldClass} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
          {notice && <Notice tone="success">{notice}</Notice>}
          {error && <Notice tone="error">{error}</Notice>}
          <button
            type="submit"
            disabled={busy}
            className={`w-full ${primaryButton}`}
          >
            {busy ? 'Please wait…' : 'Sign in'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            disabled={busy}
            className="w-full text-center text-xs font-semibold text-[#0066ff] hover:underline disabled:opacity-50"
          >
            Forgot your password? Email me a reset link
          </button>
        </form>
      </div>
    </section>
  );
}
