# Roadmap BYOAI

Status berdasarkan bukti yang tersedia di repo. Setiap perubahan status perlu mencantumkan tes, PR atau hasil verifikasi yang mendukungnya.

| Tahap | Status | Bukti atau syarat selesai |
| --- | --- | --- |
| 1. Inti lintas bidang | Lulus lokal | [Tes MCP](check.mjs) dan [dua konfigurasi](test.sh) memeriksa penggunaan dengan dan tanpa Guided App Builder, isolasi pemilik, tugas dan checkpoint |
| 2. Instalasi mandiri | Sebagian | Instalasi Node tersedia. Tambah Docker Compose satu perintah, volume persisten, health check dan uji restart dari mesin kosong |
| 3. Distribusi lokal | Direncanakan | Tambah stdio dan paket npm yang menyertakan modul. Uji npx dari luar repo tanpa akun Diofis |
| 4. Memori portabel dan SaaS | Sebagian | SQLite dan token lokal tersedia. Uji ekspor, impor, penghapusan, rotasi kunci, isolasi, batas permintaan, kuota, backup dan restore |
| 5. Kontribusi pakar | Sebagian | Module Author dan contoh operasi tersedia. Tambah validasi paket di CI, peninjauan metode, status versi dan katalog web otomatis |
| 6. Publikasi | Belum terverifikasi | Verifikasi GitHub Pages dari main /docs. Untuk MCP publik tuntaskan tahap 4, cek TLS, monitoring, kebijakan data dan rollback |
| 7. Uji adopsi | Direncanakan | Pakar nonprogrammer menyusun modul dan pengguna lain memeriksa hasil di dua klien. Uji pemindahan proyek dari layanan gratis ke instalasi mandiri |

## Skenario regresi

1. Buka katalog tanpa token. Pilih fleet-downtime dan periksa [kasus sintetis](skills/fleet-downtime/references/cases.md) dengan pakar. Tes MCP hanya memverifikasi pemilihan modul.
2. Buat proyek tanpa pilihan teknologi. Simpan hasil, lanjutkan satu tugas, berhenti di checkpoint. Pastikan pengguna lain tidak bisa membaca proyek.
3. Jalankan server tanpa folder guided-app-builder. Katalog, modul pakar dan tugas umum harus tetap berfungsi. Pasang kembali dan cek pintasan lama.

Prioritas berikutnya adalah instalasi mandiri yang dapat direproduksi. Aktivasi katalog statis dapat berlangsung terpisah.
