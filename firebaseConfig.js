// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// 🔹 Replace with your Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyABusm7pI7_3uajHsOoiUKeHrvyZgtBsA8",
  authDomain: "employeetracking-f271b.firebaseapp.com",
  projectId: "employeetracking-f271b",
  storageBucket: "employeetracking-f271b.firebasestorage.app",
  messagingSenderId: "500563438387",
  appId: "1:500563438387:web:496fa2745fefa4c25b6c46",
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
