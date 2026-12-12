# BYOAI — Bring Your Own AI, Share Your Expertise

BYOAI membantu pakar membagikan cara kerja yang bisa digunakan lewat klien AI yang mendukung MCP. Pengguna memilih metode dan memeriksa hasilnya. Server menyediakan panduan serta memori proyek opsional tanpa memanggil LLM. Biaya AI mengikuti penyedia yang dipilih pengguna.

[Visi](PRODUCT_VISION.md) · [PRD](PRD.md) · [Roadmap](ROADMAP.md) · [Panduan kontribusi](KICKSTART_AGENT.md)

**Tersedia saat ini** — server lokal dan katalog statis. SaaS gratis, Docker Compose dan paket npx masih dalam roadmap.

## Pilih cara memulai

Setelah [instalasi lokal](#lokal), buka list_skills di klien MCP. Pilih start_module dan isi module_name serta goal. Tidak perlu membuat proyek untuk mencoba modul.

| Modul | Contoh tujuan |
| --- | --- |
| [fleet-downtime](skills/fleet-downtime/SKILL.md) | Hitung waktu kalender gangguan dua unit yang berhenti bersamaan |
| [module-author](skills/module-author/SKILL.md) | Ubah cara saya memeriksa stok gudang menjadi panduan untuk tim |
| [guided-app-builder](skills/guided-app-builder/SKILL.md) | Rancang aplikasi pencatatan pesanan warung |

Untuk menyimpan pekerjaan, gunakan project_init dengan project_name dan, bila relevan, module_name. Simpan hasil sebagai OUTPUT. TASKS dan checkpoint hanya diperlukan untuk pekerjaan bertahap. Lihat [kontrak memori](PRD.md#memori-proyek-opsional).

## Lokal

Siapkan Node.js 24, npm dan Git.

```sh
git clone https://github.com/diofis-enterprise/byoai-diofis.git
cd byoai-diofis
npm ci
npm run build
npm start
```

Cek http://127.0.0.1:3001/health dan gunakan Streamable HTTP di http://127.0.0.1:3001/mcp dari klien desktop. Katalog statis ada di docs/index.html. Domain di PRD adalah target. Server hanya menerima koneksi loopback tanpa header Origin. Jangan publikasikan database.

Tanpa token hanya katalog dan prompt. Untuk memori lokal, salin .env.example ke .env dan isi API_KEY_OPTIONAL dengan kunci acak panjang yang berbeda per pengguna, dipisahkan koma. Jalankan node --env-file=.env dist/server.js dan atur Authorization Bearer di klien. Identitas SQLite mengikuti hash kunci sehingga rotasi memerlukan migrasi. Cadangkan data/ secara privat.

## Untuk pakar

Pilih prompt create_module dengan field (bidang) dan outcome (hasil). Tidak perlu menulis kode. Gunakan contoh sintetis dan periksa hasil normal, kasus batas dan input tidak lengkap. Pengelola mengemas skills/<slug>/SKILL.md beserta references/cases.md melalui PR untuk ditinjau pakar dan pengelola. Hindari data pribadi dan materi tanpa izin. Setelah merge, restart server untuk memuat modul. Perbarui kartu docs/index.html secara manual.

Gunakan list_skills untuk memilih, lalu start_module dengan module_name dan goal. Alur khusus aplikasi tetap tersedia lewat start_discovery. Lihat PRD.md untuk rancangan lengkap. Implementasi awal memakai node:sqlite dan satu tabel state per proyek. Jalankan bash test.sh di Linux untuk uji integrasi dengan data sementara.

## Studio tanpa instalasi

Unduh [studio.html](docs/studio.html) melalui tombol Download raw file di GitHub dan buka di browser. Pilih Buat modul, Perbaiki modul atau Pakai modul. Salin panduan ke chat AI pilihanmu. Untuk kontribusi, tempel dokumen akhir ke Studio dan unduh draf sebelum menutup halaman. Pengajuan ke GitHub bersifat publik dan opsional. Pengelola mengurus PR. Untuk klien MCP, gunakan create_module atau improve_module.

Baca [arah produk](PRODUCT_DIRECTION.md). Pengelola dapat memperbarui Studio dengan node studio/build.mjs dari checkout berisi modul publik saja.

## Serah terima pengembangan

Mulai dari [panduan agen](AGENTS.md), [posisi terakhir](PROJECT_MEMORY.md) dan [antrean tugas](TASKS.md). Lihat [contoh instruksi sesi baru](KICKSTART_AGENT.md#sesi-baru-untuk-deepseek-atau-agen-lain).
