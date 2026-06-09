FROM node:18 AS build
WORKDIR /app
COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci --no-audit --no-fund; else npm install --no-audit --no-fund; fi
COPY . .
RUN npm run build

FROM nginx:stable-alpine
RUN sed -i 's/listen       80;/listen       8888;/' /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8888
HEALTHCHECK --interval=30s --timeout=5s CMD wget -q --spider http://localhost:8888 || exit 1
