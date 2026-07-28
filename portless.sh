#!/usr/bin/env bash
# Serve the app-chrome gallery at https://app-chrome.localhost — no port to
# remember, no cookie/storage clashes (via portless).
#
# What it does:
#   1. ensures the portless proxy is up and the route
#      app-chrome.localhost -> :APP_PORT is registered (idempotent), then
#   2. launches the Vite gallery on that port.
#
# This gallery owns its own hostname and port (8092) so it can run ALONGSIDE
# everything else. Ports in the neighbourhood, so 8092 stays deliberate:
#   8080 obney · 8081 reasonstack site · 8082 design · 8085 silo
#   8090 brand · 8091 reasonstack-ui · 18181 ops
#
# `--force` below is scoped to app-chrome.localhost and only re-points OUR OWN
# hostname when APP_PORT changes. Never point it at a hostname another app owns
# — that silently steals the name and the two can't run at once. (reasonstack-ui
# learned this the hard way; see its portless.sh.)
#
# Usage:  ./portless.sh        # -> https://app-chrome.localhost
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_PORT="${APP_PORT:-8092}"

if command -v portless >/dev/null 2>&1; then
  # Proxy is a shared daemon (HTTPS :443); start is idempotent. A cold start
  # elevates via sudo — if it's already running (usual case) this is a no-op.
  portless proxy start >/dev/null 2>&1 || true
  portless alias app-chrome "$APP_PORT" --force >/dev/null 2>&1 || true
  echo "→ https://app-chrome.localhost   (portless → localhost:$APP_PORT)"
else
  echo "portless not installed — serving plain at http://localhost:$APP_PORT" >&2
fi

cd "$ROOT"
exec npx vite --port "$APP_PORT" --strictPort
