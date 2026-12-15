import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";
import { SITE_CONFIG, hasFirebaseConfig } from "@/config/site";

let cachedApp: FirebaseApp | null = null;
let cachedDb: Firestore | null = null;
let cachedAuth: Auth | null = null;

function getFirebaseApp(): FirebaseApp | null {
  if (!hasFirebaseConfig()) return null;

  if (!cachedApp) {
    cachedApp =
      getApps().length > 0
        ? getApps()[0]
        : initializeApp({
            apiKey: SITE_CONFIG.firebase.apiKey,
            authDomain: SITE_CONFIG.firebase.authDomain,
            projectId: SITE_CONFIG.firebase.projectId,
            storageBucket: SITE_CONFIG.firebase.storageBucket,
            messagingSenderId: SITE_CONFIG.firebase.messagingSenderId,
            appId: SITE_CONFIG.firebase.appId,
          });
  }

  return cachedApp;
}

export function getFirebaseDb(): Firestore | null {
  const app = getFirebaseApp();
  if (!app) return null;
  if (!cachedDb) cachedDb = getFirestore(app);
  return cachedDb;
}

export function getFirebaseAuth(): Auth | null {
  const app = getFirebaseApp();
  if (!app) return null;
  if (!cachedAuth) cachedAuth = getAuth(app);
  return cachedAuth;
}
