// client/src/lib/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyASgbyAjMZv2-4hjZn7d8rUGd584rX3_EM",
  authDomain: "smartfit-ai-1ab47.firebaseapp.com",
  projectId: "smartfit-ai-1ab47",
  storageBucket: "smartfit-ai-1ab47.firebasestorage.app",
  messagingSenderId: "973180097325",
  appId: "1:973180097325:web:0cb3ccbd445160c406f9a4"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);