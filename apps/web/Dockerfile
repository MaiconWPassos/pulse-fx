FROM node:24-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json* ./
COPY packages/shared/package.json packages/shared/
COPY apps/web/package.json apps/web/

RUN npm install

COPY packages/shared packages/shared
COPY apps/web apps/web

RUN npm run build --workspace=packages/shared
RUN npm run test --workspace=apps/web
RUN npm run build --workspace=apps/web

FROM node:24-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=4321

RUN npm install -g serve

COPY --from=builder /app/apps/web/dist ./dist

EXPOSE 4321

CMD ["serve", "-s", "dist", "-l", "4321"]
