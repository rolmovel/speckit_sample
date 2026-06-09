#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR=$(cd "$(dirname "$0")/.." && pwd)
echo "Root: $ROOT_DIR"

command -v docker >/dev/null 2>&1 || { echo "Docker not installed" >&2; exit 2; }

mkdir -p "$ROOT_DIR/backend" "$ROOT_DIR/frontend"

create_if_missing() {
  local path="$1" content="$2"
  if [ ! -f "$path" ]; then
    echo "Creating $path"
    mkdir -p "$(dirname "$path")"
    cat > "$path" <<'EOF'
$content
EOF
  else
    echo "$path already exists, skipping"
  fi
}

# Backend Dockerfile (multi-stage)
create_if_missing "$ROOT_DIR/backend/Dockerfile" "FROM maven:3.9.9-eclipse-temurin-17 AS build\nWORKDIR /app\nCOPY pom.xml .\nCOPY src ./src\nRUN mvn -B -DskipTests package\n\nFROM eclipse-temurin:17-jre\nWORKDIR /app\nRUN apt-get update && apt-get install -y --no-install-recommends curl && rm -rf /var/lib/apt/lists/*\nCOPY --from=build /app/target/*.jar /app/app.jar\nENTRYPOINT [\"java\",\"-jar\",\"/app/app.jar\"]\nEXPOSE 8080\nHEALTHCHECK --interval=30s --timeout=5s CMD curl -f http://localhost:8080/actuator/health || curl -f http://localhost:8080/health || exit 1"

# Frontend Dockerfile (build + nginx)
create_if_missing "$ROOT_DIR/frontend/Dockerfile" "FROM node:18 AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN if [ -f package-lock.json ]; then npm ci --no-audit --no-fund; else npm install --no-audit --no-fund; fi\nCOPY . .\nRUN npm run build\n\nFROM nginx:stable-alpine\nRUN sed -i 's/listen       80;/listen       8888;/' /etc/nginx/conf.d/default.conf\nCOPY --from=build /app/dist /usr/share/nginx/html\nEXPOSE 8888\nHEALTHCHECK --interval=30s --timeout=5s CMD wget -q --spider http://localhost:8888 || exit 1"

echo "Building local images..."
docker build -t speckit_sample_backend:local "$ROOT_DIR/backend" || echo "Backend build failed (check logs)"
docker build -t speckit_sample_frontend:local "$ROOT_DIR/frontend" || echo "Frontend build failed (check logs)"

echo "Done. Images: speckit_sample_backend:local, speckit_sample_frontend:local"

echo "You can run: docker-compose up --build"
