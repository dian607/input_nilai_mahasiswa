// js/main.js - Event Listener

import { validasiInput, simpanData } from './logic.js'; 

document.addEventListener('DOMContentLoaded', () => {
    const nilaiForm = document.getElementById('nilaiForm');

    if (nilaiForm) {
        nilaiForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // 1. Ambil data, termasuk kode MK dan nama MK
            const dataInput = {
                nim: document.getElementById('inputNim').value.trim(),
                nama: document.getElementById('inputNama').value.trim(),
                kodeMk: document.getElementById('inputKodeMk').value.trim(), // Ambil Kode MK
                namaMk: document.getElementById('inputNamaMk').value.trim(), // Ambil Nama MK
                nilai: document.getElementById('inputNilai').value.trim(),
            };
            
            // 2. Jalankan validasiInput() dengan parameter baru
            if (!validasiInput(dataInput.nim, dataInput.nama, dataInput.kodeMk, dataInput.namaMk, dataInput.nilai)) {
                return; 
            }

            // 3. Jika validasi berhasil, lanjut ke simpanData().
            const success = await simpanData(dataInput);
            
            if (success) {
                alert("Data berhasil disimpan!");
                nilaiForm.reset(); // Kosongkan form setelah berhasil
            }
        });
    }
});