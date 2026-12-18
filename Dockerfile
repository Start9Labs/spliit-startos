ARG IMAGE
ARG NODE_OVERLAY_VERSION=26.15.1

FROM node:${NODE_OVERLAY_VERSION}-alpine3.24@sha256:dd6f241b9c59c6b93629e3b597f4581a834bce342b9834a68cd6cb264abe113f AS node-runtime

FROM ${IMAGE}
# Upstream's Node predates CVE-2026-143945 and the December 2026 security release.
COPY --from=node-runtime /usr/local/bin/node /usr/local/bin/node
ARG NODE_OVERLAY_VERSION
ENV NODE_VERSION=${NODE_OVERLAY_VERSION}
RUN test "$(node --version)" = "v${NODE_VERSION}"
