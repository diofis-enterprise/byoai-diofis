set -eu
node studio/build.mjs --check
npm run build
base=$PWD
tmp=$(mktemp -d)
pid=
cleanup() {
  if [ -n "$pid" ]; then kill "$pid" 2>/dev/null || true; fi
  rm -rf "$tmp"
}
trap cleanup EXIT
run_suite() {
  DATA_DIR="$tmp/data" PORT=3901 API_KEY_OPTIONAL=demo-a,demo-b node "$base/dist/server.js" &
  pid=$!
  for attempt in {1..50}; do
    kill -0 "$pid"
    if curl -fsS http://127.0.0.1:3901/health 2>/dev/null; then break; fi
    sleep .1
  done
  node "$base/check.mjs"
  kill "$pid"
  wait "$pid" || true
  pid=
}
run_suite
mkdir "$tmp/skills"
cp -r skills/module-author skills/fleet-downtime "$tmp/skills/"
cd "$tmp"
export NO_BUILDER=1
run_suite
