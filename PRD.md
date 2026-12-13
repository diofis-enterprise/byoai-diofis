# PRD: BYOAI Multi-Skill MCP Hub (`byoai.biz.id`)

Bahasa Indonesia | [English](PRD.en.md)

## 1. Ringkasan Produk & Tujuan
- **Nama Proyek:** `byoai-mcp-hub`
- **Distribusi:** Free SaaS di `byoai.biz.id` dan opsi open-source self-hosted. Pengguna membawa AI sendiri; biaya model mengikuti penyedia pengguna.
- **Domain:**
  - `https://byoai.biz.id` — Katalog open-source, dokumentasi, dan panduan koneksi ke berbagai client AI.
  - `https://byoai.biz.id/mcp` — Endpoint Remote MCP utama.
  - `https://byoai.biz.id/health` — Health check.
  - `https://mcp.byoai.biz.id/mcp` — Alias opsional, hanya setelah konfigurasi dan verifikasi.
- **Konsep Utama (BYOAI / Zero-Token Server):** MCP Server open-source yang di-host di mesin/VPS sendiri tanpa memanggil API LLM sama sekali. Seluruh pemakaian token murni ditanggung client AI milik pengguna (Cursor, Claude Code, Windsurf, Codex, Gemini, dll.).
- **Dua Pilar Inti:**
  1. **Lapisan Memori & Konteks Proyek:** Menyimpan, melacak, dan menyajikan state proyek (`PRD.md`, `TASKS.md`, `PROJECT_MEMORY.md`, pointer task aktif, dan status checkpoint gate).
  2. **Kurasi Best Practice & Multi-Skill Framework:** Auto-discovery folder `/skills/<skill-name>/` berisi `SKILL.md` dan `references/`, disajikan secara *lazy-loaded* agar hemat token di sisi pengguna.

---

## 2. Arsitektur & Tech Stack (Self-Hosted, Zero-Token)
- **Runtime:** Node.js (v20+) + TypeScript (`strict: true`)
- **MCP SDK:** `@modelcontextprotocol/sdk`
- **Transport:**
  - **Streamable HTTP / SSE:** Untuk akses remote di `https://byoai.biz.id/mcp`.
  - **Stdio (opsional):** Untuk pengujian lokal / self-host via `npx`.
- **Storage:** SQLite (`better-sqlite3` atau Drizzle SQLite) untuk metadata proyek, pointer task, dan log keputusan + penyimpanan artefak Markdown terisolasi per `user_id` & `project_id`.
- **Keamanan & Akses:**
  - Mode publik (read-only untuk katalog skill & framework) + Bearer Token opsional untuk menyimpan Project Memory per pengguna.
  - Isolasi ketat antar `user_id` dan `project_id`.

---

## 3. Komponen 1: Lapisan Memori & Konteks Proyek

### A. MCP Tools
| Tool Name | Input Utama | Fungsi Deterministik |
| --- | --- | --- |
| `project_init` | `project_name`, `stack_mode`, `delivery_mode` | Membuat proyek baru, inisialisasi `PROJECT_MEMORY.md`, dan set status di `Gate 0`. |
| `project_save_artifact` | `project_id`, `artifact_type` (`PRD` \| `TASKS` \| `AGENTS` \| `MEMORY`), `content` | Menyimpan/memperbarui dokumen spesifikasi dan mencatat timestamp revisi. |
| `project_get_context` | `project_id`, `scope` (`pointer_only` \| `current_phase` \| `full`) | Mengembalikan konteks proyek secara hemat token (default `pointer_only` hanya mengirim Active Pointer, Locked Stack, dan 1 task aktif berikutnya). |
| `task_complete` | `project_id`, `task_id`, `files_changed[]`, `decision_note` | Menandai `[x]` pada `TASKS.md`, memajukan pointer ke task berikutnya, dan mendeteksi `[CHECKPOINT GATE]` (`gate_reached: true`). |
| `gate_approve` | `project_id`, `gate_id` | Membuka kunci checkpoint gate setelah user konfirmasi (`"lanjut"`). |

### B. MCP Resources (Read-Only State)
- `memory://projects/{project_id}/pointer` — Ringkasan super pendek (<300 token).
- `memory://projects/{project_id}/prd` — Isi `PRD.md`.
- `memory://projects/{project_id}/tasks` — Isi `TASKS.md`.
- `memory://projects/{project_id}/log` — Isi `PROJECT_MEMORY.md`.

---

## 4. Komponen 2: Kurasi Best Practice & Multi-Skill Framework

### A. Auto-Discovery Folder `/skills/`
- Setiap folder di `/skills/<skill-name>/` wajib memiliki `SKILL.md` (dengan frontmatter YAML `name`, `description`) dan opsional folder `references/`.
- Skill pertama (etalase v1): `skills/guided-app-builder/`.
- Kontributor open-source cukup mengajukan Pull Request menambah folder skill baru; server otomatis memuatnya saat restart/reload.

### B. MCP Prompts
| Prompt Name | Argumen Opsional | Fungsi |
| --- | --- | --- |
| `list_skills` | `category` | Menampilkan daftar singkat skill (hanya `name` & `description`, hemat token). |
| `start_discovery` | `initial_idea` | Memicu Stage 1 `guided-app-builder` (2-Step Anti-Interrogation). |
| `lock_prd` | `project_id` | Memicu Stage 2 + Autopilot Engineering Best Practices. |
| `slice_tasks` | `project_id` | Memicu Stage 3 (`Phase x Layer`, Frontend-First). |
| `run_next_task` | `project_id` | Memicu Stage 5 (1 task per giliran, terhubung ke `pointer_only`). |

### C. MCP Resources (Lazy-Loaded)
- `skill://catalog` — Metadata JSON semua skill di folder `/skills/`.
- `skill://{skill_name}/SKILL.md` — Instruksi inti skill.
- `skill://{skill_name}/references/{filename}` — File referensi/template (baru ditarik saat dibutuhkan).

---

## 5. Deployment & Operasional di Host Sendiri
- **Resource Minimal:** 1 vCPU, 512MB RAM.
- **Layanan bersama:** Cloudflare Tunnel → Traefik → Node.js pada BRIDGE; lihat [deploy/README.md](deploy/README.md).
  - `byoai.biz.id/` -> katalog statis (`docs/index.html`)
  - `byoai.biz.id/mcp` -> MCP Server (`localhost:3001`)
- **Process Manager aktual:** systemd (`byoai.service`). Alternatif proxy dan process manager tetap memungkinkan untuk self-hosting.
- **Health Check:** Endpoint `GET /health` mengembalikan `{ status: "ok", skills_loaded: N }`.
