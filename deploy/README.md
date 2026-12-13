# Deploy BYOAI di BRIDGE (byoai.biz.id)

Backend berjalan native (Node.js) di `127.0.0.1:3001`; trafik publik masuk
lewat Cloudflare Tunnel ke Traefik (`byoai.biz.id` -> `http://172.16.30.47:80`).

## Prasyarat

- Node.js 24 dan npm.
- `npm ci && npm run build` sudah dijalankan.
- `.env` (tidak di-commit) berisi `PORT`, `DATA_DIR`, `API_KEY_OPTIONAL`,
  `ALLOWED_HOSTS`, `ALLOWED_ORIGINS`. Contoh: `.env.example`.

## Pasang

```bash
sudo bash deploy/install.sh
```

Skrip memasang:

- `/etc/systemd/system/byoai.service` (`systemctl enable --now byoai`)
- `/etc/traefik/dynamic/byoai-biz-id.yml` (file provider memuat sendiri)

## Endpoint

| URL | Isi |
| --- | --- |
| `https://byoai.biz.id/` | Katalog statis (`docs/index.html`) |
| `https://byoai.biz.id/health` | `{"status":"ok","skills_loaded":N}` |
| `https://byoai.biz.id/mcp` | MCP Streamable HTTP |
| `https://mcp.byoai.biz.id/mcp` | Idem (setelah hostname publik ditambahkan di dashboard Cloudflare Tunnel) |

## MCP: publik vs terautentikasi

Tanpa `Authorization`, klien mendapat lima tool framework **read-only**:

| Tool | Isi |
| --- | --- |
| `list_skills` | Katalog skill (nama + deskripsi) |
| `get_skill` | Isi `skill://<name>/SKILL.md` |
| `get_reference` | Isi `skill://<name>/references/<file>` |
| `start_module` | Panduan memulai modul (teks, tanpa state) |
| `create_module` | Panduan authoring modul (teks, tanpa state) |

Tidak ada tool publik yang menulis tabel `projects`; `create_module` hanya
mengembalikan panduan `skill://module-author/SKILL.md`.

Dengan `Authorization: Bearer <kunci>`, lima tool memori proyek ditambahkan:
`project_init`, `project_save_artifact`, `project_get_context`, `task_complete`,
`gate_approve`. Data diisolasi per kunci (hash SHA-256 header Authorization),
jadi kunci lain tidak dapat membaca atau mengubah proyek.

Prompt dan resource lama tetap tersedia untuk klien yang mendukungnya
(`list_skills`, `start_discovery`, `lock_prd`, `slice_tasks`, `run_next_task`,
`create_module`, `start_module`, serta `skill://…`).

## Learning Lab (opt-in)

Set `LEARNING_ENABLED=1` dan `LEARNING_PUBLIC_URL=https://byoai.biz.id` hanya setelah operator memverifikasi kebijakan retensi, akses privat, dan pengujian. Tool tambahan `learning_prepare` tidak menyentuh project memory; membuat draf sementara dengan persetujuan eksplisit. Pengguna membuka halaman review untuk menyetujui kontribusi atau menghapusnya. Lihat [panduan Learning Lab](../LEARNING_LAB.md). Tidak ada perekaman otomatis. Pastikan `data/learning.sqlite` tidak dipublikasikan dan backup privat mengikuti retensi.

## CORS dan metode HTTP

- Allowlist ketat: `https://gemini.google.com` dan `https://byoai.biz.id`.
  `ALLOWED_ORIGINS` dapat menimpanya; wildcard tidak didukung.
- `OPTIONS /mcp` -> `204` + header CORS untuk origin yang diizinkan, `403`
  untuk origin lain.
- `GET`/`DELETE /mcp` -> `405` dengan `Allow: POST` (server stateless, tanpa
  stream SSE dan tanpa sesi).
- `POST /mcp` tetap memeriksa Host, Origin, dan Bearer.

## Catatan rekonsiliasi PR #1

PR #1 (`feat/multidomain-modules`) juga mengubah `src/server.ts`, `check.mjs`,
`test.sh`, dan dokumen. Saat merekonsiliasi, pertahankan:

- lima tool publik read-only, tool opt-in Learning Lab, dan lima tool memori terautentikasi;
- allowlist CORS ketat dan perilaku `405` untuk GET/DELETE;
- prompt dan resource yang sudah ada.

Jangan menimpa bagian ini dengan versi lama dari branch tersebut.

## Verifikasi

```bash
curl -fsS http://127.0.0.1:3001/health
curl -fsS -H 'Host: byoai.biz.id' http://127.0.0.1/health
curl -fsS https://byoai.biz.id/health
```

## Catatan

- `mcp.byoai.biz.id` butuh entri public hostname di dashboard Cloudflare Tunnel
  (service `http://172.16.30.47:80`); CNAME-nya dibuat otomatis oleh dashboard.
- Apex `byoai.biz.id` sudah memakai terowongan tersebut, jadi router Traefik
  pada entrypoint `web` yang melayani permintaan sehari-hari.
