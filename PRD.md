# BYOAI Multi-Skill MCP Hub — kebutuhan produk

[Visi](PRODUCT_VISION.md) · [Roadmap](ROADMAP.md) · [Panduan lokal](README.md#lokal)

## Pengalaman yang diinginkan

| Peran | Alur | Kriteria penerimaan |
| --- | --- | --- |
| Pengguna | Cari metode, pilih modul, nyatakan tujuan, periksa hasil | Dapat mencoba modul tanpa akun atau proyek dan tanpa pertanyaan teknis yang tidak relevan |
| Pakar | Jelaskan metode, koreksi contoh, uji draf, ajukan PR | Ada masukan minimum, aturan, batas, hasil dan kasus uji sintetis yang ditinjau |
| Pengelola mandiri | Pasang server, pilih modul, simpan pekerjaan, pindahkan data | Tidak perlu kredensial Diofis. Instalasi bersih, pemulihan dan migrasi diuji |
| Operator SaaS | Layani katalog gratis dan ruang kerja privat | TLS, autentikasi, isolasi, kuota, penghapusan dan pemulihan data terbukti sebelum peluncuran |

## Kontrak modul

Modul adalah metode kerja. Skill adalah bentuk paketnya di skills/<slug>/SKILL.md. Frontmatter YAML memuat name sesuai slug dan description. Gunakan huruf kecil ASCII, angka dan tanda hubung. Simpan materi panjang dalam references/*.md. Server membaca berkas saat mulai. Klien mengambil isi sesuai kebutuhan.

- skill://catalog memuat name dan description. skill://<slug>/SKILL.md berisi panduan. skill://<slug>/references/<file>.md memuat referensi.
- list_skills menampilkan pilihan. start_module(module_name, goal) membuka modul yang dipilih. create_module(field, outcome) memandu pakar bila module-author terpasang.
- prompts.json bersifat opsional. Setiap nama pintasan unik memetakan satu instruksi teks untuk project_id. Pengecualian kompatibilitas start_discovery menerima initial_idea. Guided App Builder memiliki start_discovery, lock_prd dan slice_tasks.
- run_next_task(project_id) mengikuti modul tersimpan dan satu tugas aktif. Bila modul kosong, gunakan instruksi tersimpan atau minta pilihan. Bila modul hilang, hentikan dan minta pemulihan atau penggantian.
- Teks modul adalah panduan untuk klien. Server tidak mengeksekusi metode pakar. Periksa setiap kontribusi sebelum memasangnya. Dilarang menyisipkan rahasia, instruksi pengambilan kredensial atau data pelanggan.

## Memori proyek opsional

| Tool | Perilaku |
| --- | --- |
| project_init | project_name wajib. module_name opsional dan harus dikenal. stack_mode dan delivery_mode opsional untuk kompatibilitas |
| project_save_artifact | Simpan content per project_id dan artifact_type. BRIEF, INPUT, OUTPUT, NOTES, TASKS, MEMORY serta PRD dan AGENTS tersedia sesuai kebutuhan |
| project_get_context | pointer_only mengembalikan modul jika ada dan langkah aktif. current_phase menambah daftar sampai checkpoint. full mengembalikan state lengkap |
| task_complete | Menerima project_id, task_id dan decision_note. files_changed opsional. Hanya tugas aktif yang dapat diselesaikan |
| gate_approve | Memerlukan project_id dan gate_id aktif. Klien wajib meminta persetujuan pengguna sebelum memanggilnya |

TASKS opsional. Format langkah adalah `- [ ] T1 Deskripsi` dengan ID unik. Gunakan `[CHECKPOINT GATE G1]` untuk jeda. Ini kontrol alur kerja, bukan bukti identitas pemberi persetujuan. Resource memory://projects/<id>/<key> tersedia untuk pemilik dengan key pointer, log atau nama artefak huruf kecil.

## Batas operasi

Implementasi lokal memakai Node.js 24, TypeScript strict, MCP SDK, Streamable HTTP POST /mcp, GET /health dan SQLite. Kunci Bearer terpisah memberi akses ke memori masing-masing. Tanpa kunci hanya katalog dan prompt. Kunci lokal belum mencukupi untuk layanan multi-pengguna di internet.

Target publik byoai.biz.id adalah katalog statis. Target mcp.byoai.biz.id/mcp memerlukan layanan terpisah. Layanan bersama harus membatasi beban, memisahkan data dan mendukung portabilitas. Pengguna perlu mengetahui data apa yang dikirim oleh klien ke penyedia AI. Dukungan PostgreSQL dievaluasi bila ada kebutuhan konkurensi terukur.

## Studio Pakar dan wawancara adaptif

[Keputusan produk](PRODUCT_DIRECTION.md) menjadi acuan lintas modul. Pengguna biasa dapat memilih Pakai modul. Pakar dapat memilih Buat modul atau Perbaiki modul, membawa instruksi ke AI sendiri dan mengembalikan hasil untuk disimpan. Tidak ada API model pada halaman ini.

- create_module(field, outcome) memberi panduan wawancara. improve_module(module_name, change) membawa panduan utama modul sasaran sebagai bahan suntingan. Keduanya tersedia tanpa token jika module-author terpasang.
- Studio membaca lima bagian draf, mendukung unduh, buka ulang dan salin untuk simulasi. Isi tidak dipersistenkan oleh halaman. Pengiriman publik sengaja terpisah dan memerlukan tindakan pengguna. Pengelola menangani pengemasan dan PR.
- Guided App Builder menerima permintaan PRD saja. Uji bahwa kebutuhan bisnis, asumsi, pengecualian, izin dan bukti penerimaan dapat ditelusuri. Jangan kunci keputusan berisiko yang belum dikonfirmasi.
