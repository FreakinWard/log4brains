# Paperclip image with a headed browser

The stock Paperclip image has no display and no browser, so the agents could only run headless checks. This image adds:

| Addition                       | Why                                                                                    |
| ------------------------------ | -------------------------------------------------------------------------------------- |
| Xvfb (`xvfb-run`)              | A virtual display, so Chromium runs **headed** (`headless: false`) on the server       |
| Playwright 1.64.1 + Chromium   | The browser, with its system libraries                                                 |
| GitHub CLI from cli.github.com | `--attach` (2.99+, App tokens since 2.103.2) uploads screenshots into PRs and comments |
| `headed-shot`                  | One command: headed screenshots of a list of URLs, plus a console-error report         |

Everything else, including the entrypoint, the `node` user and `/paperclip` data, is unchanged from the stock image.

## Deploy on TrueNAS

1. Copy this folder (`Dockerfile`, `headed-shot.mjs`) to the NAS, for example `/mnt/NAS_Volume/AppConfigs/paperclip-image/`.
2. In the `paperclip` custom app's compose, replace the `image:` line with a build:

   ```yaml
   services:
     paperclip:
       build:
         context: /mnt/NAS_Volume/AppConfigs/paperclip-image
         args:
           PAPERCLIP_IMAGE: ghcr.io/paperclipai/paperclip:2026.1005.0
       image: paperclip-headed:2026.1005.0
       pull_policy: build
       shm_size: "1gb" # Chromium needs more than Docker's 64 MB /dev/shm
       # everything else stays as it is
   ```

3. Redeploy the app. The build ends with a check that launches headed Chromium under Xvfb and prints `gh --version`. If either fails, the build fails, and the running container is left alone.
4. To upgrade Paperclip later, change `PAPERCLIP_IMAGE` and the `image:` tag together and redeploy.

## Verify

From any agent run, or `docker exec -u node paperclip sh`:

```sh
gh --version                       # 2.103.2 or newer
xvfb-run -a headed-shot --out /tmp/shots example=https://example.com && ls /tmp/shots
```
