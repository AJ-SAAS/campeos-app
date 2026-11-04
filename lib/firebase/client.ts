import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { Firestore, getFirestore, initializeFirestore } from "firebase/firestore";

// These are public client keys (not secrets) — safe in NEXT_PUBLIC_ env
// vars and safe in the browser bundle. What actually protects the data
// is Firestore's security rules, not hiding this config.
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Next.js can run this module more than once in dev (hot reload); guard
// against re-initializing an app that already exists.
export const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(firebaseApp);
// ignoreUndefinedProperties: optional fields the app leaves as undefined
// (a sale's blank discount/bonus/deadline, an offer with no sign-off
// name...) are skipped on save instead of failing the whole write.
// Without it, Firestore rejected the first save of a brand-new campaign
// whenever a deal field was left blank — the posts were written and
// shown, but the campaign itself was never saved. Applies to every write
// in the app, so no single call site has to remember to strip them.
// initializeFirestore can only run once per app; on a hot reload it
// throws, and the already-configured instance is reused.
function makeDb(): Firestore {
  try {
    return initializeFirestore(firebaseApp, { ignoreUndefinedProperties: true });
  } catch {
    return getFirestore(firebaseApp);
  }
}

export const db = makeDb();
