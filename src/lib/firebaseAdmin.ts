import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

let adminAuth: ReturnType<typeof getAuth> | null = null;
let adminDb: ReturnType<typeof getFirestore> | null = null;

if (getApps().length === 0) {
  const serviceAccountKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  if (serviceAccountKey) {
    try {
      const serviceAccount = JSON.parse(serviceAccountKey);
      const app = initializeApp({
        credential: cert(serviceAccount),
      });
      adminAuth = getAuth(app);
      adminDb = getFirestore(app);
      console.log("Firebase Admin initialized with service account key");
    } catch (error) {
      console.error("Failed to parse FIREBASE_SERVICE_ACCOUNT_KEY:", error);
    }
  } else if (process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
    try {
      const app = initializeApp({
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      });
      adminAuth = getAuth(app);
      adminDb = getFirestore(app);
      console.log("Firebase Admin initialized with project ID:", process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID);
    } catch (error) {
      console.error("Failed to initialize Firebase Admin with project ID:", error);
    }
  }
} else {
  const app = getApps()[0];
  adminAuth = getAuth(app);
  adminDb = getFirestore(app);
}

export { adminAuth, adminDb };
