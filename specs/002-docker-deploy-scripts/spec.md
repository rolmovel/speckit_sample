# Feature Specification: Docker deploy scripts

**Feature Branch**: `002-docker-deploy-scripts`

**Created**: 2026-06-08

**Status**: Draft

**Input**: User description: "mi aplicacion se podra deplegar sobre docker. Crea los scripts para generar los proyectos y desplegarlos usando docker compose, incluyendo front y back"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Generate projects and images (Priority: P1)

Como desarrollador, quiero ejecutar un script que genere los proyectos frontend y backend (esqueleto del proyecto), construya las imágenes Docker y deje artefactos listos para desplegar, para facilitar el inicio rápido de nuevos entornos.

**Why this priority**: Facilita onboarding y reproducibilidad del entorno de desarrollo.

**Independent Test**: Ejecutar el script `scripts/generate-projects.sh` en un entorno con Docker y comprobar que:

- Se crean los directorios `frontend/` y `backend/` con los archivos mínimos (README, Dockerfile, package/pom).
- Se construyen imágenes `speckit_sample_frontend:local` y `speckit_sample_backend:local` localmente (`docker images` las lista).

**Acceptance Scenarios**:

1. **Given** un nodo con Docker y herramientas base instaladas, **When** se ejecuta `scripts/generate-projects.sh`, **Then** los proyectos y Dockerfiles se generan y la construcción de las imágenes termina sin errores.

---

### User Story 2 - Local deployment via Docker Compose (Priority: P1)

Como operador/desarrollador, quiero ejecutar `docker-compose up --build` para levantar frontend y backend con redes y volúmenes configurados, y que ambos expongan endpoints saludables.

**Why this priority**: Permite validar la integración rápida y ejecutar tests de integración localmente.

**Independent Test**: Ejecutar `docker-compose up --build -d` y comprobar:

- `http://localhost:3000` responde (frontend) con HTML inicial.
- `http://localhost:8080/actuator/health` o `/health` responde `UP` (backend).
- `docker-compose ps` muestra ambos servicios `Up`.

**Acceptance Scenarios**:

1. **Given** las imágenes locales, **When** se ejecuta `docker-compose up --build`, **Then** ambos servicios están accesibles y listos.

---

### User Story 3 - CI-friendly build and push (Priority: P2)

Como responsable de CI/CD, quiero un script `scripts/ci-build-and-push.sh` parametrizable que construya imágenes y las publique en un registro (opcional), para poder usarlo en pipelines.

**Why this priority**: Automatiza despliegues y pruebas en CI.

**Independent Test**: Ejecutar el script con variables `REGISTRY` y `TAG` simuladas en un entorno de CI y comprobar que se intenta hacer `docker push` hacia `REGISTRY/speckit_sample_<service>:<TAG>`.

**Acceptance Scenarios**:

1. **Given** credenciales del registro en variables de entorno, **When** se ejecuta el script, **Then** las imágenes se etiquetan correctamente y se intenta el push.

---

### Edge Cases

- Falta de Docker instalado: el script debe fallar con mensaje claro y código de salida != 0.
- Puerto en uso: el `docker-compose` debe documentar cómo cambiar puertos por variables de entorno.
- Falta de credenciales del registro: `ci-build-and-push.sh` debe poder ejecutar en modo "dry-run" sin push.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Debe existir un script `scripts/generate-projects.sh` que cree estructuras mínimas para `frontend/` y `backend/` incluyendo `Dockerfile` y archivos base.
- **FR-002**: Debe existir `docker-compose.yml` en repo raíz que levante `frontend` y `backend`, soporte `--build` y permita override por `.env`.
- **FR-003**: Debe existir un script `scripts/ci-build-and-push.sh` que construya y (opcionalmente) publique imágenes en un registry, controlado por variables `REGISTRY`, `TAG`, `DRY_RUN`.
- **FR-004**: Los Dockerfiles deben exponer puertos configurables y healthchecks simples (HTTP) para uso con `docker-compose` y pruebas.
- **FR-005**: Los scripts deben validar dependencias (Docker, docker-compose) y fallar con mensajes apropiados si faltan.
- **FR-006**: `docker-compose.yml` debe definir redes y volúmenes necesarios y permitir variables de entorno para puertos y nombres de imágenes.
- **FR-007**: Documentación: `README.md` en `scripts/` describiendo cómo usar los scripts y variables disponibles.

### Key Entities

- **Frontend artifact**: imagen Docker, puerto por defecto `3000`, health endpoint `/`.
- **Backend artifact**: imagen Docker, puerto por defecto `8080`, health endpoint `/actuator/health` o `/health`.
- **Compose stack**: `docker-compose.yml` que referencia las imágenes locales o del registry.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: `scripts/generate-projects.sh` genera proyectos y termina en < 2 minutos en máquina razonable.
- **SC-002**: `docker-compose up --build` inicia ambos servicios y los endpoints saludables responden dentro de 60 segundos en un equipo con Docker.
- **SC-003**: `scripts/ci-build-and-push.sh --dry-run` no falla y produce las órdenes que el CI debe ejecutar.
- **SC-004**: Documentación y ejemplos: al menos 3 ejemplos de uso en `scripts/README.md` (local, CI dry-run, CI push).

## Assumptions

- Docker y `docker-compose` (o Docker Compose v2) están instalados en la máquina donde se ejecutan los scripts.
 - Docker y `docker-compose` (o Docker Compose v2) están instalados en la máquina donde se ejecutan los scripts.
 - Las toolchains necesarias para los scaffolds elegidos están disponibles en el entorno (por ejemplo, compiladores/build tools apropiados para frontend y backend).
 - Decisión de stack: se reutilizarán los scaffolds existentes en este repositorio (Java backend y React frontend).
- Registro de contenedores es opcional; si no se proporciona, los scripts funcionan en modo local.
- No se añaden dependencias de producción reales a los scaffolds — los proyectos son esqueletos mínimos listos para extender.

## Clarifications

### Session 2026-06-08

- Q: ¿Qué stack usar para los scripts? → A: Opción A — Reusar Java backend + React frontend. Razon: el repositorio ya contiene scaffolds y esto minimiza trabajo duplicado.

