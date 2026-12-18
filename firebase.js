
import { initializeApp } from
"https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import { getFirestore } from
"https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

import { getAuth } from
"https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAI9PGpMQH5Mi7YoZf1TVRBvEaCyaOKNUQ",
  authDomain: "smart-shopping-cart-2b9b1.firebaseapp.com",
  projectId: "smart-shopping-cart-2b9b1",
  storageBucket: "smart-shopping-cart-2b9b1.firebasestorage.app",
  messagingSenderId: "4434788887",
  appId: "1:4434788887:web:d27e304a4ce702bbc91252",
  measurementId: "G-CRHE18FP4B"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
