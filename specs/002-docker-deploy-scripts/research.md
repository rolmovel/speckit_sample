# Research: Docker deploy scripts

## Decision 1: Reuse existing application stack

**Decision**: Reuse the repository's Java backend and React frontend instead of generating generic services.

**Rationale**: The repository already contains working backend/frontend scaffolds and architecture guidance. Reusing them reduces duplication and aligns the Docker workflow with the real app.

**Alternatives considered**:
- Generic minimal HTTP services: simpler but less valuable for the real application.
- Configurable generator: flexible but unnecessary complexity for the current feature.

## Decision 2: Include Postgres in Compose

**Decision**: Include a `db` service in `docker-compose.yml` by default.

**Rationale**: The backend uses relational persistence and Flyway migrations, so local execution should be reproducible without external database setup.

**Alternatives considered**:
- External DB only: lighter compose file but poor onboarding.
- Optional DB override: useful later, but default-on DB is the clearest baseline.

## Decision 3: Dry-run registry push by default

**Decision**: `scripts/ci-build-and-push.sh` should not push unless `--push` is explicit.

**Rationale**: Avoids accidental publication from local machines and makes CI adoption safer.

**Alternatives considered**:
- Always push if `REGISTRY` is set: convenient but risky.

## Decision 4: Smoke test through HTTP health checks

**Decision**: Validate backend and frontend readiness by polling HTTP endpoints from `scripts/smoke-test.sh`.

**Rationale**: This is simple, deterministic, and maps directly to the success criteria.

**Alternatives considered**:
- Inspect container states only: insufficient because `Up` does not guarantee app readiness.
