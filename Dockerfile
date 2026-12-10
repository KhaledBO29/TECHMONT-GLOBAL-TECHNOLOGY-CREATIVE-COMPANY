FROM node:24.15.0-bookworm-slim AS base
WORKDIR /app
ENV NODE_ENV=production

FROM base AS dependencies
COPY package.json package-lock.json ./
RUN npm ci --include=dev

FROM dependencies AS development
ENV NODE_ENV=development
COPY . .
RUN chown -R node:node /app
USER node
EXPOSE 4200
CMD ["npm", "start", "--", "--host", "0.0.0.0", "--poll", "2000"]

FROM dependencies AS build
COPY . .
RUN npm run build

FROM base AS production
COPY --from=build --chown=node:node /app/dist/techmont ./dist/techmont
USER node
ENV PORT=4200
EXPOSE 4200
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s CMD node -e "fetch('http://127.0.0.1:4200').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "dist/techmont/server/server.mjs"]
