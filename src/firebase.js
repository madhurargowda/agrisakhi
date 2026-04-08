import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD5-pfYjXuLFz1I8KEHScnh2PSRQFLW6bU",
  authDomain: "agrisakhi-feb5e.firebaseapp.com",
  projectId: "agrisakhi-feb5e",
  storageBucket: "agrisakhi-feb5e.firebasestorage.app",
  messagingSenderId: "779156364674",
  appId: "1:779156364674:web:5950df16cc0d23c13dc39b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);