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

 // Firebase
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

//fungsi untum menampilkan daftar film dan drama
export async function daftarFilm() {
  
  // ambil snapshot data dari koleksi film
  const snapshot = await getDocs(filmCollection)

  // ambil elemen tabel data
  const tabel = document.getElementById('tabelData')

  // kosongkan isi tabel nya
  tabel.innerHTML = ""

  // loop setiap dokumen dalam snapshot
  snapshot.forEach((doc) => {
    // variabel untuk menyimpan data
    const data = doc.data()
    const id = doc.id

    // buat elemen baris baru
    const baris = document.createElement("tr")

    // buat elemen kolom untuk judul
    const judul = document.createElement("td")
    judul.textContent = data.judul

    // buat elemen untuk kolom sinopsis
    const sinopsis = document.createElement("td")
    sinopsis.textContent = data.sinopsis

    // buat elemen kolom untuk aktor
    const aktor = document.createElement('td')
    aktor.textContent = data.aktor

    // buat elemen kolom untuk aksi
    const kolomAksi = document.createElement('td')

    // tombol edit
    const tombolEdit = document.createElement('a')
    tombolEdit.textContent = 'Edit'
    tombolEdit.href = 'edit.html?id=' + id
    tombolEdit.className = 'button edit'

    // tombol hapus
    const tombolHapus = document.createElement('button')
    tombolHapus.textContent = 'Hapus'
    tombolHapus.className = 'button delete'
    tombolHapus.onclick = async () => {
      await hapusfilm(id)
    }

    // tambahkan elemen ke dalam kolom aksi
    kolomAksi.appendChild(tombolEdit)
    kolomAksi.appendChild(tombolHapus)

    // tambahkan kolom ke dalam baris
    baris.appendChild(judul)
    baris.appendChild(sinopsis)
    baris.appendChild(aktor)
    baris.appendChild(kolomAksi)

    // tambahkan baris ke aalam tabel
    tabel.appendChild(baris)

  })
}

//fungsi untuk menambahkan film atau drama baru
export async function tambahFilm(data) {
  //ambil nilai dari from
  const  judul= document.getElementById('judul').value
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