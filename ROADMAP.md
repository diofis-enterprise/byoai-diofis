# Rencana proyek BYOAI

[Visi](PRODUCT_VISION.md) · [Keputusan produk](PRODUCT_DIRECTION.md) · [PRD](PRD.md) · [PR #1](https://github.com/diofis-enterprise/byoai-diofis/pull/1)

**Fokus berikutnya adalah membuktikan kualitas App Builder sebelum memperbanyak modul.** Pengguna awam harus bisa membawa ide ke AI pilihannya dan memperoleh PRD yang bisa diperiksa tanpa membeli layanan tambahan. Pakar harus bisa memperbaiki wawancara dari chat tanpa coding atau mengelola server.

Rencana ini menggantikan urutan tujuh tahap sebelumnya. Status mencerminkan kandidat PR #1. Lulus lokal belum membuktikan kualitas hasil AI, integrasi ke main atau publikasi. P0 mencakup fondasi dan syarat uji layanan. P1 mencakup perluasan adopsi dan peluncuran publik.

## Sepuluh fase

| Fase | Prioritas | Status | Hasil dan bukti yang diperlukan |
| --- | --- | --- | --- |
| 1. Fondasi lintas bidang | P0 | Lulus lokal | [Tes MCP](check.mjs) dan [dua konfigurasi](test.sh) mencakup proyek umum, isolasi pemilik, checkpoint dan operasi tanpa App Builder. Verifikasi kembali setelah integrasi. |
| 2. Standar modul | P0 | Sebagian | SKILL.md dan referensi tersedia. Tetapkan kontrak versi, asal-usul, masukan, aturan wawancara, keluaran, batas dan kasus uji. Validator CI harus menerima contoh sah dan menolak paket cacat dengan alasan jelas. |
| 3. Wawancara adaptif dan evaluasi | P0 | Sebagian | [App Builder](skills/guided-app-builder/SKILL.md) sudah memiliki panduan. Jalankan uji pembanding di bawah untuk penggalian kebutuhan, konflik, asumsi dan keterlacakan PRD. |
| 4. Kontribusi pakar lewat MCP | P0 | Sebagian | create_module dan improve_module tersedia. Uji buat, revisi, turunkan modul, simpan privat, ajukan tanpa akun GitHub, tarik usulan dan lihat status dari chat. Wajib ada persetujuan publikasi dan moderasi sebelum masuk katalog. |
| 5. Pencarian dan kombinasi modul | P0 | Direncanakan | Dari bahasa sehari-hari, rekomendasikan modul beserta alasan. Uji pemilihan tunggal, gabungan App Builder dan operasi, tujuan ambigu, konflik aturan dan tidak ada kecocokan. Catat sumber dan versi. |
| 6. Distribusi dan Remote MCP | P0 | Sebagian | Node lokal tersedia. Uji Docker Compose satu perintah di mesin kosong, volume persisten setelah restart, health check, stdio melalui npx dari luar repo tanpa akun Diofis, dan Remote MCP di lingkungan uji dengan TLS, monitoring serta rollback. |
| 7. Identitas dan memori portabel | P0 | Sebagian | SQLite dan token lokal tersedia. Uji isolasi pengguna dan peran, rotasi kunci, kuota, pembatasan permintaan, hapus data, backup dan restore. Lanjutkan proyek di klien lain dan uji ekspor-impor ke instalasi mandiri. Evaluasi PostgreSQL berdasarkan beban terukur. |
| 8. Website dan onboarding | P1 | Sebagian | [Studio](docs/studio.html) dan katalog statis tersedia. Otomatiskan katalog dari modul publik, uji alur pengguna dan pakar di ponsel, bahasa Indonesia dan Inggris, serta ekspor Markdown, PDF, Word dan Excel sesuai jenis hasil. Verifikasi GitHub Pages dari main /docs. |
| 9. Komunitas dan ulasan sejawat | P1 | Direncanakan | Uji profil dan portofolio sukarela, atribusi, reputasi berbasis bukti, ulasan, pelaporan dan pemulihan versi. Perubahan aturan harus membuka kembali penilaian bukti terdampak. |
| 10. Uji lintas AI dan peluncuran | P1 | Direncanakan | Pakar nonprogrammer merevisi metode, pengguna lain mencobanya di dua klien dan dua model. Dokumentasikan hasil, kegagalan, pemulihan layanan dan keputusan rilis. Verifikasi katalog dan endpoint publik secara terpisah. |

## Pekerjaan terdekat — fase 2 dan 3

- [ ] Susun spesifikasi modul dan contoh valid serta tidak valid. Pertahankan kompatibilitas tiga modul awal. Pisahkan metadata umum dari aturan khusus bidang.
- [ ] Tambahkan validasi otomatis dan kasus regresi. Periksa nama, versi, referensi, struktur hasil dan contoh. Tolak publikasi materi privat dan periksa instruksi berbahaya sebelum distribusi.
- [ ] Bandingkan [starter awal](https://github.com/diofis-enterprise/byoai-diofis/tree/c104886cde24018f9175d238deaa8ea9b29f1483/skills/guided-app-builder) dengan kandidat pada skenario identik. Gunakan chat baru, model yang sama, jawaban sintetis tetap dan peninjau yang sama untuk setiap pasangan.
- [ ] Catat versi modul, klien, model, keputusan penting yang tergali, asumsi tanpa dasar, pertanyaan berulang, jumlah giliran dan token bila tersedia. Pisahkan skor dokumen dari hasil tes perangkat lunak.
- [ ] Minta praktisi meninjau hasil. Catat kekurangan dan ulangi kasus terdampak sebelum memperluas katalog.

| Skenario | Bukti penerimaan |
| --- | --- |
| Kasir dua cabang, retur setelah tutup shift | AI menggali wewenang dan dampak pada uang, stok serta audit. Keputusan terbuka tetap terlihat. |
| Laundry dengan tarif campuran | PRD membedakan satuan dan kiloan, pembayaran dan penanganan barang hilang tanpa mengarang kebijakan. |
| Laporan hanya baca, data belum lengkap | AI melewati pertanyaan pembayaran, menunjukkan data yang kurang dan membatasi kesimpulan. |
| Jawaban bertentangan atau berubah | AI meminta penyelesaian konflik, memperbarui aturan dan uji terkait serta mempertahankan keputusan lain. |
| Pengguna hanya meminta PRD | AI berhenti setelah dokumen dan daftar keputusan terbuka. Pengguna tidak perlu memilih teknologi atau memulai coding. |

**Syarat melanjutkan perluasan modul** — seluruh kasus memiliki hasil yang diperiksa. Tidak ada asumsi berisiko yang diperlakukan sebagai fakta, konflik kritis yang disembunyikan atau regresi tanpa penyelesaian. Setiap kebutuhan utama memiliki kriteria penerimaan yang bisa diamati. Bila pengguna meminta rencana eksekusi, tautkan kebutuhan ke tugas dan pengujian.

## Ketergantungan dan tata kelola

- Fase 2 menjadi dasar penilaian dan kontribusi. Prototipe fase 4 dapat diuji secara privat. Aktivasi Pages dapat berjalan terpisah dari MCP.
- Uji Remote MCP fase 6 tetap terbatas sampai kontrol fase 7 terbukti. Peluncuran publik memerlukan moderasi, pemeriksaan privasi dan hak distribusi, lisensi kode dan modul, serta rencana pemulihan yang diuji.
- Evaluasi biaya infrastruktur, kuota layanan gratis dan opsi donasi atau sponsor. Jangan mengunci fungsi inti di layanan berbayar. Biaya AI mengikuti penyedia pilihan pengguna.
- Setiap pembaruan status mencantumkan commit atau PR, lingkungan, hasil uji, keterbatasan dan langkah berikutnya. Jangan menyimpan percakapan pribadi sebagai bukti publik.

## Skenario regresi

1. Buka katalog tanpa token. Pilih fleet-downtime dan periksa [kasus sintetis](skills/fleet-downtime/references/cases.md) dengan pakar. Tes MCP hanya memverifikasi pemilihan modul.
2. Buat proyek tanpa pilihan teknologi. Simpan hasil, lanjutkan satu tugas, berhenti di checkpoint. Pastikan pengguna lain tidak bisa membaca proyek.
3. Jalankan server tanpa folder guided-app-builder. Katalog, modul pakar dan tugas umum harus tetap berfungsi. Pasang kembali dan cek pintasan lama.

## Bukti awal Studio

[Uji browser](studio/check-browser.mjs) mencakup layar 360 dan 1280 piksel, pertukaran draf, unduh dan buka kembali. Pengajuan saat ini memakai GitHub secara manual. Pemeriksaan struktur belum membuktikan kebenaran metode. Jalankan node studio/build.mjs setelah perubahan panduan publik.
