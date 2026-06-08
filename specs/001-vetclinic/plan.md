# Implementation Plan: VetClinic

**Branch**: `001-vetclinic` | **Date**: 2026-06-08 | **Spec**: [specs/001-vetclinic/spec.md](specs/001-vetclinic/spec.md)

**Input**: Feature specification from `/specs/001-vetclinic/spec.md`

## Summary
MVP backend + frontend to manage clients, animals, appointments and medical records. Backend will be implemented in Spring Boot (hexagonal architecture) with PostgreSQL; frontend in React+TypeScript. Follow the repository Constitution and `arq_docs` guidelines.

## Technical Context

**Language/Version**: Java 17 (LTS) with Spring Boot 3.x; Frontend: TypeScript 5.x + React 18.

**Primary Dependencies**:
- Backend: Spring Boot 3.x, Spring Web, Spring Data JPA, Spring Security (JWT), Spring Kafka (optional), Spring Actuator, Flyway, Resilience4j, Micrometer, OpenTelemetry auto-instrumentation.
- Testing: JUnit 5, Mockito, Testcontainers, RestAssured for API integration tests.
- Frontend: React 18, Vite or Next.js (decide in implementation), RTK Query or React Query for data fetching, Storybook for components.

**Storage**: PostgreSQL primary; Redis optional for caching; object storage (S3-compatible) for attachments.

**Testing**: Unit tests (JUnit/Testing Library), integration tests using Testcontainers, contract tests from OpenAPI.

**Target Platform**: Containerized services (Docker) deployable to Kubernetes.

**Project Type**: Web application (backend + frontend)

**Performance Goals**: p95 latency < 300ms for core API calls; initial scalability target 1000 concurrent users (plan to iterate).

**Constraints**: Follow Hexagonal Architecture and token/style/CI rules in `arq_docs` and Constitution.

## Constitution Check
GATE: Plan follows the Constitution (hexagonal architecture, test-first, observability). Any deviations must be justified in this plan.

## Project Structure

Documentation (this feature)

```text
specs/001-vetclinic/
├── spec.md
├── plan.md        # this file
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
└── tasks.md
```

Source layout (selected)

```text
backend/
├── pom.xml
├── src/main/java/com/example/vetclinic
│   ├── domain/
│   ├── application/
│   ├── ports/
│   ├── adapters/
│   │   ├── inbound/   # controllers, mappers
│   │   └── outbound/  # repos, gateways
│   └── infra/         # config, wiring
└── src/test/

frontend/
├── package.json
└── src/
    ├── features/
    ├── components/
    └── api/            # generated clients from OpenAPI
```

**Structure Decision**: Option 2 — Web application with separate `backend/` and `frontend/` projects, facilitating independent CI and deployments.

## Complexity Tracking
No Constitution violations identified. All core rules (hexagonal, test-first, observability) are supported by the chosen stack.

## Phase 0: Research tasks
- R0.1 Confirm attachment storage choice (S3 vs filesystem) and retention policies.
- R0.2 Pick frontend deployment model: static SPA (Vite) vs SSR (Next.js).
- R0.3 Finalize notification provider (Email/SMS) for later integration.

## Phase 1: Design outputs (deliverables)
- `research.md` addressing R0.x items.
- `data-model.md` with entities and relations (Postgres schemas).
- `contracts/` with OpenAPI v3 minimal definitions for `clients`, `animals`, `appointments`, `medical-records`.
- `quickstart.md` with local run instructions.

## Phase 2: Implementation pointers
- Scaffold backend service with Hexagonal layout, example `Client` entity, `ClientRepository` port and `PostgresClientRepository` adapter.
- Generate OpenAPI and client types for frontend.
- Add CI pipeline steps: build, lint, unit tests, integration tests (Testcontainers), contract checks.

## Risks and Mitigations
- R: Attachment storage increases infra scope. M: Start with local filesystem + Testcontainers; migrate to S3 in Phase 2.
- R: Notification provider unavailable. M: Use mocked delivery and logs; provide a worker to replay deliveries.

## Owner & Contacts
- Owner: [TBD]

---
_Plan created to bootstrap implementation. Next: run Phase 0 research and create `specs/001-vetclinic/research.md`._
