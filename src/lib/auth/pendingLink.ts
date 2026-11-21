// "This email already has an account" (auth/account-exists-with-different-credential): the visitor tried
// Facebook or Apple, but their email already signed up another way (Google, email, or the other one).
// We keep the Facebook/Apple credential, the visitor signs in once the old way, and auth.ts then links
// it to that account — so both work from then on. Kept in sessionStorage too, for the redirect sign-in path.
import type { AuthCredential } from "firebase/auth";
import type { Fb } from "./firebase";

const KEY = "rafiq.pendingLink";

export type PendingLink = { cred: AuthCredential; providerId: string; email: string | null };

let pending: PendingLink | null = null;

export function rememberPendingLink(f: Fb, providerId: string, e: unknown) {
  const { authMod } = f;
  const err = e as Parameters<typeof authMod.OAuthProvider.credentialFromError>[0];
  const cred =
    providerId === "facebook.com"
      ? authMod.FacebookAuthProvider.credentialFromError(err)
      : providerId === "google.com"
        ? authMod.GoogleAuthProvider.credentialFromError(err)
        : authMod.OAuthProvider.credentialFromError(err);
  if (!cred) return;
  const email = ((e as { customData?: { email?: string } })?.customData?.email ?? null)?.toLowerCase() ?? null;
  pending = { cred, providerId, email };
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ providerId, email, cred: cred.toJSON() }));
  } catch {}
}

/** Returns and forgets the waiting credential (from memory, or from sessionStorage after a redirect). */
export function takePendingLink(f: Fb): PendingLink | null {
  let p = pending;
  pending = null;
  let stored: string | null = null;
  try {
    stored = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
  } catch {}
  if (!p && stored) {
    try {
      const j = JSON.parse(stored) as { providerId: string; email: string | null; cred: object };
      const cred = f.authMod.OAuthCredential.fromJSON(j.cred);
      if (cred) p = { cred, providerId: j.providerId, email: j.email };
    } catch {}
  }
  return p;
}

export function hasPendingLink(): string | null {
  if (pending) return pending.providerId;
  try {
    const s = sessionStorage.getItem(KEY);
    return s ? (JSON.parse(s) as { providerId: string }).providerId : null;
  } catch {
    return null;
  }
}
