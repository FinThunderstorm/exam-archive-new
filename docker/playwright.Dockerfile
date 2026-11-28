ARG PLAYWRIGHT_VERSION
FROM mcr.microsoft.com/playwright:v${PLAYWRIGHT_VERSION}-noble

ARG PLAYWRIGHT_VERSION
RUN npm install --global playwright@${PLAYWRIGHT_VERSION}

USER pwuser
WORKDIR /home/pwuser

HEALTHCHECK --interval=2s --timeout=5s --retries=30 \
  CMD node -e "require('net').connect(3000).on('connect', () => process.exit(0)).on('error', () => process.exit(1))"

CMD ["playwright", "run-server", "--port", "3000", "--host", "0.0.0.0"]
