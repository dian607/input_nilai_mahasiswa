// js/firebase-config.js (CODE BARU)

// 1. Import fungsi yang diperlukan dari Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp, query, orderBy, getDocs } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

// Konfigurasi Firebase Project Anda (Sudah benar)
const firebaseConfig = {
  apiKey: "AIzaSyCbIPwjURNggrRrIkPhzpUJ31YX1bE8gc0",
  authDomain: "input-nilai-mahasiswa-dd409.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-dd409",
  storageBucket: "input-nilai-mahasiswa-dd409.firebasestorage.app",
  messagingSenderId: "618959972331",
  appId: "1:618959972331:web:7c71efa327b0eab7245bae"
};

// 2. Inisialisasi Firebase App
const app = initializeApp(firebaseConfig);

// 3. Dapatkan referensi ke Firestore
const db = getFirestore(app);

// 4. Ekspor semua yang dibutuhkan oleh logic.js
export { db, collection, addDoc, serverTimestamp, query, orderBy, getDocs };