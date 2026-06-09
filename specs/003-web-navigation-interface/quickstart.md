# Quickstart: Web Navigation Interface

## Goal

Implement and verify the frontend-only VetClinic navigation shell. Backend integration is intentionally deferred.

## Prerequisites

- Node.js compatible with the existing frontend toolchain.
- npm.
- Docker is optional for this feature unless validating the composed app.

## Local Frontend Workflow

1. Install frontend dependencies:

   ```bash
   cd frontend
   npm install
   ```

2. Run the frontend in development mode:

   ```bash
   npm run dev
   ```

3. Open the local Vite URL shown in the terminal.

4. Verify the navigation shell:

   - Dashboard is selected by default.
   - Clients, Animals, Appointments, Medical Records, Reports, and Settings are visible.
   - Selecting each navigation item updates the active state and content area.
   - Dashboard quick actions lead to the related section.
   - Placeholder states render without backend connectivity.

## Docker Compose Validation

The composed application currently serves the frontend at:

```text
http://localhost:8888/
```

Run:

```bash
./scripts/smoke-test.sh --timeout 120
```

Expected result:

- Backend health check passes on `http://localhost:8889/actuator/health`.
- Frontend responds on `http://localhost:8888/`.

## Quality Checks

Before completing implementation tasks, run the checks available in the frontend project:

```bash
cd frontend
npm run build
```

When tests/lint scripts are introduced for this feature, run them before build and keep them documented here.

## Manual Acceptance Checks

- Every primary section is reachable in one action from the application shell.
- A first-time reviewer can identify where to manage clients, animals, appointments, and medical records within 30 seconds.
- No backend/API/database terminology appears in empty states.
- Navigation text and section content do not overlap on desktop or tablet-sized viewports.
- Active and focused navigation states are visible.

## Implementation Validation Results

Validated on 2026-06-08:

- `cd frontend && npm run build`: passed. Vite production build completed successfully.
- `./scripts/smoke-test.sh --timeout 120`: passed. Backend health responded at `http://localhost:8889/actuator/health` and frontend responded at `http://localhost:8888/`.
- UI copy review: passed. No visible navigation or placeholder copy exposes backend/API/database terminology.
- Requirements coverage: FR-001 through FR-012 are covered by the implemented navigation shell, dashboard workflow, grouped role-aware areas, responsive compact navigation, and placeholder states.

Manual reviewer checklist:

- Dashboard is the default selected section.
- Clients, Animals, Appointments, Medical Records, Reports, and Settings are reachable from primary navigation.
- Dashboard quick actions navigate to their target work areas.
- Reports and Settings are separated under Administration.
- Compact navigation opens, closes, and preserves the selected section.
