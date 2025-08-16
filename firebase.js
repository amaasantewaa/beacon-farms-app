// firebase.js
import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBdMy9oJGDaMKG29nxi-vTW8oaVftbKgQY",
  authDomain: "beacon-farms-mobile-22.firebaseapp.com",
  projectId: "beacon-farms-mobile-22",
  storageBucket: "beacon-farms-mobile-22.firebasestorage.app",
  messagingSenderId: "671216212910",
  appId: "1:671216212910:web:010ba354bad2c63e88463f",
  measurementId: "G-7DP8EX897S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth with persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// Firestore DB
const db = getFirestore(app);

export { auth, db };

