FROM node:26.13.1-alpine@sha256:6bd9ab43c0ec0190ca7b2d193906cb8b7edf6e7f4afa43ddeccd6452710bffb5 AS deps

WORKDIR /usr/src/tarpisto

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

FROM node:26.13.1-alpine@sha256:6bd9ab43c0ec0190ca7b2d193906cb8b7edf6e7f4afa43ddeccd6452710bffb5 AS base

ENV PORT 9000
ENV ENV production
ENV NODE_ENV production
ENV APP_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

WORKDIR /usr/src/tarpisto

# Bash for starting server, curl for container health checking
RUN apk add --no-cache bash curl

COPY --from=deps /usr/src/tarpisto/node_modules ./node_modules
COPY . .

# Security test image
FROM base AS security

CMD ["bash", "./scripts/start-security-test-server.sh"]

# Prod image
FROM base AS prod

RUN rm ./scripts/start-security-test-server.sh

CMD ["bash", "./scripts/start-prod-server.sh"]