import { initializeApp } from "firebase/app";
import {getFirestore} from '@firebase/firestore'
const firebaseConfig = {
  apiKey: "AIzaSyARpN-DOsk1dqzaMwhEJmDGRWvLTTkQ5Fs",
  authDomain: "el7a2nyapp.firebaseapp.com",
  projectId: "el7a2nyapp",
  storageBucket: "el7a2nyapp.appspot.com",
  messagingSenderId: "1086966976898",
  appId: "1:1086966976898:web:9a6de993b9f102df9a3f9b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const firestore = getFirestore(app);