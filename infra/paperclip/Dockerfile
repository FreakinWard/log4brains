# Paperclip with a headed browser for the log4brains agents.
#
# Adds, on top of the stock Paperclip image:
# - Xvfb, a virtual display, so Chromium runs headed (headless: false) on a server
# - Playwright with its pinned Chromium and the system libraries it needs
# - a current GitHub CLI (>= 2.103.2), whose `--attach` uploads screenshots into
#   PR descriptions and comments with a GitHub App token
#
# Build and deploy steps: see README.md next to this file.
ARG PAPERCLIP_IMAGE=ghcr.io/paperclipai/paperclip:2026.1005.0
FROM ${PAPERCLIP_IMAGE}

ARG PLAYWRIGHT_VERSION=1.64.1
ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright \
    NODE_PATH=/usr/local/lib/node_modules

USER root

# GitHub CLI from GitHub's own apt repository. Debian's package is too old for `--attach`.
RUN set -eux; \
    mkdir -p -m 755 /etc/apt/keyrings; \
    curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg -o /etc/apt/keyrings/githubcli-archive-keyring.gpg; \
    chmod go+r /etc/apt/keyrings/githubcli-archive-keyring.gpg; \
    echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" > /etc/apt/sources.list.d/github-cli.list; \
    apt-get update; \
    apt-get install -y --no-install-recommends gh xvfb xauth fonts-liberation fonts-noto-color-emoji; \
    rm -rf /var/lib/apt/lists/*

# Playwright and its Chromium (with system dependencies), readable by the node user.
RUN set -eux; \
    npm install -g "playwright@${PLAYWRIGHT_VERSION}"; \
    playwright install --with-deps chromium; \
    chmod -R a+rX "${PLAYWRIGHT_BROWSERS_PATH}"; \
    rm -rf /var/lib/apt/lists/* /root/.npm

COPY headed-shot.mjs /usr/local/bin/headed-shot
RUN chmod 755 /usr/local/bin/headed-shot \
    && gh --version \
    && xvfb-run -a headed-shot --out /tmp/headed-check 'probe=data:text/html,<h1>headed ok</h1>' \
    && rm -rf /tmp/headed-check

# The stock image's entrypoint and command stay unchanged (it starts as root and drops to the node user).
