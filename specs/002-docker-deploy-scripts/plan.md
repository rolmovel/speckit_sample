# Implementation Plan: Docker deploy scripts

**Branch**: `002-docker-deploy-scripts` | **Date**: 2026-06-08 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/002-docker-deploy-scripts/spec.md`

## Summary

Create a Docker-based local and CI deployment workflow for the existing VetClinic application, including reusable scripts to generate or preserve project scaffolds, build backend/frontend images, run the stack through Docker Compose with Postgres, and validate health endpoints. The implementation reuses the current Java backend and React frontend scaffolds rather than introducing generic services.

## Technical Context

**Language/Version**: Java 17 backend, React 18 + TypeScript frontend, Bash helper scripts

**Primary Dependencies**: Spring Boot, Maven, Vite, Docker, Docker Compose, Postgres container

**Storage**: PostgreSQL via Docker Compose volume for local stack

**Testing**: Bash smoke test, Docker image build checks, backend Maven tests where applicable

**Target Platform**: Local developer machines and CI runners with Docker

**Project Type**: Web application with backend service, frontend app, and deployment tooling

**Performance Goals**: Compose stack health endpoints respond within 60 seconds; generator completes within 2 minutes on a typical developer machine

**Constraints**: Scripts must fail clearly when Docker/Compose is unavailable; secrets must be supplied through environment files or CI secrets, never hardcoded for production

**Scale/Scope**: One backend service, one frontend service, one local Postgres dependency, optional registry push path

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **API-First & Contract Discipline**: PASS with note. This feature does not introduce public API contract changes. Backend health endpoint usage must align with existing Actuator/health contract.
- **Hexagonal Architecture**: PASS. Deployment tooling wraps existing backend/frontend apps and does not move domain/application code into infrastructure.
- **Test-First**: NEEDS ACTION. Smoke test requirements and CI checks must be defined before further tooling refinement. Existing implementation should add or update tests before behavioral changes.
- **Observability & SLOs**: PASS with note. Docker Compose must expose backend health endpoint; logs must remain available through container logs. Future CI should assert health readiness.
- **Security & Simplicity**: PASS with note. Local `.env` defaults may exist for developer convenience, but production credentials must be provided by environment or CI secrets and ignored by git.
- **Normative architecture docs**: PASS. Backend uses Java/Spring conventions; frontend uses React/Vite conventions; deployment artifacts must not undermine those structures.

## Project Structure

### Documentation (this feature)

```text
specs/002-docker-deploy-scripts/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── compose-stack.md
├── checklists/
│   └── requirements.md
├── spec.md
└── tasks.md
```

### Source Code (repository root)

```text
backend/
├── Dockerfile
├── pom.xml
└── src/

frontend/
├── Dockerfile
├── package.json
└── src/

scripts/
├── README.md
├── ci-build-and-push.sh
├── generate-projects.sh
└── smoke-test.sh

docker-compose.yml
.env.example
```

**Structure Decision**: Use the existing web application layout (`backend/`, `frontend/`) and add deployment tooling at repository root (`docker-compose.yml`) plus reusable scripts under `scripts/`.

## Phase 0: Research

Research output is captured in [research.md](research.md). Key decisions:

- Use the existing Java backend and React frontend scaffolds.
- Include Postgres in Docker Compose by default.
- Support Compose v2 and fall back to legacy `docker-compose` where practical.
- Treat registry push as optional and dry-run by default.

## Phase 1: Design

Design outputs:

- [data-model.md](data-model.md): Deployment artifact model.
- [contracts/compose-stack.md](contracts/compose-stack.md): Expected Compose services, ports, env vars, and health contracts.
- [quickstart.md](quickstart.md): Local usage and verification path.

## Post-Design Constitution Re-check

- **API-First & Contract Discipline**: PASS. No new business API contract; health endpoints are documented as operational contracts.
- **Hexagonal Architecture**: PASS. Dockerfiles and Compose remain infrastructure adapters around app boundaries.
- **Test-First**: CONDITIONAL PASS. `scripts/smoke-test.sh` exists as the executable acceptance check, but the prior execution failure (`Exit Code 126`) indicates script permissions must be corrected before acceptance can pass.
- **Observability & SLOs**: PASS. Health endpoints and container logs are part of quickstart validation.
- **Security & Simplicity**: PASS. `.env.example` must document local-only defaults and registry secrets must stay external.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |

## Risks & Follow-ups

- Scripts currently need executable bits set (`chmod +x scripts/*.sh`) because running `./scripts/generate-projects.sh` returned `126`.
- Existing Dockerfiles should avoid `|| true` around production builds before final acceptance because failed builds must fail CI.
- Compose should expose configurable port mappings via `.env.example`; hardcoded host ports are acceptable only as documented defaults.