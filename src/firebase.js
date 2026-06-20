import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAKrkLE9oXxpshrGx15aSWMDI0Sc11-GqA",
  authDomain: "weather-app-b45ec.firebaseapp.com",
  projectId: "weather-app-b45ec",
  storageBucket: "weather-app-b45ec.firebasestorage.app",
  messagingSenderId: "1048403408018",
  appId: "1:1048403408018:web:a4e7dc7a9ef4e5d5e4e24b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);