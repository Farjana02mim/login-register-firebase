// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// Danger--- Do not share config in public
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDf7CBip8EQ94qYJuy0reCE_QKwX1iNBaY",
  authDomain: "email-b5cd9.firebaseapp.com",
  projectId: "email-b5cd9",
  storageBucket: "email-b5cd9.firebasestorage.app",
  messagingSenderId: "135722992235",
  appId: "1:135722992235:web:51d172dd2b60983520e72e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);