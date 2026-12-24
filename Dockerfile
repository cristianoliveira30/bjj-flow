# Build: static Astro site
FROM node:24-alpine AS build
WORKDIR /app
RUN npm i -g pnpm@12.30.1
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm test && pnpm check && pnpm build

# Serve: plain nginx, only the static files
FROM nginx:1.29-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK CMD wget -qO- http://127.0.0.1/en/ >/dev/null || exit 1
