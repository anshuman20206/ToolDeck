// src/lib/firebase.ts
import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { config } from 'dotenv';

config();

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

let app: FirebaseApp;

if (!getApps().length) {
  if (firebaseConfig.projectId) {
    app = initializeApp(firebaseConfig);
  } else {
    console.error("Firebase project ID is not set. Please check your environment variables.");
  }
} else {
  app = getApps()[0];
}

const db = getFirestore(app!);

const logToolUsage = async (tool: string, referrer: 'home' | 'sidebar') => {
  // Disable logging in development to avoid unnecessary writes
  if (process.env.NODE_ENV === 'development' || !process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
    console.log(`Analytics disabled. Would log: { tool: '${tool}', referrer: '${referrer}' }`);
    return;
  }

  try {
    const isMobile = window.innerWidth < 1024; // Use lg breakpoint for desktop
    await addDoc(collection(db, "tool_usage"), {
      tool: tool,
      timestamp: serverTimestamp(),
      device: isMobile ? "mobile" : "desktop",
      referrer: referrer
    });
  } catch (error) {
    console.error("Error logging tool usage to Firestore:", error);
  }
};

export { db, logToolUsage };
