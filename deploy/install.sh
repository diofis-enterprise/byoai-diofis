#!/usr/bin/env bash
# Pasang BYOAI (byoai.biz.id) di BRIDGE.
# Dijalankan sebagai root karena menulis /etc/systemd dan /etc/traefik.
#   sudo bash /home/hendoriku_com/byoai/deploy/install.sh
set -euo pipefail

[[ ${EUID} -eq 0 ]] || {
  echo "Jalankan dengan sudo/root." >&2
  exit 1
}

SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_USER=hendoriku_com

echo "== 1/4 data + build =="
install -d -o "$APP_USER" -g "$APP_USER" -m 750 "$SRC/data"
if [[ ! -d "$SRC/node_modules" ]]; then
  sudo -u "$APP_USER" bash -lc "cd '$SRC' && npm ci --no-audit --no-fund"
fi
sudo -u "$APP_USER" bash -lc "cd '$SRC' && npm run build"

echo "== 2/4 systemd byoai.service =="
install -m 644 "$SRC/deploy/byoai.service" /etc/systemd/system/byoai.service
systemctl daemon-reload
systemctl enable --now byoai.service

echo "== 3/4 Traefik dynamic config =="
install -m 644 "$SRC/deploy/traefik/byoai-biz-id.yml" /etc/traefik/dynamic/byoai-biz-id.yml

echo "== 4/4 verifikasi =="
for _ in $(seq 1 30); do
  if curl -fsS --max-time 2 http://127.0.0.1:3001/health >/dev/null; then break; fi
  sleep 1
done
printf 'lokal   : '; curl -fsS http://127.0.0.1:3001/health; echo
for _ in $(seq 1 20); do
  if ROUTE=$(curl -fsS --max-time 2 -H 'Host: byoai.biz.id' http://127.0.0.1/health 2>/dev/null); then
    printf 'traefik : %s\n' "$ROUTE"
    break
  fi
  sleep 1
done
printf 'katalog : '; curl -fsS -o /dev/null -w '%{http_code}\n' -H 'Host: byoai.biz.id' http://127.0.0.1/

echo
echo "Selesai. Uji publik: https://byoai.biz.id/ dan https://byoai.biz.id/health"
echo "Untuk mcp.byoai.biz.id: tambahkan public hostname di dashboard"
echo "Cloudflare Tunnel -> http://172.16.30.47:80, lalu uji /health."
