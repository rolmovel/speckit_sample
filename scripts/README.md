# Docker scripts

This folder contains helper scripts to generate project Dockerfiles, build images and push them from CI.

Usage examples:

Local generate & build:
```bash
./scripts/generate-projects.sh
docker-compose up --build
```

CI build & optional push:
```bash
REGISTRY=ghcr.io/yourorg TAG=ci-123 ./scripts/ci-build-and-push.sh --registry ghcr.io/yourorg --tag ci-123 --push
```

Notes:
- `generate-projects.sh` will create `backend/Dockerfile` and `frontend/Dockerfile` if missing and attempt to build local images.
- `ci-build-and-push.sh` supports `--registry`, `--tag` and `--push` flags. By default it runs in dry-run mode.
 
 Smoke test:
 
 ```bash
 ./scripts/smoke-test.sh   # runs docker-compose up --build -d then polls health endpoints
 ./scripts/smoke-test.sh --no-build   # only starts compose then polls
 ```
 
 Environment variables:
 - `BACKEND_URL` and `FRONTEND_URL` can override default health endpoints.
 - `TIMEOUT` controls wait timeout in seconds (default 120).
