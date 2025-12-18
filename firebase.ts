
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB59kBHCFnk8O57BSewzQNflBlChDo-aWw",
  authDomain: "websitey-9f8e4.firebaseapp.com",
  projectId: "websitey-9f8e4",
  storageBucket: "websitey-9f8e4.firebasestorage.app",
  messagingSenderId: "664030424176",
  appId: "1:664030424176:web:eafe31b4e1fe7f4de918b5",
  measurementId: "G-6F00KB4J17" 
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { app, db };
