FROM docker.io/library/node:26.15.1-trixie-slim@sha256:a74d637856659a6f5bb7e8e815a0c9c0be1901711ae0d0279c1e8a53e8d0c27e
ENV LANG=C.UTF-8
RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates git less \
 && rm -rf /var/lib/apt/lists/*
COPY pnpm/package.json pnpm/package-lock.json /opt/pnpm/
RUN npm ci --prefix /opt/pnpm --ignore-scripts --omit=dev \
 && npm rebuild --prefix /opt/pnpm pnpm
ENV PATH="/opt/pnpm/node_modules/.bin:${PATH}"
USER node
