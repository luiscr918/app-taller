
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBRBEdtciuxJWUPO6ij9qRQHVqCnjCQWIw",
  authDomain: "evaluacion-app-dae11.firebaseapp.com",
  databaseURL: "https://evaluacion-app-dae11-default-rtdb.firebaseio.com",
  projectId: "evaluacion-app-dae11",
  storageBucket: "evaluacion-app-dae11.firebasestorage.app",
  messagingSenderId: "182573370795",
  appId: "1:182573370795:web:2a7f33e33f6028f478d6ee"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);