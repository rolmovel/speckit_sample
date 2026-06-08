# Especificación: Gestión Clínica Veterinaria

**Feature Branch**: `001-vetclinic`  | **Created**: 2026-06-08

## Resumen
Aplicación para gestionar animales, clientes, citas y los historiales clínicos. Debe ser modular, testeable y ceñirse a la Constitución del repositorio y a los documentos normativos en `arq_docs`.

## Constitución Check
GATE (obligatorio): Esta especificación cumple los mandatos de la Constitución y las guías en `arq_docs` (backend, frontend, estilos). Cualquier desviación debe documentarse en la sección "Risks/Deviations".

## User Scenarios & Testing (mandatory)

### User Story 1 — Registrar y gestionar clientes y animales (P1)
Como recepcionista, quiero crear/editar/borrar clientes y sus animales para mantener la base de datos actualizada.

Independent Test: CRUD sobre `clients` y `animals` vía API; validaciones y permisos.

Acceptance:
1. Crear cliente con nombre, contacto y dirección.
2. Asociar 0..N animales a cliente (especie, raza, fecha de nacimiento, microchip opcional).
3. Editar y eliminar registros con historial de cambios (audit trail).

### User Story 2 — Gestionar citas (P1)
Como recepcionista/veterinario, quiero programar, cancelar y reprogramar citas, y ver agenda por día/doctor.

Independent Test: Endpoints de citas y vistas de agenda; notificaciones de recordatorio (simuladas en tests).

Acceptance:
1. Crear cita con mascota, cliente, fecha/hora, tipo (consulta, vacunación) y profesional asignado.
2. Evitar solapamientos por profesional/consultorio.
3. Enviar recordatorio (email/SMS) — mock en CI.

### User Story 3 — Historial clínico y registros médicos (P1)
Como veterinario, quiero añadir entradas en el historial (diagnóstico, tratamientos, recetas, archivos) y consultarlas.

Independent Test: Tests unitarios del dominio del historial; tests de integración con almacenamiento de archivos (Testcontainers o mocks).

Acceptance:
1. Crear entrada con fecha, anotaciones, autor, prescripciones y adjuntos.
2. Consultar historial por animal, con paginación y filtros.

### User Story 4 — Búsquedas y reportes (P2)
Buscar por cliente, animal (microchip), citas pendientes, historial reciente.

### User Story 5 — Seguridad y roles (P1)
Roles: `admin`, `reception`, `vet`. Autorización por scope; autenticación inicial mediante JWT local (conformidad con Constitución). Documentar migración a OAuth2/OIDC para SSO en iteraciones posteriores.

## Requisitos (Functional)
- FR-001: CRUD `clients` (name, contact, notes)
- FR-002: CRUD `animals` (owner_id, name, species, breed, birth_date, microchip)
- FR-003: CRUD `appointments` with constraints de solapamiento
- FR-004: CRUD `medical_records` con adjuntos
- FR-005: Search API para clientes/animales/citas
- FR-006: Roles y permisos por endpoint
- FR-007: Export de datos (CSV/PDF) para reports

## Requisitos (Non-Functional)
- NFR-001: Seguir Hexagonal Architecture y guías en `arq_docs/backend-architecture.md`.
- NFR-002: Observabilidad mínima: logs estructurados, métricas y trazas (OpenTelemetry).
- NFR-003: Tests: Unit + Integration + Contract (OpenAPI) en CI.
- NFR-004: Seguridad: secrets en vault, TLS; autenticación inicial mediante JWT local (ver AS-002). Planear soporte OAuth2/OIDC para SSO en iteraciones posteriores.
- NFR-005: SLA targets: 99.5% availability for API; p95 latency < 300ms (objetivo inicial).

## Entidades clave
- Client: id, name, contact (email, phone), address, notes, created_at
- Animal: id, owner_id, name, species, breed, birth_date, microchip, notes
- Appointment: id, animal_id, client_id, vet_id, start_time, end_time, type, status
- MedicalRecord: id, animal_id, date, author_id, notes, prescriptions, attachments
- User: id, username, roles, contact

## Data Model (high-level)
- Relacional (PostgreSQL) por servicio; cada bounded context dueño de su esquema. Migraciones con Flyway/Liquibase.

## Success Criteria
- SC-001: P1 flows (crear cliente+animal, crear cita, añadir entrada historial) cubiertos por tests automatizados y pasan en CI.
- SC-002: API contract (OpenAPI) generado y versionado; consumidores pueden mockear con los ejemplos.
- SC-003: PRs rechazados si no pasan gates (lint, type-check, unit tests, contract tests).

## Constraints & Assumptions
- AS-001: Integraciones con proveedor de SMS/Email serán mockeadas en primera iteración.
- AS-002: Autenticación: JWT local emitido y validado por el servicio (inicio rápido). Documentar migración a OAuth2/OIDC en el plan si se requiere SSO.
- AS-003: Inicio con deployment en Kubernetes (opcional), artefactos contenedorizados.

## Decision: Authentication Approach
- Chosen: JWT local (Option A). Rationale: arranque rápido para MVP sin depender de un proveedor externo. La migración a OAuth2/OIDC debe detallarse en el `plan.md` si se requiere SSO o integración corporativa.

## Risks / Deviations
- RD-001: Si el proveedor de notificaciones no está disponible, funciones de recordatorio se ejecutan en modo degradado (logs + dashboard manual).

## Minimal API surface (examples)
- `POST /api/clients` — Crear cliente
- `GET /api/clients/{id}` — Obtener cliente
- `POST /api/clients/{id}/animals` — Crear animal
- `POST /api/appointments` — Crear cita
- `GET /api/animals/{id}/medical-records` — Listar historial

## Tests strategy
- Unit tests: domain and application layers (no infra). Coverage target for domain: 80%.
- Integration tests: adapters with Testcontainers (Postgres, Kafka if used).
- Contract tests: OpenAPI-based consumer/producer tests.

## Next steps (implementation plan pointers)
1. Crear `plan.md` con estructura del repositorio y decisiones de stack (Spring Boot para backend según Constitución).
2. Generar OpenAPI mínimo para los endpoints indicados.
3. Scaffold de servicio ejemplo con arquitectura hexagonal y `pom.xml` (Spring Boot 3.x).

---
_Especificación generada: `specs/vetclinic/spec.md`. ¿Quieres que cree ahora `plan.md`, `tasks.md` y un scaffold mínimo (servicio Spring + cliente React) según la Constitución?_ 
