# EVtivity API routes: Access Logs

Generated from EVtivity CSMS v0.1.55-beta.1 (https://github.com/EVtivity/evtivity-csms, commit 2b32d85edfd2) by `scripts/generate-api-reference.py`. Do not edit by hand.
Index of all tags: `references/routes.md`.

Permission column: the RBAC permission an operator JWT or API key needs. `public` needs no
token. `driver` needs a driver portal token. Empty means the route needs a signed-in
operator and no single permission was found; check Swagger at `<api>/docs`.
A `write` permission includes `read` for the same resource.

| Method | Path | Permission | Summary |
|---|---|---|---|
| GET | `/v1/access-logs` | logs:read | List access log entries |
| POST | `/v1/access-logs` | logs:write | Create an operator access log entry |
| POST | `/v1/access-logs/me` |  | Record the sign-in or sign-out of the current user |
| GET | `/v1/worker-logs` | logs:read | List worker job logs |
| GET | `/v1/worker-logs/dashboard` | logs:read | Worker job and cron figures for the Dashboard |
