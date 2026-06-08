# Arquitectura Frontend — Versión Base y Prescriptiva

Referencia corta para agentes y equipos: arquitectura decidida y prescriptiva para proyectos web modernos.

1) Resumen de la arquitectura
- SPA/MPA basada en React + TypeScript (preferible) con enfoque Component-Driven (Atomic Design) y flujo de datos unidireccional.

2) Estructura de carpetas obligatoria (ejemplo)
- `src/components/` — componentes puros y presentacionales (atoms/molecules/organisms).
- `src/features/` — agrupación por dominio/funcionalidad (composición de components, hooks, tests, styles).
- `src/pages/` — rutas/páginas (si aplica).
- `src/services/` — clientes API, adaptadores y wrappers (RTK Query / fetch clients).
- `src/state/` — slices o stores globales (Redux Toolkit o Zustand) y liberación clara de dependencia.
- `src/styles/` — tokens, variables CSS y utilidades.
- `src/utils/` — helpers puros.

3) Principios obligatorios
- Tipado estricto con TypeScript: `noImplicitAny`, `strict` activados.
- Componentes pequeños, con responsabilidad única y tests asociados.
- Separar presentación, lógica y efectos: hooks para lógica, services para IO.
- Accesibilidad y rendimiento por defecto.

4) Gestión del estado
- Prefer local state + context para casos simples; Redux Toolkit (slices) o Zustand para estado complejo.
- Para fetching de datos: RTK Query o SWR/React Query con caché y políticas claras.

5) Estilos y tokens
- Sistema de tokens (colores, tipografías, espaciado) expuesto como CSS variables y JS/JSON para consumo.
- Recomendado: Tailwind CSS o CSS Modules + design tokens; Storybook para visualización.

6) Testing mínimo requerido
- Unit tests con Jest + Testing Library (componentes y hooks).
- E2E con Playwright o Cypress para flujos críticos.
- Visual regression en Storybook si la interfaz es crítica.

7) Accesibilidad y rendimiento
- WCAG AA como mínimo; auditorías automáticas (axe) en CI.
- Lazy-load de rutas, imágenes optimizadas, bundle splitting y uso de HTTP caching.

8) Observabilidad y calidad
- Error reporting (Sentry) y métricas de rendimiento (RUM) opcionales.
- Lint (ESLint), formateo (Prettier), type-check en CI. PRs rechazados si fallan checks.

9) Build y despliegue
- Herramienta recomendada: Vite (o Next.js si SSR requerido).
- Pipeline CI: install -> lint -> typecheck -> unit tests -> build -> e2e (opcional).
- Artefactos estáticos versionados; deploy a CDN/edge (Cloudflare, S3+CloudFront, Vercel).

10) Convenciones para agentes
- Generar componente con `component.tsx`, `component.test.tsx`, `component.stories.tsx` y fixtures.
- Generar tipos de DTOs desde OpenAPI y centralizar en `src/api/types`.
- Incluir ejemplos de mock en `src/mocks` para tests e E2E.

11) Stack y versiones recomendadas (orientativo)
- React 18+, TypeScript 5.x, Vite 4/5 (última estable), ESLint+Prettier, Storybook 7.x, Playwright/Cypress recientes.

---
Versión prescriptiva para referencia y generación automática de componentes y aplicaciones front-end.

---
_Documento para agentes que deben crear, refactorizar o documentar código frontend._
