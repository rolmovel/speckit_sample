# Data Model: Web Navigation Interface

This feature is frontend-only. The entities below describe UI state and placeholder content contracts rather than persisted backend data.

## NavigationSection

Represents a primary destination in the application shell.

**Fields**:
- `id`: Stable section identifier. Allowed values: `dashboard`, `clients`, `animals`, `appointments`, `medical-records`, `reports`, `settings`.
- `label`: User-facing navigation label.
- `group`: Navigation group. Allowed values: `clinic-operations`, `administration`.
- `description`: Short operational explanation shown in the section content.
- `priority`: Display ordering within the group.
- `roleAffinity`: Intended role audience. Allowed values: `reception`, `vet`, `admin`, `shared`.
- `placeholderKind`: Type of prepared state to render when backend data is absent.

**Relationships**:
- One `NavigationSection` may expose many `QuickAction` entries.
- One `NavigationSection` may own one `PlaceholderState`.

**Validation Rules**:
- Every primary section required by the spec must have exactly one `NavigationSection`.
- `label` must be concise enough to fit in the navigation at supported widths.
- `priority` must be unique within each `group`.
- `dashboard` must be the default selected section.

## DashboardSummary

Represents a dashboard block previewing operational clinic work.

**Fields**:
- `id`: Stable summary identifier.
- `title`: User-facing title.
- `metricLabel`: Short descriptor for the summary value.
- `metricValue`: Representative frontend-only value.
- `supportingText`: Short context that explains the summary.
- `sectionTarget`: `NavigationSection.id` reached when the summary is selected.

**Relationships**:
- Each `DashboardSummary` targets one `NavigationSection`.

**Validation Rules**:
- Dashboard summaries must cover appointment, client/patient, and activity-oriented information.
- Summary text must not imply live backend data during this phase.

## QuickAction

Represents a shortcut from the dashboard or section header into an intended workflow.

**Fields**:
- `id`: Stable action identifier.
- `label`: User-facing action label.
- `intent`: Intended workflow such as `find-client`, `register-animal`, `review-schedule`, or `open-records`.
- `targetSectionId`: Destination `NavigationSection.id`.
- `enabled`: Whether the action can be selected in this frontend-only slice.

**Relationships**:
- Each `QuickAction` targets one `NavigationSection`.

**Validation Rules**:
- Quick actions must navigate or focus a prepared UI area without requiring backend connectivity.
- Disabled or future actions must be presented as planned functionality, not as technical failure.

## PlaceholderState

Represents the meaningful empty/future state rendered inside backend-dependent sections.

**Fields**:
- `id`: Stable placeholder identifier.
- `title`: User-facing title.
- `message`: Plain-language description of what will appear once backend data exists.
- `sampleItems`: Optional representative items used to shape the layout.
- `nextStepLabel`: Optional user-facing label for the future workflow.

**Relationships**:
- Each primary `NavigationSection` has one `PlaceholderState` except dashboard, which may use multiple `DashboardSummary` entries.

**Validation Rules**:
- Placeholder copy must avoid backend, API, database, or technical error language.
- Placeholder states must preserve layout with long sample names.

## ViewportState

Represents the layout mode used by the application shell.

**Fields**:
- `mode`: `wide` or `compact`.
- `navigationVisible`: Whether primary navigation is currently visible.
- `activeSectionId`: Current `NavigationSection.id`.

**State Transitions**:
- On initial load, `activeSectionId` becomes `dashboard`.
- Selecting any primary navigation item changes `activeSectionId` to that section.
- Switching between `wide` and `compact` preserves `activeSectionId`.
- In compact mode, opening or closing navigation changes `navigationVisible` without changing the active section.
