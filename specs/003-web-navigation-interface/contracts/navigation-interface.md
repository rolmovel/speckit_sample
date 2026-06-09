# Contract: Web Navigation Interface

This contract defines the user-facing navigation behavior for the frontend-only VetClinic interface. It is not a backend API contract.

## Navigation Sections

The application shell MUST expose these primary sections:

| Section ID | Label | Group | Role Affinity | Default Content |
|------------|-------|-------|---------------|-----------------|
| `dashboard` | Dashboard | Clinic operations | shared | Today's schedule, clinic activity, quick actions |
| `clients` | Clients | Clinic operations | reception | Client search/list preparation and empty state |
| `animals` | Animals | Clinic operations | reception/vet | Patient registry preparation and empty state |
| `appointments` | Appointments | Clinic operations | reception/vet | Schedule/calendar preparation and empty state |
| `medical-records` | Medical Records | Clinic operations | vet | Clinical record preparation and empty state |
| `reports` | Reports | Administration | admin | Reporting preparation and empty state |
| `settings` | Settings | Administration | admin | Configuration preparation and empty state |

## Required Behaviors

- The default selected section MUST be `dashboard`.
- Selecting a section MUST update the active navigation state and the main content heading.
- All sections MUST remain reachable without backend connectivity.
- Clinic operations MUST be visually grouped separately from administration.
- The interface MUST preserve the active section when switching between wide and compact layouts.
- Placeholder states MUST describe future user workflow in plain clinic language.

## Dashboard Contract

The dashboard MUST provide at least these areas:

| Area | Purpose | Target Section |
|------|---------|----------------|
| Today's Schedule | Preview appointment-focused work | `appointments` |
| Client and Patient Activity | Preview client/animal work | `clients` or `animals` |
| Clinical Follow-up | Preview medical record work | `medical-records` |
| Quick Actions | Start common reception tasks | Relevant primary section |

## Accessibility Contract

- Navigation controls MUST be keyboard reachable.
- Active navigation state MUST be perceivable beyond color alone.
- Focus state MUST be visible for navigation controls and quick actions.
- Section headings MUST follow a logical heading order.
- Text MUST remain readable and non-overlapping in supported viewports.

## Out of Scope

- Authentication and role enforcement.
- Backend API calls or persistence.
- CRUD forms with real submission behavior.
- OpenAPI definitions for backend services.
