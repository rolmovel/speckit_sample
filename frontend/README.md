# VetClinic Frontend

Quickstart:

```bash
cd frontend
npm install
npm run dev
```

The current frontend implements the VetClinic navigation shell for the web interface. It is intentionally frontend-only: all sections render prepared workspace states without requiring backend data.

Primary areas:

- Dashboard
- Clients
- Animals
- Appointments
- Medical Records
- Reports
- Settings

Implementation notes:

- Shared navigation data lives in `src/features/clinic-navigation`.
- Reusable shell/navigation components live in `src/components/navigation`.
- Dashboard workflow components live in `src/features/dashboard`.
- Design tokens and layout styles live in `src/styles`.

Build validation:

```bash
npm run build
```
