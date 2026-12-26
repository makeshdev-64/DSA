# Self-hosted Judge0 CE

DSA Mastery 90 never runs student code in Next.js, in Vercel Functions, or in the browser. The only code path is `POST /api/execute`, which sends the code to an isolated Judge0 CE instance. This folder contains a Docker Compose setup for running that instance yourself.

## When to use this

| Option | Who runs it | Cost | Network isolation | Notes |
| --- | --- | --- | --- | --- |
| Judge0 Cloud on RapidAPI | Third party | Paid tiers / limited trial | Managed by the provider; request no network flag | Fastest to start. Requires a RapidAPI key and `JUDGE0_API_HOST`. |
| Self-hosted Judge0 CE (this folder) | You, on any Linux VM with Docker | Server cost only (free software) | You control `judge0.conf` | Required if you want tight limits and no per-run fees. The judge host must be reachable from Vercel over HTTPS. |

The app works without either option. Lessons, patterns, visualizers, quizzes and browser-local progress still work. The code lab shows a clear "Python execution is not configured" message and `GET /api/execute` returns `{ "configured": false }`.

## Files

- `docker-compose.yml` - Judge0 server, worker, Postgres 16.2, Redis 7.2.4. The API binds to `127.0.0.1:2358`.
- `judge0.conf.example` - copy to `judge0.conf` and replace every `change-me` value. `judge0.conf` is git-ignored because it holds secrets.

## Local setup

Requirements: Docker Engine with the Compose plugin, 2 GB+ RAM, Linux x86_64 (Judge0 uses `isolate` and needs privileged containers).

```bash
cd infra/judge0
cp judge0.conf.example judge0.conf
# Edit judge0.conf: set strong POSTGRES_PASSWORD, REDIS_PASSWORD and AUTHN_TOKEN.
docker compose up -d
docker compose logs -f server
```

Wait for the server to report that it is listening, then check it:

```bash
curl -s http://127.0.0.1:2358/about
curl -s http://127.0.0.1:2358/languages | head -c 400
```

Test authentication and a real run (use the `AUTHN_TOKEN` from `judge0.conf`):

```bash
curl -s -X POST 'http://127.0.0.1:2358/submissions?base64_encoded=false&wait=true' \
  -H 'Content-Type: application/json' \
  -H 'X-Auth-Token: change-me-long-random-token' \
  -d '{"source_code":"print(6 * 7)","language_id":71,"stdin":"","cpu_time_limit":2,"wall_time_limit":5,"memory_limit":128000}'
```

A healthy response has `"status": {"id": 3, "description": "Accepted"}` and `"stdout": "42\n"`.

Then start the website with:

```bash
JUDGE0_API_URL=http://localhost:2358
JUDGE0_API_KEY=change-me-long-random-token
JUDGE0_API_HOST=
```

## Exposing it to Vercel

Vercel Functions run in the cloud, so `http://localhost:2358` is not reachable from a deployment. Put the judge on a host with a public HTTPS endpoint, for example:

```text
Internet (HTTPS) -> Caddy/Nginx -> 127.0.0.1:2358 (Judge0 server)
```

- Terminate TLS at the reverse proxy and forward the `X-Auth-Token` header.
- Keep port 2358 bound to loopback (as this compose file does). Open only 443 on the host firewall.
- Restrict access at the proxy to the Vercel deployment if your proxy supports IP allowlists, and always keep `AUTHN_TOKEN` set.
- Do **not** host Judge0 on Vercel. It needs privileged containers and long-running worker processes.
- A small VM (2 vCPU / 4 GB RAM) is enough for personal use. Watch `docker stats` for memory pressure when tests run concurrently.

Use the website's own health check to confirm the connection:

```bash
curl -s https://<your-deployment>/api/execute
# {"configured":true}
```

## Security checklist for the judge host

- [ ] `AUTHN_TOKEN` is a long random value, stored only in `judge0.conf` and in Vercel environment variables (never in git, never `NEXT_PUBLIC_*`).
- [ ] `ALLOW_ENABLE_NETWORK=false` and `ENABLE_NETWORK=false` are set, so student code cannot reach the internet, Vercel, or your internal services.
- [ ] `ENABLE_ADDITIONAL_FILES=false` and `ALLOW_ENABLE_ADDITIONAL_FILES=false` are set.
- [ ] `CPU_TIME_LIMIT`, `WALL_TIME_LIMIT`, `MEMORY_LIMIT`, `MAX_PROCESSES_AND_OR_THREADS` are set to small values. The app also sends per-submission limits.
- [ ] `JUDGE0_TELEMETRY_ENABLE=false` if you want no outbound telemetry from Judge0 itself.
- [ ] The DB and Redis ports are not published to the host (this compose file only publishes Judge0's API on loopback).
- [ ] The host is patched, backups of `postgres-data` are not strictly needed (submissions are not stored), and the container logs are capped.
- [ ] Confirm a network-attempt program fails. For example, a Python submission that calls `urllib.request.urlopen("https://example.com")` should return a runtime/network error, not a web page.

## Operations

- Upgrade Judge0 by changing the image tag in `docker-compose.yml` (`judge0/judge0:1.13.1` is pinned here), then `docker compose pull && docker compose up -d`.
- Monitor with `docker compose ps`, `docker compose logs -f server`, and `docker stats`.
- To stop: `docker compose down`. Add `-v` only if you also want to delete Postgres/Redis data (Judge0 keeps queue metadata there; submissions themselves are not stored by the app).
- Change `JUDGE0_PYTHON_LANGUAGE_ID` on the website only after checking `GET /languages` on this instance. Judge0 CE 1.13.1 commonly uses `71` for Python 3.8.1.

## Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Website shows "not configured" (HTTP 503) | `JUDGE0_API_URL` missing or empty in the deployment | Set it in Vercel and redeploy. |
| HTTP 502 with "rejected the server credentials" | Wrong `JUDGE0_API_KEY`, or `JUDGE0_API_HOST` set when using self-hosted Judge0 | For self-hosted: key = `AUTHN_TOKEN`, host empty. For RapidAPI: key = RapidAPI key, host = RapidAPI host. |
| HTTP 502 "Could not reach" | Judge host down, firewall, or TLS problem | `curl` the health endpoint from outside, check proxy logs. |
| HTTP 504 timeout | Judge0 queue is backed up or very slow | Check `docker compose logs -f worker`, lower test size, raise worker `COUNT`. |
| Every submission is "Internal Error" | Worker cannot start `isolate` (missing privileges) | Run on Linux with `privileged: true`; do not use Docker Desktop on macOS/Windows for the judge host. |
| Result says "Wrong Answer" although code is correct | Judge0 `expected_output` is not sent by this app; the app compares stdout in the browser | This is expected. The app only checks `status.id === 3` (Accepted) and compares outputs itself. |
