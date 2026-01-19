// Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js"
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js"

// GANTI DENGAN FIREBASE CONFIG ANDA
const firebaseConfig = {
  apiKey: "AIzaSyBleSI4Embqmz0yRkvAjWNxzQwXc9yyOTg",
  authDomain: "insancemerlang-e8050.firebaseapp.com",
  projectId: "insancemerlang-e8050",
  storageBucket: "insancemerlang-e8050.firebasestorage.app",
  messagingSenderId: "1098824922175",
  appId: "1:1098824922175:web:fd9ac9be68435ebbba748a"
}
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
const filmCollection = collection(db, "film")


//fungsi untuk menampilkan daftar film dan drama
exfort async function daftarFilm(){
  // ambil nilai dari form
  const judul = document.getElementById('judul').value
  const sinopsis = document.getElementById('sinopsis').value
  const aktor = document.getElementById('aktor').value

  // tambahkan data ke firestore
  await addDoc(filmCollection, {
    judul: judul,
    sinopsis: sinopsis,
    aktor: aktor
  })

  // alihkan ke halaman daftar film
  window.location.href = 'daftar.html'
}

