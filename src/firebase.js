import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // 👈 importante

const firebaseConfig = {
  apiKey: "AIzaSyC1xqZuMGNBoLsijD_ddczg-I9CsKX8Iow",
  authDomain: "pagina-web-login-5f2db.firebaseapp.com",
  projectId: "pagina-web-login-5f2db",
  storageBucket: "pagina-web-login-5f2db.firebasestorage.app",
  messagingSenderId: "1056434234220",
  appId: "1:1056434234220:web:d313750891d57763038949"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app); // 👈 esto es clave