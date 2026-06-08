FROM node:18 AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --no-audit --no-fund || true
COPY . .
RUN npm run build || npm run build --silent || true

FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s CMD wget -q --spider http://localhost:3000 || exit 1
