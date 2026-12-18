ARG IMAGE
FROM ${IMAGE}
# Upstream's Node predates CVE-2026-143945 and the December 2026 security release.
COPY --from=node:26.15.1-alpine3.24@sha256:dd6f241b9c59c6b93629e3b597f4581a834bce342b9834a68cd6cb264abe113f /usr/local/bin/node /usr/local/bin/node
ENV NODE_VERSION=26.15.1
RUN test "$(node --version)" = "v${NODE_VERSION}"
