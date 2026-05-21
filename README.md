# maestro-smoke-test

Tiny project used as the deploy target for testing the Orchestrer
Maestro release pipeline end-to-end.

## What's in here

- `server.js` — a 30-line plain Node HTTP server. Renders an HTML
  page at `/` showing the running version, and replies `200 {ok:true}`
  on `/health` (Maestro pings this after a deploy).
- `Dockerfile` — base `node:22-alpine`, copies the two files, runs
  `node server.js` on port 3000.
- `docker-compose.yml` — reference for local runs. The Maestro
  generates its own compose YAML at deploy time from the workspace's
  `deploy_target_config`; this file is **not** what the Maestro uses.
- `.github/workflows/build-image.yml` — pushes
  `ghcr.io/<you>/maestro-smoke-test:latest` and `:sha-<short>` to GHCR
  on every push to `main`. Uses the default `GITHUB_TOKEN`, no extra
  secret needed.

## How the smoke test works

1. You push this repo to your GitHub.
2. GHA builds the image to GHCR on the first push to `main`.
3. You configure an Orchestrer workspace pointing at this repo +
   credentials (GitHub PAT + Anthropic key) + deploy target
   (docker_compose, image `ghcr.io/<you>/maestro-smoke-test:latest`,
   port 3000).
4. From a conversation in that workspace, you ask the agent to make
   a small change (e.g. bump the heading text).
5. You click **Push to Maestro**.
6. The Maestro:
   - dequeues the submission
   - runs the configured auto-checks
   - calls the LLM for a review
   - merges your conv branch into `main`
   - pushes — which fires the GHA build above
   - pulls the new image, swaps the container via `docker compose`
   - pings `/health` for 120 s, rolls back if 5xx rate > 20%

If everything is green, the homepage shows the new heading.

## Local sanity run

```sh
docker build -t maestro-smoke-test:dev .
docker run --rm -p 3000:3000 -e APP_VERSION=dev maestro-smoke-test:dev
# → http://localhost:3000  /  http://localhost:3000/health
```
