import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAkYs-rU1odJDT3udFKGyogAxm6LonrU-E",
  authDomain: "serendipity-web-c9187.firebaseapp.com",
  projectId: "serendipity-web-c9187",
  storageBucket: "serendipity-web-c9187.firebasestorage.app",
  messagingSenderId: "823627511440",
  appId: "1:823627511440:web:19d711ec64abfc2069ca15",
   measurementId: "G-NBLRG1575B"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;