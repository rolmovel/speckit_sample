---
description: "Task list for VetClinic feature"
---

# Tasks: VetClinic

**Input**: `specs/001-vetclinic/spec.md`

## Phase 1: Setup (Shared Infrastructure)

- [ ] T001 [P] Initialize backend Maven project and basic folder layout (backend/pom.xml, backend/src/main/java/*)
- [ ] T002 [P] Initialize frontend project (React + TypeScript) with Vite (frontend/package.json, frontend/src)
- [ ] T003 [P] Add `arq_docs` design tokens to project: create `design/tokens/design-tokens.json` and `design/tokens/tokens.css`
- [ ] T004 [P] Configure CI pipeline: build, lint, type-check, unit tests (GitHub Actions workflow at .github/workflows/ci.yml)
- [ ] T005 [P] Add linting and formatting: ESLint/Prettier (frontend) and Checkstyle/Spotless (backend)
- [ ] T006 [P] Create initial `README.md` and `specs/001-vetclinic/quickstart.md` with local run instructions

## Phase 2: Foundational (Blocking Prerequisites)

- [ ] T007 Setup PostgreSQL schema and Flyway migrations location (backend/src/main/resources/db/migration)
- [ ] T008 [P] Implement authentication module (JWT issuance, validation) and secrets config (vault integration placeholder) in backend
- [ ] T009 [P] Add health, metrics and tracing endpoints (Spring Actuator + OpenTelemetry) in backend
- [ ] T010 [P] Implement base hexagonal wiring: `domain`, `application`, `ports`, `adapters` skeleton in backend
- [ ] T011 [P] Create DB access port interfaces for Clients, Animals, Appointments, MedicalRecords (src/ports)
- [ ] T012 Add Testcontainers configuration for integration tests (Postgres)

## Phase 3: User Stories (P1 priority first)

### Story: Clientes y Animales
- [ ] T013 [US1] Implement `POST /api/clients` endpoint and `CreateClient` use-case; file: `backend/src/adapters/inbound/ClientController.java`
- [ ] T014 [US1] Implement `GET /api/clients/{id}` and persistence adapter `PostgresClientRepository` at `backend/src/adapters/outbound/PostgresClientRepository.java`
- [ ] T015 [US1] Implement `POST /api/clients/{id}/animals` and `Animal` repository adapter (`backend/src/adapters/outbound/PostgresAnimalRepository.java`)
- [ ] T016 [US1] Add unit tests for domain logic (`backend/src/test/java/.../domain`) and integration tests for client+animal flows (`backend/src/test/java/.../integration`)

### Story: Citas
- [ ] T017 [US2] Implement `POST /api/appointments` use-case with overlap validation in `application` layer
- [ ] T018 [US2] Implement appointment persistence adapter `PostgresAppointmentRepository` and DB migration
- [ ] T019 [US2] Add integration test that verifies no-overlap constraint using Testcontainers
- [ ] T020 [US2] Implement endpoints to cancel and reschedule appointments (`PUT /api/appointments/{id}/cancel`, `PUT /api/appointments/{id}/reschedule`)

### Story: Historial clínico
- [ ] T021 [US3] Implement `POST /api/animals/{id}/medical-records` to create medical entries (application + domain)
- [ ] T022 [US3] Implement `GET /api/animals/{id}/medical-records` with pagination and filters
- [ ] T023 [US3] Add attachment storage adapter (local filesystem) and tests for upload/association

### Story: Search & Reports
- [ ] T024 [US4] Implement basic search endpoints (`GET /api/search?query=...`) for clients/animals
- [ ] T025 [US5] Implement CSV export for appointments (`GET /api/reports/appointments?from=...&to=...`) as streaming download

### Story: Security & Observability
- [ ] T026 [US6] Protect endpoints with JWT validation and role-based checks (`admin`, `reception`, `vet`)
- [ ] T027 [US7] Configure structured logging with `trace_id` correlation and add example logs in core flows

## Phase N: Polish & Cross-Cutting Concerns

- [ ] T028 [P] Generate OpenAPI spec from controllers and publish `specs/001-vetclinic/contracts/openapi.yaml`
- [ ] T029 [P] Add Storybook stories for key UI components (`frontend/src/components/*`)
- [ ] T030 [P] Add end-to-end tests for critical flows (create client -> create appointment -> add medical record) using Playwright
- [ ] T031 [P] Create `specs/001-vetclinic/data-model.md` with final ER diagram and migration mapping

## Dependencies & Execution Order

- Setup tasks (T001-T006) should run first and are parallelizable.
- Foundational tasks (T007-T012) block user story implementation.
- User story tasks (T013-T027) depend on foundation and can be worked in parallel per story.

## Parallel opportunities

- Infrastructure setup, linting, CI, and token export tasks are parallelizable ([P]).
- Different user stories (clients, appointments, medical records) can be implemented by separate developers in parallel after foundation is ready.

## Estimated Task Count

- Total: 31 tasks

---
_Tasks generated from `specs/001-vetclinic/spec.md`. Run tasks in the order shown; mark tasks completed as PRs are merged._
