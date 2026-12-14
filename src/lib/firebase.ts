import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";
import { SITE_CONFIG, hasFirebaseConfig } from "@/config/site";

let cachedApp: FirebaseApp | null = null;
let cachedDb: Firestore | null = null;

export function getFirebaseDb(): Firestore | null {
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

  if (!cachedDb) {
    cachedDb = getFirestore(cachedApp);
  }

  return cachedDb;
}
