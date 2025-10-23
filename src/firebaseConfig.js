// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Firebase config dari proyekmu
const firebaseConfig = {
  apiKey: "AIzaSyDRB3CrDuDp_2MfPwddoU3ixde-2hNEsnM",
  authDomain: "tumbuhbersama-33a89.firebaseapp.com",
  projectId: "tumbuhbersama-33a89",
  storageBucket: "tumbuhbersama-33a89.firebasestorage.app",
  messagingSenderId: "483374000497",
  appId: "1:483374000497:web:dc7fdbf0535159f697aed0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export auth untuk Login/Register
export const auth = getAuth(app);
export default app;
