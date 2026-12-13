set -e
npm run build
DATA_DIR=$(mktemp -d)
export DATA_DIR
LEARNING_ENABLED=1 LEARNING_PUBLIC_URL=http://127.0.0.1:3901 PORT=3901 API_KEY_OPTIONAL=demo-a,demo-b node dist/server.js &
pid=$!
trap 'kill $pid 2>/dev/null; rm -rf "$DATA_DIR"' EXIT
sleep 1
curl -fsS http://127.0.0.1:3901/health
node check.mjs
