
# Guía de Estilos y Design Tokens (detallada)

Documento prescriptivo con tokens, paletas, tipografía, layout y componentes para servir como fuente de verdad en los diseños generados por agentes.

**Formato y entrega**
- Tokens fuente: `design-tokens.json` (JSON canonical), `tokens.css` (CSS custom properties) y `tokens.scss` opcional.
- Path sugerido: `/design/tokens/` en cada proyecto; incluir `README.md` con instrucciones de import.

**Convenciones de nombres**
- Colores: `color.{role}.{scale}` (ej: `color.primary.500`, `color.neutral.100`).
- Espaciado: `spacing.{n}` (ej: `spacing.4` = 16px si base=4px).
- Tipografía: `font.{role}` y `type.{size}` (ej: `font.body`, `type.h3`).

## Paleta de colores (base)
- Primary:
	- `--color-primary-50: #eef2ff`
	- `--color-primary-100: #e0e7ff`
	- `--color-primary-200: #c7d2fe`
	- `--color-primary-300: #a5b4fc`
	- `--color-primary-400: #7c93f8`
	- `--color-primary-500: #5b6df0`  /* principal */
	- `--color-primary-600: #4650c9`
	- `--color-primary-700: #3439a3`
	- `--color-primary-800: #272a7f`
	- `--color-primary-900: #151749`

- Secondary:
	- `--color-secondary-500: #06b6d4`

- Neutrals (texto y fondos):
	- `--color-neutral-900: #0b1220` /* texto principal */
	- `--color-neutral-800: #111827`
	- `--color-neutral-700: #374151`
	- `--color-neutral-600: #4b5563`
	- `--color-neutral-500: #6b7280`
	- `--color-neutral-400: #9ca3af`
	- `--color-neutral-300: #d1d5db`
	- `--color-neutral-200: #e5e7eb`
	- `--color-neutral-100: #f3f4f6`

- Estados:
	- `--color-success-500: #16a34a`
	- `--color-warning-500: #f59e0b`
	- `--color-error-500: #dc2626`

**Modo oscuro (sugerido)**
- Invertir roles: fondo principal `--color-bg: #0b1220`, texto `--color-text: #e6eef8`, neutrals ajustados a escala oscura.
- Mantener contrastes WCAG AA (ver sección de accesibilidad).

## Tipografía
- Base: `font-family: Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial`.
- Escala y tokens (base 16px = 1rem):
	- `type.xs` = 0.75rem (12px)
	- `type.sm` = 0.875rem (14px)
	- `type.base` = 1rem (16px)
	- `type.md` = 1.125rem (18px)
	- `type.lg` = 1.25rem (20px)
	- `type.h6` = 1.125rem (18px)
	- `type.h5` = 1.25rem (20px)
	- `type.h4` = 1.5rem (24px)
	- `type.h3` = 1.875rem (30px)
	- `type.h2` = 2.25rem (36px)
	- `type.h1` = 3rem (48px)

- Weights:
	- `font-weight-regular` = 400
	- `font-weight-medium` = 500
	- `font-weight-semibold` = 600
	- `font-weight-bold` = 700

- Line-heights (tokens):
	- `leading-tight` = 1.1
	- `leading-normal` = 1.4
	- `leading-relaxed` = 1.6

## Espaciado y grid
- Sistema base: 4px unit (spacing scale multiplos de 4px). Tokens `spacing.1` = 4px, `spacing.2` = 8px, `spacing.3` = 12px, `spacing.4` = 16px, `spacing.8` = 32px, etc.

- Breakpoints (mobile-first):
	- `bp-xs` = 360px
	- `bp-sm` = 600px
	- `bp-md` = 900px
	- `bp-lg` = 1200px
	- `bp-xl` = 1440px

- Container widths:
	- `container-sm` = 640px
	- `container-md` = 960px
	- `container-lg` = 1200px

## Bordes y elevación
- Border radii:
	- `radius-sm` = 4px
	- `radius-md` = 8px
	- `radius-full` = 9999px

- Elevation / shadows (compact set):
	- `elevation-1` = 0 1px 2px rgba(2,6,23,0.06)
	- `elevation-2` = 0 4px 8px rgba(2,6,23,0.08)
	- `elevation-3` = 0 12px 24px rgba(2,6,23,0.12)

## Iconografía y medios
- Icon sizes (px): 12, 16, 20, 24, 32. Default icon = 20px.
- Prefer SVG sprites or inline SVG for color control via `currentColor`.
- Images: provide 1x/2x assets; use `srcset` y `loading=lazy`.

## Motion y microinteracciones
- Duraciones:
	- `motion-fast` = 100ms
	- `motion-normal` = 200ms
	- `motion-slow` = 320ms

- Easing:
	- `ease-standard` = cubic-bezier(0.2, 0.8, 0.2, 1)
	- `ease-decelerate` = cubic-bezier(0.0, 0.0, 0.2, 1)

- Prefer animaciones en transform/opacity; respetar `prefers-reduced-motion`.

## Component tokens y variantes (ejemplos)
- Button (variants):
	- Primary: background `color.primary.500`, text `#ffffff`, padding `spacing.3 spacing.4`, border-radius `radius-md`.
	- Secondary: background `transparent`, border `1px solid color-primary-500`, text `color-primary-500`.
	- Disabled: background `color-neutral-300`, text `color-neutral-500`, pointer-events none.

- Form fields:
	- Height: `spacing.8` (32px) small, `spacing.10` (40px) normal.
	- Border: `1px solid color-neutral-300`, focus ring `2px solid color.primary.400` (high contrast)

- Cards:
	- Padding: `spacing.4` (16px), radius `radius-md`, elevation `elevation-1`.

## Accesibilidad (requisitos)
- Contraste: texto normal >= 4.5:1; grande (>=18pt/24px) >=3:1.
- Focus visible: outline or box-shadow with `--color-primary-500` and minimum 3px width.
- Keyboard navigation: tabbable controls, skip links for apps con navegación compleja.
- Forms: labels asociadas y mensajes de error accesibles (`aria-invalid`, `aria-describedby`).

## Tokens como código (ejemplo CSS vars)
```
:root {
	--color-primary-500: #5b6df0;
	--color-neutral-900: #0b1220;
	--font-base: 'Inter', system-ui, -apple-system;
	--type-base: 1rem;
	--spacing-4: 16px;
}
``` 

## Export y uso por agentes
- Proveer siempre `design-tokens.json` y `tokens.css` en el repo.
- Para generación automática, mapear `color.primary.500` al token correspondiente; no usar colores hardcoded.
- Incluir `tokens-dark.json` si se soporta modo oscuro.

## Documentación y herramientas
- Mantener Storybook con ejemplos de tokens aplicados y un `Token Viewer` mostrando valores.
- Generar `tokens.scss` o `tokens.css` desde `design-tokens.json` en CI para mantener una sola fuente de verdad.

## Checklist de entrega mínima por componente (para agentes)
- `component.tsx` o `component.vue`
- `component.test.tsx` (unit test)
- `component.stories.tsx` (story)
- `README.md` corto con tokens usados y states
- Fixtures en `__fixtures__` o `mocks`

---
_Fuente de verdad para estilos: [design-tokens.json] y [tokens.css] exportados desde este documento. Usa estos tokens para mantener consistencia visual y accesibilidad._

