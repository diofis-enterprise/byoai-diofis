# PRD — BYOAI methodology and knowledge platform
Bahasa Indonesia | [English](PRD.en.md)

[Visi](PRODUCT_VISION.md) · [Arah normatif](PRODUCT_DIRECTION.md) · [Arsitektur](ARCHITECTURE.md) · [Roadmap](ROADMAP.md)

## 1. Tujuan dan pengguna
BYOAI menyediakan metode lintas bidang yang dapat dijalankan dengan AI milik pengguna, tanpa langganan model tambahan dari BYOAI. Pengguna memperoleh hasil yang sesuai tujuan; pakar menyusun/revisi metode tanpa coding; peneliti mengevaluasi kualitas berdasarkan bukti; pengelola menerbitkan versi yang ditinjau. App Builder bukan persyaratan bagi modul lain. Free SaaS dan self-host adalah sasaran distribusi; biaya model mengikuti penyedia pengguna.

## 2. Kontrak produk
| ID | Kebutuhan | Status pada baseline production 355048e |
|---|---|---|
| R1 | Katalog modular: skill, referensi dan entrypoint; metode dapat digunakan tanpa project/key | Aktif, dua skill |
| R2 | Wawancara adaptif bila sesuai; aturan, pengecualian, keputusan terbuka, keluaran sesuai bidang; PRD-only diperbolehkan | Aktif pada App Builder, evaluasi perilaku lengkap pending |
| R3 | Project Memory opsional dan terisolasi; generalisasi konteks lintas bidang | Memori app-oriented aktif; generalisasi kandidat PR #1 |
| R4 | Pakar/AI membuat atau merevisi draf secara privat; publikasi sukarela dengan review dan hak distribusi | create_module memberi panduan; Studio, improve_module dan alur publikasi lanjutan belum di production |
| R5 | Learning Lab: kontribusi sesi sukarela, review, hapus, retensi, ekspor privat | Phase 1 aktif menurut laporan deployment; penggunaan nyata belum terverifikasi |
| R6 | Evaluasi framework, proses dan output terpisah; benchmark lintas model, bukti versi, regresi | Kasus D01–D08 tersedia; evaluator dan benchmark lengkap belum berjalan |
| R7 | Riset offline dan perbaikan terkontrol, tanpa auto-update atau training dari izin Phase 1 | Rencana; persetujuan, dataset dan evaluasi terpisah |
| R8 | Distribusi portabel, akses publik tanpa key, isolasi penyimpanan privat, tanpa inference runtime | Remote MCP Gemini terbukti; self-host parity dan lintas model belum lengkap |

## 3. Kontrak layanan saat ini
Node.js 24, TypeScript strict, Express, MCP SDK, Zod, gray-matter, node:sqlite. Service native systemd pada BRIDGE, bind 127.0.0.1:3001, Cloudflare Tunnel → Traefik. Website EN / dan ID /id/, health /health. Endpoint utama https://byoai.biz.id/mcp (Streamable HTTP stateless); alias mcp.byoai.biz.id opsional belum diverifikasi. Tidak ada perubahan DNS/Pages. POST MCP, OPTIONS 204 sesuai CORS, GET/DELETE 405, Host/Origin/Bearer validation; dua origin yang disetujui pada deployment. Detail [deploy/README.md](deploy/README.md).

### A. Katalog dan metode
Folder skills/<slug>/SKILL.md dengan frontmatter name/description; references/*.md opsional, dimuat saat startup. Resources skill://catalog, skill://<slug>/SKILL.md dan skill://<slug>/references/<file>. Lima tool publik: list_skills, get_skill(name), get_reference(name,file), start_module(module_name,goal), create_module(field,outcome). Dua tool terakhir mengembalikan panduan, bukan membuat proyek/publikasi. Prompts: list_skills, start_discovery(initial_idea), lock_prd(project_id), slice_tasks(project_id), run_next_task(project_id), create_module, start_module. Dukungan prompt/resource berbeda menurut client. App Builder mengikuti discovery adaptif, tidak dibatasi dua langkah.

### B. Project Memory
Bearer valid membuka lima tool: project_init(project_name,stack_mode,delivery_mode); project_save_artifact(project_id,artifact_type,content) dengan tipe PRD/TASKS/AGENTS/MEMORY; project_get_context(project_id,scope) dengan pointer_only/current_phase/full; task_complete(project_id,task_id,files_changed,decision_note); gate_approve(project_id,gate_id). SQLite memory.sqlite tabel projects berkey owner hash dan id, state JSON. Resource privat /pointer, /prd, /tasks, /log di memory://projects/<id>/; log berisi event state, bukan transkrip. Rotasi key memerlukan desain migrasi; generalisasi belum rilis.

### C. Learning Lab
Jika LEARNING_ENABLED=1: tool learning_prepare membuat draf transkrip yang sudah disanitasi setelah consent eksplisit; /learning.html untuk impor manual, review, submit dan delete melalui tautan capability privat. learning.sqlite terpisah; draf 24 jam, submitted 90 hari, ekspor JSONL lokal hanya submitted belum kedaluwarsa. Tidak ada rekaman otomatis. Consent connector tidak sama dengan consent riset. Fingerprint hash skill/referensi saat capture bukan bukti versi historis yang digunakan. Tidak ada raw dataset publik, training atau auto-update. Lihat [LEARNING_LAB.md](LEARNING_LAB.md).

## 4. Acceptance dan non-goals
- R1/R8: uji anonymous tools, CORS, kompatibilitas client, dan tanpa App Builder bila generalisasi diintegrasikan.
- R2/R6: kasus D01–D08, dialog pembanding, skor proses/output terpisah dan bukti versi. Bukan sekadar tes transport.
- R3: isolasi owner, task gate, portability/delete/rotation/restore sebelum memperluas memori.
- R4: pakar nonprogrammer mampu membuat/revisi draf, menguji dan memilih publikasi; moderasi dan hak distribusi.
- R5: consent, token salah, origin, expiry, deletion, export isolation, real client flow; bukti dari data sintetis atau kontribusi yang diizinkan.
- R7: penelitian offline dengan data sah, evaluator terkalibrasi, hasil eksperimen terdokumentasi, review dan PR. Tidak ada inference wajib bagi runtime atau otomatisasi update.

Bukan chatbot baru, penyedia model, platform App Builder eksklusif, perekam percakapan otomatis atau marketplace prompt. Jangan menjanjikan aplikasi siap produksi/validasi pakar tanpa bukti. Prioritas dan status fitur terpisah di roadmap; pause berlaku sampai pemilik melanjutkan.
