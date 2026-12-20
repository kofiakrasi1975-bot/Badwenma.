// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDXkVApDLcEIEBD-tBXMVlXUHUis-4FGvI",
  authDomain: "badwenmaa.firebaseapp.com",
  projectId: "badwenmaa",
  storageBucket: "badwenmaa.firebasestorage.app",
  messagingSenderId: "1071540373034",
  appId: "1:1071540373034:web:8a3c7877f7f7a183e6e553",
  measurementId: "G-1GNPK34TXX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
