# speckit_sample Constitution

<!--
Sync Impact Report
- Version change: unspecified -> 1.0.0
- Modified principles: Added API-First & Contract Discipline; Hexagonal Architecture; Test-First (NON-NEGOTIABLE); Observability & SLOs; Security & Simplicity
- Added sections: Additional Constraints & References (links to `arq_docs`)
- Removed sections: none
- Templates checked: ✅ .specify/templates/plan-template.md
					✅ .specify/templates/spec-template.md
					✅ .specify/templates/tasks-template.md
- Follow-up TODOs: RATIFICATION_DATE must be set (TODO(RATIFICATION_DATE))
-->

## Core Principles

### I. API-First & Contract Discipline (MUST)
All services and public interfaces MUST be designed API-First. Contracts (OpenAPI/AsyncAPI) are the source of truth and MUST be versioned. Any breaking change to a contract MUST include a migration plan, consumer notification, and a semantically versioned release.

### II. Hexagonal Architecture (MUST)
All services MUST follow Hexagonal (Ports & Adapters) architecture: domain and application layers MUST be framework-agnostic. Infrastructure concerns (persistence, messaging, HTTP) MUST be implemented as adapters that depend on ports defined by the core.

### III. Test-First (NON-NEGOTIABLE)
Tests for domain logic and contract validations MUST be written before implementation. CI gates MUST enforce that tests fail before feature implementation proceeds (Red → Green → Refactor cycle).

### IV. Observability & SLOs (MUST)
Systems MUST emit structured logs, metrics and traces. Teams MUST define SLIs/SLOs for critical services and configure alerts tied to SLO error budgets.

### V. Security & Simplicity (MUST)
Security controls (authentication, authorization, secrets management, encryption) MUST be applied by default. Design choices MUST favor simplicity and least privilege; complexity requires explicit justification in the plan.

## Additional Constraints & References
All implementations and generated code MUST adhere to the architecture and style guidelines defined in the `arq_docs` folder:

- Backend guidelines: [arq_docs/backend-architecture.md](arq_docs/backend-architecture.md)
- Frontend guidelines: [arq_docs/frontend-architecture.md](arq_docs/frontend-architecture.md)
- Design tokens and styles: [arq_docs/design-styles.md](arq_docs/design-styles.md)

These documents are normative for implementations; agents generating or modifying code MUST consult them and ensure outputs conform to the stated conventions (architecture patterns, testing, tokens, and CI requirements).

## Development Workflow & Quality Gates
- PRs MUST include: link to feature spec, OpenAPI contract (if applicable), tests, and a short README describing how the change aligns with the Constitution.
- CI gates (mandatory): lint, type-check, unit tests, contract tests, integration tests (as required by the feature). PRs failing any gate MUST be rejected.
- Plans (plan.md) MUST include a "Constitution Check" section documenting any deviations and justification.

## Governance
This Constitution is the authoritative source for architecture and development constraints in this repository. Amendments require a documented proposal, automated migration steps (if needed), and approval by project maintainers.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE) | **Last Amended**: 2026-06-08

