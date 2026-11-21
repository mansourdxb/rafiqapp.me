// Sign-in actions for the website. Same Firebase Auth project as the app, so an account made on
// the site works in the app (and the other way round). Providers enabled for web: Google, Facebook,
// Email. Apple needs its web ("code flow") setup in Firebase first — see APPLE_WEB_ENABLED.
import type { AuthProvider, User } from "firebase/auth";
import { firebaseIfLoaded, loadFirebase, loadFirestore, type Fb } from "./firebase";
import { rememberPendingLink, takePendingLink } from "./pendingLink";
import { notifyAuthChanged } from "./store";

const fb = async (): Promise<Fb> => firebaseIfLoaded() ?? loadFirebase();

/** In-app browsers (Facebook, Instagram, Line, Android WebView…) can't open sign-in popups. */
function isInAppBrowser() {
  const ua = navigator.userAgent || "";
  return /FBAN|FBAV|Instagram|Line\/|; wv\)|Snapchat|TikTok|MicroMessenger/i.test(ua);
}

/**
 * Sign in with Apple on the web works only once Firebase → Authentication → Apple has the Services ID,
 * Team ID, Key ID and private key (the app's native iOS sign-in does not need them). Until then the
 * button stays hidden; set this to true after that setup. (Set up 2026-11-21: Services ID com.mansour.rafiqalmuslim.signin.)
 */
export const APPLE_WEB_ENABLED = true;

/**
 * Google, Facebook and Apple sign-in: popup first (works on desktop and on mobile Safari / Chrome when
 * started by a tap); falls back to a full-page redirect when the popup is blocked or the browser can't
 * do popups. Resolves with the user, or with null when a redirect was started (the page navigates away).
 */
async function signInWithProvider(make: (f: Fb) => AuthProvider): Promise<User | null> {
  // Use the already-loaded instance so the popup opens inside the click (no await before it).
  const f = firebaseIfLoaded() ?? (await loadFirebase());
  const { authMod, auth } = f;
  const provider = make(f);
  if (isInAppBrowser()) {
    await authMod.signInWithRedirect(auth, provider);
    return null;
  }
  try {
    const res = await authMod.signInWithPopup(auth, provider);
    return res.user;
  } catch (e) {
    const code = (e as { code?: string })?.code;
    if (code === "auth/popup-blocked" || code === "auth/operation-not-supported-in-this-environment" || code === "auth/web-storage-unsupported") {
      await authMod.signInWithRedirect(auth, provider);
      return null;
    }
    if (code === "auth/account-exists-with-different-credential") rememberPendingLink(f, provider.providerId, e);
    throw e;
  }
}

/**
 * After a successful sign-in: if a Facebook/Apple sign-in was refused earlier because this email already
 * had an account, attach that credential to the account now. Only when the signed-in email is the same
 * one. Returns the linked provider id, or null. Never throws (the sign-in itself already succeeded).
 */
export async function linkPendingCredential(): Promise<string | null> {
  const f = await fb();
  const user = f.auth.currentUser;
  const p = user ? takePendingLink(f) : null;
  if (!user || !p) return null;
  const result = (status: LinkResult["status"], code?: string): string | null => {
    saveLinkResult({ status, providerId: p.providerId, email: p.email, code });
    return status === "linked" ? p.providerId : null;
  };
  if (p.email && user.email && p.email !== user.email.toLowerCase()) return result("otherEmail");
  try {
    await f.authMod.linkWithCredential(user, p.cred);
    await user.reload().catch(() => {});
    notifyAuthChanged();
    return result("linked");
  } catch (e) {
    return result("failed", (e as { code?: string })?.code ?? "unknown");
  }
}

/** Outcome of the last linking attempt, shown once on the profile page. */
export type LinkResult = { status: "linked" | "otherEmail" | "failed"; providerId: string; email: string | null; code?: string };
const LINK_RESULT_KEY = "rafiq.linkResult";

function saveLinkResult(r: LinkResult) {
  try {
    sessionStorage.setItem(LINK_RESULT_KEY, JSON.stringify(r));
  } catch {}
}

/** Returns and forgets the last linking outcome (client only). */
export function takeLinkResult(): LinkResult | null {
  if (typeof window === "undefined") return null;
  try {
    const s = sessionStorage.getItem(LINK_RESULT_KEY);
    sessionStorage.removeItem(LINK_RESULT_KEY);
    return s ? (JSON.parse(s) as LinkResult) : null;
  } catch {
    return null;
  }
}

export const signInWithGoogle = () =>
  signInWithProvider(({ authMod }) => {
    const p = new authMod.GoogleAuthProvider();
    p.setCustomParameters({ prompt: "select_account" });
    return p;
  });

export const signInWithFacebook = () =>
  signInWithProvider(({ authMod }) => {
    const p = new authMod.FacebookAuthProvider();
    p.addScope("email");
    return p;
  });

export const signInWithApple = () =>
  signInWithProvider(({ authMod }) => {
    const p = new authMod.OAuthProvider("apple.com");
    p.addScope("email");
    p.addScope("name");
    p.setCustomParameters({ locale: document.documentElement.lang || "en" });
    return p;
  });

export async function signInWithEmail(email: string, password: string): Promise<User> {
  const { authMod, auth } = await fb();
  const res = await authMod.signInWithEmailAndPassword(auth, email.trim(), password);
  return res.user;
}

/** Creates the account, sets its display name, and stores the name in users/{uid}.profile for the app. */
export async function registerWithEmail(name: string, email: string, password: string): Promise<User> {
  const { authMod, auth } = await fb();
  const res = await authMod.createUserWithEmailAndPassword(auth, email.trim(), password);
  const n = name.trim();
  if (n) {
    await authMod.updateProfile(res.user, { displayName: n });
    await saveProfileName(res.user.uid, n, res.user.email).catch(() => {});
    notifyAuthChanged();
  }
  return res.user;
}

export async function sendPasswordReset(email: string): Promise<void> {
  const { authMod, auth } = await fb();
  auth.languageCode = document.documentElement.lang || null;
  await authMod.sendPasswordResetEmail(auth, email.trim());
}

export async function signOut(): Promise<void> {
  const { authMod, auth } = await fb();
  await authMod.signOut(auth);
}

/** Renames the signed-in user (Auth display name + users/{uid}.profile.name, which the app reads). */
export async function updateDisplayName(name: string): Promise<void> {
  const { authMod, auth } = await fb();
  const user = auth.currentUser;
  if (!user) throw Object.assign(new Error("not signed in"), { code: "auth/no-current-user" });
  const n = name.trim();
  await authMod.updateProfile(user, { displayName: n });
  await saveProfileName(user.uid, n, user.email).catch(() => {});
  notifyAuthChanged();
}

async function saveProfileName(uid: string, name: string, email: string | null) {
  const { db, fsMod } = await loadFirestore();
  // merge: only touches profile.name / profile.email, never the app's synced data
  await fsMod.setDoc(fsMod.doc(db, "users", uid), { profile: { name, ...(email ? { email } : {}) } }, { merge: true });
}
