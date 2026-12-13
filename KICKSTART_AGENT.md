# KICKSTART_AGENT.md — Panduan Build & Deploy untuk AI Agent

Bahasa Indonesia | [English](KICKSTART_AGENT.en.md)

Halo AI Agent. Tugas awal dokumen ini adalah membangun **BYOAI Multi-Skill MCP Hub** (`https://byoai.biz.id/` dan `https://byoai.biz.id/mcp`) berdasarkan `PRD.md` dan folder `skills/` yang sudah tersedia di repositori ini.

Deployment layanan bersama sudah memiliki konfigurasi BRIDGE, Cloudflare Tunnel dan Traefik di [deploy/README.md](deploy/README.md). Jangan melakukan deployment ulang, mengganti DNS atau mengaktifkan GitHub Pages dari panduan starter ini. Verifikasi checkout, status layanan dan otorisasi sebelum perubahan produksi.

## Prinsip Wajib
1. **Zero LLM Calls di Server:** Jangan pasang SDK OpenAI/Anthropic/Gemini di server ini. Semua tool/resource/prompt harus 100% deterministik.
2. **Auto-Discovery Skills:** Jangan hardcode isi `skills/guided-app-builder/`. Baca seluruh subfolder di `./skills/` secara dinamis saat server start (parse frontmatter `SKILL.md` + expose `references/*`).
3. **Production-Clean:** Gunakan TypeScript (`strict: true`), validasi input dengan `zod`, dan siapkan `.env.example` (jangan commit secret).

## Langkah Eksekusi Berurutan

### Tahap 1: Inisialisasi Proyek & Dependensi
1. Inisialisasi `package.json` (ESM / TypeScript, Node.js v20+).
2. Pasang dependensi inti: `@modelcontextprotocol/sdk`, `zod`, `better-sqlite3`, `gray-matter`, dan framework HTTP ringan (misal `express` atau `hono` + `@types/*`).
3. Buat `tsconfig.json` dan `.env.example` (`PORT=3001`, `DATA_DIR=./data`, `API_KEY_OPTIONAL=`).

### Tahap 2: Bangun Komponen 2 (Skill Auto-Discovery & Framework)
1. Buat loader `src/skills/loader.ts` yang memindai `./skills/*/SKILL.md` dan `./skills/*/references/*`.
2. Daftarkan **MCP Resources**:
   - `skill://catalog` (ringkasan `name` & `description` saja — hemat token)
   - `skill://{skill_name}/SKILL.md`
   - `skill://{skill_name}/references/{filename}`
3. Daftarkan **MCP Prompts** sesuai `PRD.md` (`list_skills`, `start_discovery`, `lock_prd`, `slice_tasks`, `run_next_task`).

### Tahap 3: Bangun Komponen 1 (Lapisan Memori & Konteks Proyek)
1. Buat layer penyimpanan SQLite (`src/memory/db.ts`) untuk tabel `projects`, `artifacts`, dan `progress_logs` dengan isolasi `user_id` & `project_id`.
2. Daftarkan **MCP Tools**:
   - `project_init`
   - `project_save_artifact`
   - `project_get_context` (default `pointer_only`)
   - `task_complete` (otomatis mendeteksi `[CHECKPOINT GATE]` -> `gate_reached: true`)
   - `gate_approve`
3. Daftarkan **MCP Resources** untuk state proyek (`memory://projects/{project_id}/pointer`, `/prd`, `/tasks`, `/log`).

### Tahap 4: Transport HTTP/SSE & Health Check
1. Ekspos MCP Server via Streamable HTTP / SSE pada endpoint `/mcp` di port `3001` (atau `process.env.PORT`).
2. Tambahkan endpoint `GET /health` yang mengembalikan `{ "status": "ok", "skills_loaded": <jumlah> }`.
3. Buat halaman katalog statis sederhana di `docs/index.html` untuk `byoai.biz.id` yang menampilkan daftar skill aktif dan snippet konfigurasi JSON MCP. Jaga keselarasan versi Inggris dan Indonesia.

### Tahap 5: Verifikasi & Deployment di Host
1. Jalankan `npm run build` dan pastikan zero TypeScript error.
2. Tes lokal `curl http://localhost:3001/health` dan verifikasi list resources/tools MCP.
3. Gunakan konfigurasi deployment yang sudah tersedia di `deploy/` untuk layanan bersama; alternatif self-hosted tidak menggantikan konfigurasi produksi.
4. Laporkan ringkasan hasil deploy, endpoint aktif, dan langkah tes cepat ke pemilik server.
