# Tasks: Docker deploy scripts

## Phase 1: Setup (Shared Infrastructure)

- [ ] T001 [P] Create `scripts/` directory and add `README.md` (scripts/README.md)
- [ ] T002 [P] Add `scripts/generate-projects.sh` to generate Dockerfiles and skeleton projects (scripts/generate-projects.sh)
- [ ] T003 [P] Add `scripts/ci-build-and-push.sh` to build and optionally push images (scripts/ci-build-and-push.sh)
- [ ] T004 [P] Add `scripts/smoke-test.sh` to run `docker-compose` and validate health endpoints (scripts/smoke-test.sh)
- [ ] T005 [P] Add repository-level `docker-compose.yml` to orchestrate `db`, `backend`, and `frontend` (docker-compose.yml)

---

## Phase 2: Foundational (Blocking Prerequisites)

- [ ] T006 Create `backend/Dockerfile` multi-stage build with healthcheck (backend/Dockerfile)
- [ ] T007 Create `frontend/Dockerfile` build + nginx with healthcheck (frontend/Dockerfile)
- [ ] T008 [P] Ensure `backend` app is configurable via env vars for DB and server port (backend/ application.properties or env)
- [ ] T009 [P] Ensure `frontend` reads API base URL from env (frontend/Vite config / env)
- [ ] T010 [P] Add `.env.example` documenting ports, DB credentials, TAG and registry variables (.env.example)
- [ ] T011 [P] Update `specs/002-docker-deploy-scripts/spec.md` and `checklists/requirements.md` with final decisions (specs/002-docker-deploy-scripts/spec.md)

---

## Phase 3: User Story 1 - Generate projects and images (Priority: P1)

**Goal**: Provide a simple script that generates minimal frontend/backend scaffolds (if absent), creates Dockerfiles, and builds local images.

- [ ] T012 [US1] Implement scaffold generation logic for `frontend/` (create minimal `package.json`, `src/`, build script) (scripts/generate-projects.sh)
- [ ] T013 [US1] Implement scaffold generation logic for `backend/` (create minimal `pom.xml`, `src/`, Spring Boot app placeholder) (scripts/generate-projects.sh)
- [ ] T014 [US1] Build images locally and tag them `speckit_sample_backend:<TAG>` and `speckit_sample_frontend:<TAG>` (scripts/generate-projects.sh)
- [ ] T015 [US1] Add unit/smoke test that verifies images exist locally (`docker images | grep speckit_sample`) (scripts/smoke-test.sh)

---

## Phase 4: User Story 2 - Local deployment via Docker Compose (Priority: P1)

**Goal**: Start the full stack locally with `docker-compose up --build` and verify health endpoints.

- [ ] T016 [US2] Configure `docker-compose.yml` services, networks and volumes; document overrides (docker-compose.yml)
- [ ] T017 [US2] Add healthchecks for `backend` and `frontend` (docker-compose.yml)
- [ ] T018 [US2] Provide `scripts/smoke-test.sh` to run compose and assert endpoints (`/actuator/health` and `/`) (scripts/smoke-test.sh)
- [ ] T019 [US2] Document local run steps in `scripts/README.md` and `specs/002-docker-deploy-scripts/spec.md` (scripts/README.md, spec)

---

## Phase 5: User Story 3 - CI-friendly build and push (Priority: P2)

**Goal**: Provide a script usable in CI to build images and optionally push to a registry.

- [ ] T020 [US3] Implement `scripts/ci-build-and-push.sh` with `--registry`, `--tag` and `--push` options (scripts/ci-build-and-push.sh)
- [ ] T021 [US3] Add optional dry-run mode and guard for missing registry credentials (scripts/ci-build-and-push.sh)
- [ ] T022 [US3] Create `.github/workflows/ci-docker.yml` to run `ci-build-and-push.sh --dry-run` and `scripts/smoke-test.sh` on a runner with Docker ( .github/workflows/ci-docker.yml )
- [ ] T023 [US3] Provide example usage and env matrix in `scripts/README.md` for CI integration (scripts/README.md)

---

## Phase N: Polish & Cross-Cutting Concerns

- [ ] T024 [P] Add integration test job that runs `docker-compose` and executes API contract tests (tests/integration/)
- [ ] T025 [P] Add cleanup script to tear down `docker-compose` and remove volumes (scripts/cleanup.sh)
- [ ] T026 [P] Add LICENSE/CONTRIBUTING note about publishing images to registries and credentials handling (docs/)
- [ ] T027 [P] Create release notes template and tag procedure for published images (docs/release.md)

---

## Dependencies & Execution Order

- Complete Phase 1 tasks (T001-T005) first.
- Phase 2 tasks (T006-T011) are foundational and must complete before Phase 3/4/5.
- User stories (T012-T023) can proceed after foundational tasks; US1 and US2 are P1 and should be prioritized.

## Parallel Opportunities

- Many `scripts/*`, Dockerfile creation and docs tasks are parallelizable (`[P]`) and can be assigned to different developers.
