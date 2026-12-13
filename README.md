# BYOAI (`byoai.biz.id`) — Open-Source Multi-Skill MCP Hub

Bahasa Indonesia | [English](README.en.md)

**Bring Your Own AI (BYOAI).** Ekosistem *skill* dan *framework* open-source berbasis **Model Context Protocol (MCP)** untuk membantu pengguna—dari pemula non-coder hingga *vibe coder* dan developer—bekerja lebih terstruktur menggunakan AI yang sudah mereka miliki sendiri, **tanpa langganan dobel dan tanpa biaya token tambahan di server**.

**Platform metodologi lintas bidang, bukan sekadar App Builder.** AI dan pakar dapat merintis serta memperbaiki metode; Learning Lab menyediakan bukti empiris untuk mengevaluasi framework, proses dan output. Lihat [visi](PRODUCT_VISION.md), [arah produk](PRODUCT_DIRECTION.md), [roadmap](ROADMAP.md) dan [checkpoint](PROJECT_MEMORY.md). Pengembangan fitur sedang dijeda.

## Kenapa BYOAI?
- **0% Biaya Token di Server:** Server MCP murni menjalankan logika deterministik (katalog *skill*, template, dan *project memory*). Semua pemrosesan AI berjalan di *client* milik pengguna (Cursor, Claude Code, Windsurf, Codex, Gemini, dll.).
- **Hemat Konteks (*Lazy-Loading*):** Template panjang tidak dimuat di awal percakapan, melainkan ditarik bertahap tepat saat dibutuhkan.
- **Modular & Open-Source:** Siapa saja bisa menambah *skill* baru cukup dengan menambahkan satu folder di `/skills/<nama-skill>/`.

## Free SaaS — gunakan tanpa instalasi server

- Website dan katalog: [byoai.biz.id](https://byoai.biz.id/).
- Remote MCP (Streamable HTTP): `https://byoai.biz.id/mcp`.
- Health check: [byoai.biz.id/health](https://byoai.biz.id/health).

Gunakan klien AI yang mendukung MCP. Akses katalog, prompt dan tool framework tersedia tanpa kunci; memori proyek memerlukan kunci yang disediakan pengelola. BYOAI tidak menagih biaya token model; biaya dan batas pemakaian AI mengikuti penyedia pilihan pengguna. Instalasi mandiri tetap tersedia.

Deployment layanan bersama menggunakan Cloudflare Tunnel, Traefik dan Node.js di BRIDGE; lihat [panduan deployment](deploy/README.md). Subdomain MCP bukan endpoint utama dan hanya digunakan setelah dikonfigurasi dan diverifikasi.

## Learning Lab (opsional)

Kontribusi wawancara yang sudah disanitasi untuk penelitian kualitas framework. Tidak ada perekaman otomatis. Pengguna meninjau, menyetujui dan dapat menghapus kontribusi melalui tautan privat. Lihat [Learning Lab](LEARNING_LAB.md).

## Lokal (self-hosted)

Node.js 24, npm. Jalankan dari root repo.

```sh
npm ci
npm run build
npm start
```

Cek http://127.0.0.1:3001/health dan gunakan Streamable HTTP di http://127.0.0.1:3001/mcp dari klien desktop. Katalog statis ada di docs/index.html. Konfigurasi lokal menggunakan loopback; deployment remote menggunakan allowlist host dan Origin sesuai panduan deployment. Jangan publikasikan database.

Tanpa token tersedia katalog, prompt, tool framework read-only dan kontribusi Learning Lab opsional jika diaktifkan. Untuk memori lokal, salin .env.example ke .env dan isi API_KEY_OPTIONAL dengan kunci acak panjang yang berbeda per pengguna, dipisahkan koma. Jalankan node --env-file=.env dist/server.js dan atur Authorization Bearer di klien. Identitas SQLite mengikuti hash kunci sehingga rotasi memerlukan migrasi. Cadangkan data/ secara privat.

## Untuk pakar

Pilih prompt create_module dengan field (bidang) dan outcome (hasil). Tidak perlu menulis kode. Gunakan contoh sintetis dan periksa hasil normal, kasus batas dan input tidak lengkap. Ajukan skills/<slug>/SKILL.md beserta references/cases.md melalui PR untuk ditinjau pakar dan pengelola. Hindari data pribadi dan materi tanpa izin. Setelah merge, restart server untuk memuat modul. Perbarui kartu docs/index.html dan docs/id/index.html secara manual.

Gunakan list_skills untuk memilih, lalu start_module dengan module_name dan goal. Alur khusus aplikasi tetap tersedia lewat start_discovery. Lihat PRD.md untuk rancangan lengkap. Implementasi awal memakai node:sqlite dan satu tabel state per proyek. Jalankan bash test.sh di Linux untuk uji integrasi dengan data sementara.
