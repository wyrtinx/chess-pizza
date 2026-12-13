# syntax=docker/dockerfile:1

FROM oven/bun:1.4.4 AS build
WORKDIR /app
COPY package.json bun.lock ./
COPY backend/package.json backend/prisma.config.ts backend/
COPY backend/prisma backend/prisma
COPY frontend/package.json frontend/
RUN bun ci
COPY backend backend
COPY frontend frontend
RUN bun run --filter frontend build && bun run --filter backend build

FROM oven/bun:1.4.4-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY package.json bun.lock ./
COPY backend/package.json backend/prisma.config.ts backend/
COPY backend/prisma backend/prisma
RUN bun install --frozen-lockfile --production
COPY backend/assets backend/assets
COPY --from=build /app/backend/dist backend/dist
COPY --from=build /app/frontend/dist frontend/dist
ENV WEB_DIST_DIR=/app/frontend/dist
WORKDIR /app/backend
USER bun
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s \
  CMD bun -e "fetch('http://localhost:' + (process.env.PORT ?? 3000) + '/api/v1/health').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"
CMD ["sh", "-c", "bun run db:deploy && exec bun dist/main.js"]
