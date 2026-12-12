# Kesepakatan arah BYOAI

**Bring Your Own AI, Share Your Expertise.** Rujukan keputusan produk untuk pengelola, kontributor dan agen pengembangan. Lihat [PRD](PRD.md) untuk kontrak teknis dan [roadmap](ROADMAP.md) untuk status pengiriman.

## 1. Masalah awal dan janji kepada pengguna

Seseorang sudah memiliki AI dan ingin mendapatkan PRD yang matang dari percakapan sederhana. Ia seharusnya bisa memakai panduan berkualitas tanpa membeli langganan tambahan hanya untuk menyusun dokumen itu. Prinsip ini berlaku juga bagi analis yang memerlukan rencana tindakan dan praktisi bidang lain yang memerlukan hasil berbeda.

Tujuan layanan adalah akses gratis, kode dan kerangka terbuka, serta instalasi mandiri tanpa ketergantungan pada Diofis. Biaya model mengikuti penyedia AI pengguna. Pengelola mandiri menanggung infrastrukturnya. Server BYOAI menyediakan materi dan memori opsional tanpa membeli token atau menjalankan inferensi. Fungsi inti harus tetap setara di layanan bersama dan instalasi mandiri. Kuota melindungi kapasitas layanan bersama.

## 2. Dua pintu dengan tingkat kemudahan yang sama

| Pengguna | Pakar |
| --- | --- |
| Menjelaskan kebutuhan dengan bahasa sehari-hari | Menceritakan cara mengambil keputusan atau kekeliruan yang sering terjadi |
| AI mengikuti metode dan menggali hal penting yang terlewat | AI menggali alasan, pengecualian, batas penerapan dan bukti |
| Memeriksa simulasi dan mengoreksi asumsi | Membandingkan perilaku lama dan usulan pada kasus yang sama |
| Membawa pulang dokumen atau rencana yang dapat diperiksa | Membawa pulang panduan yang dapat diuji di chat lain, disimpan privat atau diajukan untuk ditinjau |

Kedua pihak menggunakan AI masing-masing. Menjalankan server, membuka sesi coding dan mengelola Git merupakan pekerjaan pengelola. Sasaran jangka panjang adalah satu pengalaman dari chat sampai pengajuan. Studio saat ini menjembatani chat biasa dengan salin-tempel. Pengajuan publik masih melalui akun GitHub. Pengguna tetap dapat menggunakan hasil pribadi tanpa publikasi.

## 3. Apa yang disempurnakan oleh pakar

Aset inti adalah cara AI mewawancarai pengguna, menafsirkan jawaban dan memeriksa hasil. Contoh format dokumen mendukung metode itu. Setiap kontribusi sebaiknya menjawab pertanyaan berikut.

- Sinyal apa yang menentukan pertanyaan berikutnya? Kapan pertanyaan boleh dilewati?
- Keputusan apa yang berubah karena jawabannya? Apa akibatnya jika AI menebak?
- Data apa yang wajib, mana yang cukup diasumsikan sementara, kapan AI harus berhenti?
- Apa aturan hitung, satuan, izin, batas dan pengecualiannya?
- Bagaimana pengguna awam bisa memeriksa hasil? Kasus lama mana yang harus tetap benar?

Berikan satu pertanyaan penting per giliran. Dua langkah awal cukup untuk mengusulkan konsep. Kedalaman selanjutnya mengikuti risiko. Pengguna boleh meminta draf cepat selama ketidakpastian terlihat jelas. Persetujuan konsep tidak mengesahkan semua asumsi teknis.

### Contoh lintas bidang

**Aplikasi kasir.** Jika ada beberapa shift, tanyakan siapa yang boleh membatalkan transaksi setelah kas ditutup. Bila diizinkan, petakan pengembalian dana, stok, bukti dan jejak audit. Bila belum diputuskan, tandai aturan retur sebagai terbuka. Keluaran dapat berhenti pada PRD. Rencana tugas dan implementasi bersifat pilihan.

**Produksi tambang.** Bila produksi di bawah target, periksa periode, sumber target, aktual, jam tersedia dan kejadian per unit. Pertahankan waktu mulai, akhir dan durasi setiap kejadian. Gabungkan irisan hanya untuk waktu kalender terdampak. Dua unit masing-masing 20 menit dengan irisan 10 menit menghasilkan 30 menit kalender dan 40 unit-menit. Keduanya belum membuktikan kehilangan produksi. Pisahkan dugaan dari akar masalah terverifikasi. Sasaran modul analisis lanjutan adalah pohon masalah dan rencana tindakan dengan penanggung jawab, tenggat dan indikator. Modul fleet-downtime saat ini hanya mencakup perhitungan waktu.

## 4. Asal-usul dan bukti mutu

AI dapat menyusun draf awal dari pengetahuan umum. Pakar bisa membuat dari awal atau mengoreksi modul siapa pun dengan izin yang sesuai. Pengguna boleh mencoba draf berlabel jelas. Jangan mewajibkan hadirnya pakar sebelum draf bisa dibuat.

Pisahkan asal-usul dari bukti kualitas. Label berikut merupakan rancangan pencatatan, belum menjadi sertifikasi otomatis.

| Label | Bukti minimum untuk versi terkait |
| --- | --- |
| AI Generated | Catatan bahwa materi awal dibuat AI dan daftar asumsi |
| Community Reviewed | Tautan ulasan komunitas dan tindak lanjut |
| Expert Enhanced | Perubahan spesifik, alasan praktisi dan perbandingan sebelum/sesudah |
| Expert Validated | Persetujuan praktisi dengan batas bidang, versi, tanggal dan contoh yang dinilai |
| Field Tested | Hasil penggunaan nyata yang diizinkan dan disamarkan, termasuk kegagalan dan batas penerapan |

Satu versi bisa punya beberapa label. Perubahan aturan memerlukan tinjauan ulang atas bukti terdampak. Jangan mewariskan validasi otomatis. Atribusi nama memerlukan izin. Simulasi AI, pemeriksaan format, tes protokol dan penilaian praktisi adalah bukti yang berbeda. Jangan menampilkan gelar atau reputasi yang tidak terverifikasi.

## 5. Komposisi dan pengendalian mutu

Gunakan paket SKILL.md dan referensi sesuai kebutuhan. Pisahkan logika wawancara, metode domain, rekayasa perangkat lunak dan pemeriksaan hasil. Misalnya, App Builder dapat memanfaatkan aturan praktisi tambang saat merancang aplikasi pelaporan produksi. Cantumkan sumber, versi dan lingkup aturan. Jika aturan bertentangan, tampilkan konflik untuk keputusan pemilik proses. Komposisi otomatis lintas modul masih sasaran pengembangan.

Sebelum menerima revisi, bandingkan hasil pada contoh normal, pengecualian, data kurang dan kasus regresi. Nilai kelengkapan keputusan penting, kebenaran hasil, asumsi tanpa dukungan dan jumlah pertanyaan yang tidak perlu. Catat kegagalan. Lebih banyak pertanyaan atau dokumen lebih panjang tidak membuktikan peningkatan kualitas.

## 6. Batas tanggung jawab

Pengguna mengendalikan substansi yang dibawa ke klien AI. Pakar mengendalikan atribusi dan pilihan publikasi. Pengelola memeriksa hak distribusi, risiko instruksi berbahaya, contoh dan konflik sebelum memasukkan kontribusi ke katalog. Jangan mengumpulkan percakapan atau data operasional sebagai bahan komunitas secara otomatis. Tinjau lisensi proyek dan ketentuan kontribusi sebelum membuka distribusi luas.
