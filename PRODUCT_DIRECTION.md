# Kesepakatan arah BYOAI

**Bring Your Own AI, Share Your Expertise.** Rujukan normatif keputusan produk untuk pengelola, kontributor dan agen pengembangan. Berlaku untuk seluruh bidang, bukan hanya pengembangan aplikasi. Status aktual: [PROJECT_MEMORY.md](PROJECT_MEMORY.md). English summary: [PRODUCT_DIRECTION.en.md](PRODUCT_DIRECTION.en.md). Lihat [PRD](PRD.md) untuk kontrak teknis dan [roadmap](ROADMAP.md) untuk status pengiriman.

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

Kedua pihak menggunakan AI masing-masing. Menjalankan server, membuka sesi coding dan mengelola Git merupakan pekerjaan pengelola. Sasaran jangka panjang adalah satu pengalaman dari chat sampai pengajuan. Prototipe Studio di PR #1 menjembatani chat biasa dengan salin-tempel; belum terintegrasi ke production. Pengajuan publik masih melalui akun GitHub. Pengguna tetap dapat menggunakan hasil pribadi tanpa publikasi.

## 3. Apa yang disempurnakan oleh pakar

Aset inti adalah cara AI mewawancarai pengguna, menafsirkan jawaban dan memeriksa hasil. Contoh format dokumen mendukung metode itu. Setiap kontribusi sebaiknya menjawab pertanyaan berikut.

- Sinyal apa yang menentukan pertanyaan berikutnya? Kapan pertanyaan boleh dilewati?
- Keputusan apa yang berubah karena jawabannya? Apa akibatnya jika AI menebak?
- Data apa yang wajib, mana yang cukup diasumsikan sementara, kapan AI harus berhenti?
- Apa aturan hitung, satuan, izin, batas dan pengecualiannya?
- Bagaimana pengguna awam bisa memeriksa hasil? Kasus lama mana yang harus tetap benar?

Untuk wawancara yang relevan, berikan satu pertanyaan berdampak per giliran. Dua giliran awal dapat memperjelas ide, bukan batas waktu discovery atau izin menebak konsep. Kedalaman mengikuti risiko dan keputusan yang belum diketahui. Pengguna boleh meminta draf cepat selama ketidakpastian terlihat jelas. Persetujuan konsep tidak mengesahkan semua asumsi teknis.

### Contoh lintas bidang

**Aplikasi kasir.** Jika ada beberapa shift, tanyakan siapa yang boleh membatalkan transaksi setelah kas ditutup. Bila diizinkan, petakan pengembalian dana, stok, bukti dan jejak audit. Bila belum diputuskan, tandai aturan retur sebagai terbuka. Keluaran dapat berhenti pada PRD. Rencana tugas dan implementasi bersifat pilihan.

**Produksi tambang.** Bila produksi di bawah target, periksa periode, sumber target, aktual, jam tersedia dan kejadian per unit. Pertahankan waktu mulai, akhir dan durasi setiap kejadian. Gabungkan irisan hanya untuk waktu kalender terdampak. Dua unit masing-masing 20 menit dengan irisan 10 menit menghasilkan 30 menit kalender dan 40 unit-menit. Keduanya belum membuktikan kehilangan produksi. Pisahkan dugaan dari akar masalah terverifikasi. Sasaran modul analisis lanjutan adalah pohon masalah dan rencana tindakan dengan penanggung jawab, tenggat dan indikator. Kandidat fleet-downtime di PR #1 hanya mencakup perhitungan waktu dan belum tersedia di production.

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

Pengguna mengendalikan substansi yang dibawa ke klien AI. Pakar mengendalikan atribusi dan pilihan publikasi. Pengelola memeriksa hak distribusi, risiko instruksi berbahaya, contoh dan konflik sebelum memasukkan kontribusi ke katalog. Jangan mengumpulkan percakapan atau data operasional secara otomatis. Learning Lab menerima kutipan yang disetujui dan ditinjau pengguna secara sukarela; data penelitian bukan materi komunitas atau katalog publik. Tinjau lisensi proyek dan ketentuan kontribusi sebelum membuka distribusi luas.

