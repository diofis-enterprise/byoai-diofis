# BYOAI (`byoai.biz.id`) — Open-Source Multi-Skill MCP Hub

**Bring Your Own AI (BYOAI).** Ekosistem *skill* dan *framework* open-source berbasis **Model Context Protocol (MCP)** untuk membantu pengguna—dari pemula non-coder hingga *vibe coder* dan developer—bekerja lebih terstruktur menggunakan AI yang sudah mereka miliki sendiri, **tanpa langganan dobel dan tanpa biaya token tambahan di server**.

## Kenapa BYOAI?
- **0% Biaya Token di Server:** Server MCP murni menjalankan logika deterministik (katalog *skill*, template, dan *project memory*). Semua pemrosesan AI berjalan di *client* milik pengguna (Cursor, Claude Code, Windsurf, Codex, Gemini, dll.).
- **Hemat Konteks (*Lazy-Loading*):** Template panjang tidak dimuat di awal percakapan, melainkan ditarik bertahap tepat saat dibutuhkan.
- **Modular & Open-Source:** Siapa saja bisa menambah *skill* baru cukup dengan menambahkan satu folder di `/skills/<nama-skill>/`.

## Lokal

Node.js 24, npm. Jalankan dari root repo.

```sh
npm ci
npm run build
npm start
```

Cek http://127.0.0.1:3001/health dan gunakan Streamable HTTP di http://127.0.0.1:3001/mcp dari klien desktop. Katalog statis ada di docs/index.html. Domain di PRD adalah target. Server hanya menerima koneksi loopback tanpa header Origin. Jangan publikasikan database.

Tanpa token hanya katalog dan prompt. Untuk memori lokal, salin .env.example ke .env dan isi API_KEY_OPTIONAL dengan kunci acak panjang yang berbeda per pengguna, dipisahkan koma. Jalankan node --env-file=.env dist/server.js dan atur Authorization Bearer di klien. Identitas SQLite mengikuti hash kunci sehingga rotasi memerlukan migrasi. Cadangkan data/ secara privat.

## Untuk pakar

Pilih prompt create_module dengan field (bidang) dan outcome (hasil). Tidak perlu menulis kode. Gunakan contoh sintetis dan periksa hasil normal, kasus batas dan input tidak lengkap. Ajukan skills/<slug>/SKILL.md beserta references/cases.md melalui PR untuk ditinjau pakar dan pengelola. Hindari data pribadi dan materi tanpa izin. Setelah merge, restart server untuk memuat modul. Perbarui kartu docs/index.html secara manual.

Gunakan list_skills untuk memilih, lalu start_module dengan module_name dan goal. Alur khusus aplikasi tetap tersedia lewat start_discovery. Lihat PRD.md untuk rancangan lengkap. Implementasi awal memakai node:sqlite dan satu tabel state per proyek. Jalankan bash test.sh di Linux untuk uji integrasi dengan data sementara.
