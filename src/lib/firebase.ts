import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDpVIB4aHUm1Nx99gwXjhCn2OQjLHYjQNo",
  authDomain: "epiquio.firebaseapp.com",
  projectId: "epiquio",
  storageBucket: "epiquio.firebasestorage.app",
  messagingSenderId: "426947387374",
  appId: "1:426947387374:web:52b7ffb485233a6c46f8ff"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
