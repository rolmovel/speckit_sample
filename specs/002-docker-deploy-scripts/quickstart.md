# Quickstart: Docker deploy scripts

## Prerequisites

- Docker installed and running.
- Docker Compose v2 (`docker compose`) or legacy `docker-compose` available.
- Toolchains needed by the existing backend and frontend projects.

## Local build

```bash
chmod +x scripts/*.sh
./scripts/generate-projects.sh
```

## Start the stack

```bash
docker-compose up --build -d
docker-compose ps
```

## Smoke test

```bash
./scripts/smoke-test.sh --no-build
```

Expected results:

- Backend responds at `http://localhost:8080/actuator/health`.
- Frontend responds at `http://localhost:3000/`.

## CI dry-run

```bash
DRY_RUN=true TAG=ci-local ./scripts/ci-build-and-push.sh --tag ci-local
```

## CI push

```bash
REGISTRY=ghcr.io/your-org TAG=ci-123 ./scripts/ci-build-and-push.sh --registry ghcr.io/your-org --tag ci-123 --push
```