## 7. Learning Lab dan jalur evaluasi independen

Learning Lab bukan pipa pakar, bukan chatbot, bukan pengganti Project Memory. Ia menerima kontribusi sukarela dari pengguna, termasuk pengujian internal framework buatan AI. Studio Pakar menyediakan jalur penciptaan dan revisi pengetahuan; Learning Lab menyediakan jalur bukti empiris. Keduanya dapat berjalan secara independen dan saling melengkapi.

Tiga dimensi mutu wajib dipisahkan:
- **Framework:** konsistensi metode, keputusan, cakupan dan pengecualian.
- **Proses:** relevansi/urutan pertanyaan, adaptasi, asumsi, konflik, beban pengguna dan penghentian.
- **Output:** kebenaran, kelengkapan, keterlacakan, kegunaan dan hasil verifikasi yang relevan dengan bidang.

Evaluasi deterministik, penilaian model dengan rubrik terkalibrasi, perbandingan lintas model, feedback pengguna dan tinjauan pakar merupakan bukti berbeda. Tidak semua bidang memerlukan bentuk output atau rubrik yang sama. Pengujian protokol hanya membuktikan transport. AI penilai bukan otoritas otomatis; gunakan contoh dengan hasil rujukan, periksa ketidaksepakatan dan catat keterbatasan.

Alur penelitian: kontribusi yang disetujui → kurasi dan provenance → evaluasi terpisah → hipotesis → eksperimen offline → tinjauan → PR dan regresi → versi baru. Tidak ada penerapan otomatis. Machine learning merupakan opsi penelitian setelah ada data, izin penggunaan yang sesuai dan baseline evaluasi; bukan syarat layanan. Penggunaan data untuk training atau layanan eksternal memerlukan kebijakan dan persetujuan yang sesuai sebelum dilakukan. Phase 1 hanya penyimpanan/evaluasi kualitas, bukan izin training. Ketentuan teknis: [LEARNING_LAB.md](LEARNING_LAB.md).

## 8. Batas arsitektur yang mengikat

- Zero-token berarti jalur layanan inti tidak membeli atau menjalankan inference model bagi pengguna. Penelitian offline dengan AI pilihan peneliti atau metode statistik/ML terpisah boleh diusulkan, dengan izin, anggaran dan tata kelola tersendiri. Jangan menambahkan ketergantungan inference pada runtime MCP.
- Metode portabel tidak berarti semua model identik. Catat versi framework, client/model dan batas kemampuan. Jangan janjikan output atau produksi siap pakai tanpa bukti.
- Framework adalah metode yang bisa dijalankan dan diuji, bukan sekadar template/prompt panjang. Pisahkan pengetahuan domain, strategi wawancara, aturan keputusan, pemeriksaan output dan eksekusi sesuai kebutuhan. PRD dan coding hanya contoh.
- Project Memory opsional; akses metode tidak membutuhkan akun, kunci, atau proyek. Generalisasi penyimpanan lintas bidang masih rencana, bukan kemampuan production saat ini.
- Kode/framework yang dibuka tidak berarti dataset, proyek atau draf pengguna dibuka. Lisensi kontribusi dan hak distribusi harus ditetapkan sebelum ekspansi.
- Layanan bersama berjalan di BRIDGE. Self-host tetap sasaran inti, tanpa mengganti DNS atau deployment yang berjalan. Kuota dan biaya layanan bersama harus transparan.

## 9. Checkpoint 2026-12-13

Pengembangan fitur dijeda atas arahan pemilik. Baseline production dilaporkan di `355048e` (PR #7). Remote MCP, dua skill, discovery adaptif dan Learning Lab Phase 1 telah terpasang; evaluasi model lengkap dan kontribusi nyata belum terbukti. PR #1 tetap kandidat dengan konflik; jangan merge atau mengaktifkan Studio secara implisit. Rujukan urutan kerja: [ROADMAP.md](ROADMAP.md), [TASKS.md](TASKS.md).
