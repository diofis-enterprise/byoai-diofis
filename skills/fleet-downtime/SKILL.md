---
name: fleet-downtime
description: "Hitung durasi kalender gangguan pada satu armada tanpa menghitung waktu yang tumpang tindih dua kali."
---
# Rekap gangguan armada

Minta satu armada, periode laporan, zona waktu, unit, alasan, waktu mulai dan selesai tiap kejadian. Gunakan tanggal lengkap untuk lintas hari. Bila waktu hilang, terbalik atau ambigu, tanyakan koreksi sebelum menerbitkan total. Jangan menebak akhir gangguan.

1. Potong setiap interval ke periode laporan. Abaikan bagian di luar periode dan tandai pemotongan. Gunakan interval dengan akhir eksklusif.
2. Tampilkan setiap kejadian asli dan durasi dalam periode. Urutkan interval menurut waktu mulai. Gabungkan interval bila awal berikutnya tidak melewati akhir gabungan, lalu ambil akhir paling akhir.
3. Jumlahkan durasi interval gabungan. Tunjukkan rentang irisan dan unit yang terlibat secara terpisah. Jangan mengurangi irisan berpasangan dari total mentah karena tiga unit dapat bertumpuk.
4. Beri label hasil sebagai waktu kalender dengan minimal satu unit terdampak. Angka ini tidak membuktikan seluruh armada berhenti. Jangan menyimpulkan kehilangan produksi tanpa data pendukung.

Contoh sintetis tersedia di skill://fleet-downtime/references/cases.md. Metode v1 untuk demonstrasi, perlu validasi pemilik proses sebelum dipakai sebagai KPI.
