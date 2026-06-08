# Data Model: Docker deploy scripts

This feature introduces deployment artifacts rather than domain data persisted by the application.

## Entities

### Container Image

- `service_name`: `speckit_sample_backend` or `speckit_sample_frontend`
- `tag`: image tag, default `local`
- `registry`: optional registry prefix
- `context_path`: build context (`backend/` or `frontend/`)

### Compose Service

- `name`: `db`, `backend`, `frontend`
- `image`: local or registry image reference
- `build_context`: optional local Docker build context
- `ports`: host/container mapping
- `environment`: service configuration
- `healthcheck`: readiness command and retry policy

### Script Invocation

- `script`: one of `generate-projects.sh`, `ci-build-and-push.sh`, `smoke-test.sh`
- `arguments`: CLI flags
- `environment`: variables such as `REGISTRY`, `TAG`, `DRY_RUN`, `BACKEND_URL`, `FRONTEND_URL`
- `exit_code`: `0` for success, non-zero for validation/build failures

## Relationships

- A `Script Invocation` can create or validate multiple `Container Image` records.
- A `Compose Service` consumes one `Container Image`.
- The `backend` service depends on the `db` service for runtime persistence.
