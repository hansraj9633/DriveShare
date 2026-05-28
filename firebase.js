import { initializeApp }

from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js";

import { getAuth }

from "https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js";

import { getFirestore }

from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";


// FIREBASE CONFIG

const firebaseConfig = {

  apiKey: "AIzaSyBc-eXWUKVuftQHUivOR2L4sp8o2kzp16A",

  authDomain: "driveshare-2d6bc.firebaseapp.com",

  projectId: "driveshare-2d6bc",

  storageBucket: "driveshare-2d6bc.firebasestorage.app",

  messagingSenderId: "1029888251225",

  appId: "1:1029888251225:web:e53de9130d9ee4a5612848",

  measurementId: "G-5WM8SKVST7"

};


// INITIALIZE

const app = initializeApp(firebaseConfig);


// AUTH

const auth = getAuth(app);


// DATABASE

const db = getFirestore(app);


export {

  auth,
  db

};