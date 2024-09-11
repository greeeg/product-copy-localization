# This Docker image assumes all TS code
# has been compiled to JS before building the image
FROM node:20-alpine

USER node

WORKDIR /usr/src/app

ENV NODE_ENV=production
ENV APP_VERSION=0.8.0
ENV APP_DISTRIBUTION=self-hosted
ENV SERVE_STATIC_FILES=true

COPY --chown=node:node package.json yarn.lock ./
COPY --chown=node:node ./packages/api/package.json ./packages/api/package.json
COPY --chown=node:node ./packages/file-formats/package.json ./packages/file-formats/package.json
COPY --chown=node:node ./packages/email-renderer/package.json ./packages/email-renderer/package.json
COPY --chown=node:node ./packages/db/package.json ./packages/db/package.json
COPY --chown=node:node ./packages/db/schema.prisma ./packages/db/schema.prisma

RUN yarn install --production --frozen-lockfile --network-timeout 1000000
RUN yarn workspace db generate

COPY --chown=node:node ./packages/api/dist ./packages/api/dist
COPY --chown=node:node ./packages/app/dist ./packages/app/dist
COPY --chown=node:node ./packages/email-templates/dist ./packages/email-templates/dist
COPY --chown=node:node ./packages/email-renderer/dist ./packages/email-renderer/dist
COPY --chown=node:node ./packages/file-formats/dist ./packages/file-formats/dist
COPY --chown=node:node ./packages/db ./packages/db

CMD ["node", "packages/api/dist/api.js"]
