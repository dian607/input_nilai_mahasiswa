// js/logic.js - Implementasi Logika Aplikasi

// KOREKSI UTAMA: Mengimpor db dan SEMUA FUNGSI Firestore yang dibutuhkan
import { 
    db, 
    collection, 
    addDoc, 
    serverTimestamp, 
    query, 
    orderBy, 
    getDocs 
} from './firebase-config.js'; 

/**
 * @function validasiInput
 * ... (Tidak ada perubahan, logika ini sudah benar)
 */
function validasiInput(nim, nama, kodeMk, namaMk, nilai) {
    if (!nim || !nama || !kodeMk || !namaMk || !nilai) {
        alert("Peringatan: Semua field harus diisi!");
        return false;
    }
    
    const numericNilai = parseFloat(nilai);
    if (isNaN(numericNilai) || numericNilai < 0 || numericNilai > 100) {
        alert("Peringatan: Nilai harus berupa angka antara 0 hingga 100.");
        return false;
    }

    return true;
}

/**
 * @function simpanData
 * @description Menyimpan data ke database (Firestore) menggunakan Modular SDK.
 */
async function simpanData(data) {
    try {
        // PERBAIKAN 1: Mengganti sintaks Namespaced menjadi Modular
        await addDoc(collection(db, "nilai"), {
            nim: data.nim,
            nama: data.nama,
            kode_mk: data.kodeMk.toUpperCase(), 
            nama_mk: data.namaMk,
            nilai: parseFloat(data.nilai),
            // PERBAIKAN 2: Menggunakan serverTimestamp() yang diimpor
            timestamp: serverTimestamp() 
        });
        console.log("Data berhasil disimpan!");
        return true;
    } catch (error) {
        console.error("Error saat menyimpan data: ", error);
        alert("Gagal menyimpan data (Lihat Console)");
        return false;
    }
}

/**
 * @function loadData
 * @description Mengambil data dari database ke halaman web menggunakan Modular SDK.
 */
async function loadData() {
    const tableBody = document.getElementById('dataNilaiTableBody');
    if (!tableBody) return; 

    tableBody.innerHTML = '<tr><td colspan="6" class="text-center">Memuat data...</td></tr>';
    
    try {
        // PERBAIKAN 3: Membuat query menggunakan fungsi Modular
        const q = query(collection(db, "nilai"), orderBy("timestamp", "desc"));
        
        // PERBAIKAN 4: Mengambil snapshot menggunakan getDocs
        const snapshot = await getDocs(q);

        let htmlContent = '';
        let index = 1;
        
        snapshot.forEach((doc) => {
            const data = doc.data();
            htmlContent += `
                <tr>
                    <td>${index++}</td>
                    <td>${data.nama}</td>
                    <td>${data.nim}</td>
                    <td>${data.kode_mk}</td>
                    <td>${data.nama_mk}</td>
                    <td>${data.nilai}</td>
                </tr>
            `;
        });

        tableBody.innerHTML = htmlContent || '<tr><td colspan="6" class="text-center">Belum ada data nilai.</td></tr>';

    } catch (error) {
        console.error("Error saat memuat data: ", error);
        tableBody.innerHTML = `<tr><td colspan="6" class="text-danger text-center">Gagal memuat data: ${error.message}</td></tr>`;
    }
}

export { validasiInput, simpanData, loadData };