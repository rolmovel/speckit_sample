#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR=$(cd "$(dirname "$0")/.." && pwd)
COMPOSE_FILE="$ROOT_DIR/docker-compose.yml"
BUILD_ON_START=true
TIMEOUT=${TIMEOUT:-120}

command -v docker >/dev/null 2>&1 || { echo "Docker not installed" >&2; exit 2; }

if command -v docker-compose >/dev/null 2>&1; then
  COMPOSE=(docker-compose -f "$COMPOSE_FILE")
else
  COMPOSE=(docker compose -f "$COMPOSE_FILE")
fi

while [[ $# -gt 0 ]]; do
  case $1 in
    --no-build) BUILD_ON_START=false; shift;;
    --timeout) TIMEOUT="$2"; shift 2;;
    -h|--help) echo "Usage: $0 [--no-build] [--timeout seconds]"; exit 0;;
    *) echo "Unknown arg $1"; exit 1;;
  esac
done

if [ "$BUILD_ON_START" = true ]; then
  echo "Starting compose (build) ..."
  "${COMPOSE[@]}" up --build -d
else
  echo "Starting compose without build ..."
  "${COMPOSE[@]}" up -d
fi

BACKEND_URL=${BACKEND_URL:-http://localhost:8889/actuator/health}
FRONTEND_URL=${FRONTEND_URL:-http://localhost:8888/}

start_time=$(date +%s)
end_time=$((start_time + TIMEOUT))

check_url(){
  local url="$1"
  if curl -s -f "$url" >/dev/null; then
    return 0
  fi
  return 1
}

echo "Waiting for backend at $BACKEND_URL"
while ! check_url "$BACKEND_URL"; do
  if [ $(date +%s) -ge $end_time ]; then
    echo "Timeout waiting for backend ($BACKEND_URL)" >&2
    "${COMPOSE[@]}" ps
    exit 3
  fi
  sleep 2
done
echo "Backend is healthy"

echo "Waiting for frontend at $FRONTEND_URL"
while ! check_url "$FRONTEND_URL"; do
  if [ $(date +%s) -ge $end_time ]; then
    echo "Timeout waiting for frontend ($FRONTEND_URL)" >&2
    "${COMPOSE[@]}" ps
    exit 4
  fi
  sleep 2
done
echo "Frontend is healthy"

echo "Smoke test passed"
exit 0
