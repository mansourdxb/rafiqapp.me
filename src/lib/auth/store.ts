"use client";
// One shared auth state for the whole page: undefined = still loading, null = signed out.
import { useSyncExternalStore } from "react";
import type { User } from "firebase/auth";
import { loadFirebase } from "./firebase";
import { rememberPendingLink } from "./pendingLink";

type Snap = { user: User | null | undefined; redirectError?: unknown };

let snap: Snap = { user: undefined };
const SERVER_SNAP: Snap = { user: undefined };
const listeners = new Set<() => void>();
let started = false;

function emit(user: User | null | undefined, redirectError = snap.redirectError) {
  snap = { user, redirectError };
  listeners.forEach((l) => l());
}


/** Re-render subscribers after a profile change (onAuthStateChanged doesn't fire for display-name edits). */
export function notifyAuthChanged() {
  emit(snap.user);
}

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  loadFirebase()
    .then((f) => {
      const { auth, authMod } = f;
      authMod.onAuthStateChanged(auth, (u) => emit(u));
      // Finishes a redirect sign-in (fallback path); the user arrives via onAuthStateChanged. An
      // "email already registered" refusal keeps the credential for linking and is shown on the login form.
      authMod.getRedirectResult(auth).catch((e: unknown) => {
        if ((e as { code?: string })?.code !== "auth/account-exists-with-different-credential") return;
        const providerId = (e as { customData?: { _tokenResponse?: { providerId?: string } } })?.customData?._tokenResponse?.providerId ?? "facebook.com";
        rememberPendingLink(f, providerId, e);
        emit(snap.user, e);
      });
    })
    .catch(() => emit(null));
}

function subscribe(l: () => void) {
  listeners.add(l);
  start();
  return () => {
    listeners.delete(l);
  };
}

/** redirectError: the error from returning after a redirect sign-in, if it failed (the login form shows it). */
export function useAuth(): { user: User | null; loading: boolean; redirectError?: unknown } {
  const s = useSyncExternalStore(subscribe, () => snap, () => SERVER_SNAP);
  return { user: s.user ?? null, loading: s.user === undefined, redirectError: s.redirectError };
}
