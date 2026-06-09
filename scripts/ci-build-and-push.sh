#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR=$(cd "$(dirname "$0")/.." && pwd)
REGISTRY="${REGISTRY:-}" 
TAG="${TAG:-local}"
DRY_RUN="${DRY_RUN:-true}"

usage(){
  cat <<EOF
Usage: $0 [--registry REGISTRY] [--tag TAG] [--push]
  --registry REGISTRY   Container registry (e.g. ghcr.io/user)
  --tag TAG             Image tag (default: local)
  --push                Actually push (default: dry-run)
EOF
  exit 1
}

while [[ $# -gt 0 ]]; do
  case $1 in
    --registry) REGISTRY="$2"; shift 2;;
    --tag) TAG="$2"; shift 2;;
    --push) DRY_RUN=false; shift;;
    -h|--help) usage;;
    *) echo "Unknown arg $1"; usage;;
  esac
done

build_and_tag(){
  local name="$1" dir="$2"
  local image="${REGISTRY:+$REGISTRY/}$name:$TAG"
  echo "Building $name -> $image"
  docker build -t "$image" "$dir"
  if [ "$DRY_RUN" = false ]; then
    echo "Pushing $image"
    docker push "$image"
  else
    echo "Dry-run: not pushing $image"
  fi
}

build_and_tag "speckit_sample_backend" "$ROOT_DIR/backend"
build_and_tag "speckit_sample_frontend" "$ROOT_DIR/frontend"

echo "Done."
