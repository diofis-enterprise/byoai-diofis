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

Klien desktop (Cursor, Claude Code, Codex) mengirim `Authorization: Bearer <kunci>`
bila `API_KEY_OPTIONAL` diisi. Tanpa kunci hanya katalog/prompt yang tersedia.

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
