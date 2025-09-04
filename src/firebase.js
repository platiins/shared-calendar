import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAiMCb5eNBoKayCESKJ2CK6nYEF2zSR7Z4",
  authDomain: "sync-up-by-pt.firebaseapp.com",
  projectId: "sync-up-by-pt",
  storageBucket: "sync-up-by-pt.firebasestorage.app",
  messagingSenderId: "1071674078209",
  appId: "1:1071674078209:web:e7c21ab25f9753ed3efc00",
  measurementId: "G-QEEK5TY4RJ",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const provider = new GoogleAuthProvider();

export const signInWithGoogle = () => signInWithPopup(auth, provider);
