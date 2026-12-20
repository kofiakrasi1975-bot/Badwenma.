// Badwenma — Firebase setup
// 1. Replace the placeholder values below with your Firebase web app config.
// 2. Keep this file separate from index.html so Firebase setup stays organized.
// 3. Do not put private server credentials or service-account keys in this file.

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDfDzNgEMzbunpQMry7xQgQPKHr0Zwh6wQ",
  authDomain: "badwenma-7a0d0.firebaseapp.com",
  projectId: "badwenma-7a0d0",
  storageBucket: "badwenma-7a0d0.firebasestorage.app",
  messagingSenderId: "928258647976",
  appId: "1:928258647976:web:d5f93021adc583a5dc5f9d"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
