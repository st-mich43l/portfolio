FROM node:22.23.4-alpine AS dependencies
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

FROM dependencies AS development
COPY . .
EXPOSE 4321
CMD ["pnpm", "dev", "--host", "0.0.0.0"]

FROM dependencies AS build
COPY . .
ARG BUILD_COMMIT_SHA=unknown
ENV BUILD_COMMIT_SHA=$BUILD_COMMIT_SHA
RUN pnpm build

FROM nginx:1.27-alpine AS production-preview
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
