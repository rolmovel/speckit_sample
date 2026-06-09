# Contract: Docker Compose stack

## Services

### `db`

- Image: Postgres
- Required environment:
  - `POSTGRES_USER`
  - `POSTGRES_PASSWORD`
  - `POSTGRES_DB`
- Volume: persistent database data volume

### `backend`

- Build context: `backend/`
- Default container port: `8080`
- Required environment:
  - `SPRING_DATASOURCE_URL`
  - `SPRING_DATASOURCE_USERNAME`
  - `SPRING_DATASOURCE_PASSWORD`
- Health endpoint:
  - Preferred: `GET /actuator/health`
  - Fallback: `GET /health`
- Depends on: `db`

### `frontend`

- Build context: `frontend/`
- Default container port: `3000`
- Required environment:
  - API base URL variable for browser/API integration
- Health endpoint:
  - `GET /`
- Depends on: backend availability for full app workflows; static readiness can be checked independently.

## Script Exit Codes

- `0`: success
- `1`: unknown argument or generic runtime failure
- `2`: required dependency missing
- `3`: backend readiness timeout
- `4`: frontend readiness timeout
