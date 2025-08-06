// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {initializeAuth, getReactNativePersistence} from "firebase/auth";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAsyU4hL3n1zHNQ7YqjhEh2b1m9MXS2wjM",
  authDomain: "expense-tracker-69576.firebaseapp.com",
  projectId: "expense-tracker-69576",
  storageBucket: "expense-tracker-69576.firebasestorage.app",
  messagingSenderId: "666073279176",
  appId: "1:666073279176:web:297fd32cf4d345fe92d3fd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// auth
export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
})

// db
export const firestore = getFirestore(app);