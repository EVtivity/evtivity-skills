---
name: evtivity-api
description: "Call the EVtivity REST API: API keys, sign-in and driver tokens, permissions, pagination, error codes, OCPP command routes, curl examples and a route catalog per API tag. Use to script, automate or integrate, list sessions or stations via the API, or decode an error code. Not for dashboard clicks (evtivity-csms)."
license: MIT
compatibility: Examples use curl and jq against a running EVtivity API (default http://localhost:7102 with Docker Compose).
metadata:
  evtivity-version: "0.1.54"
  evtivity-release: "v0.1.54-beta.4"
  evtivity-commit: "bd64d5350ab3225257c5147da40e5b9e9f0c8d13"
---

# EVtivity REST API

Not for: doing a task in the dashboard (use evtivity-csms), testing OCPP behavior in depth or OCTT runs (use evtivity-conformance), a stack that does not answer (use evtivity-troubleshoot).

The API server serves the operator dashboard, the driver portal and integrations. Everything the dashboard does goes through it.

- Base URL: the API host. Docker Compose: `http://localhost:7102`. Helm and AWS: the API host name of the deployment.
- Operator routes: `/v1/...`. Driver portal routes: `/v1/portal/...`.
- Interactive reference on a running stack: Swagger UI at `<api>/docs`. Public reference: https://www.evtivity.com/api-reference.
- Route catalog of the CSMS release in `metadata.evtivity-release`: `references/routes.md` lists the API tags and one file per tag (`references/routes-<tag>.md`) with the permission of each route. The files are large: grep them instead of reading them whole, for example `grep -n '/v1/sessions' references/routes-*.md` or `grep -n -i 'refund' references/routes-*.md`.
- Error codes with HTTP statuses and messages: `references/error-codes.md`. Grep it for the code: `grep -n 'EVSE_IN_USE' references/error-codes.md`.

Unauthenticated checks: `GET /v1/health` (API, database, Redis) and `GET /v1/version`.

## Authenticate

Two realms. A driver token is refused on operator routes, and an operator token on driver routes.

### Operator: API key (preferred for scripts)

An API key is a 64-character hex token sent as a Bearer token. It belongs to the user who created it, and its permissions are a subset of that user's permissions.

Create one in the dashboard: Settings > API Keys > Create API Key (name, expiry, permissions). The token is shown once. Store it in a secret store or an environment variable, never in a file you commit.

Or create one with the API, signed in as a user with `settings.apiKeys:write`:

```bash
API=http://localhost:7102
TOKEN=$(curl -s "$API/v1/auth/login" -H 'Content-Type: application/json' \
  -d '{"email":"admin@evtivity.local","password":"admin123"}' | jq -r .token)

curl -s "$API/v1/api-keys" -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"name":"reporting-script","expiresInDays":90,"permissions":["stations:read","sessions:read","reports:read","reports:write"]}' \
  | jq -r .rawToken
```

- `permissions` is required. A permission the creator lacks answers 403 `PERMISSIONS_EXCEED_OWN`. An unknown one answers 400 `INVALID_PERMISSIONS`.
- `GET /v1/api-keys` lists keys, `PATCH /v1/api-keys/{id}` changes permissions, `DELETE /v1/api-keys/{id}` revokes (permanent, confirm first).
- Expired keys answer `API_KEY_EXPIRED`. Over the per-key rate limit: `API_KEY_RATE_LIMITED`.

Use it:

```bash
export EVTIVITY_API=http://localhost:7102
export EVTIVITY_TOKEN=<64-hex API key>
curl -s "$EVTIVITY_API/v1/stations" -H "Authorization: Bearer $EVTIVITY_TOKEN"
```

### Operator: sign-in token

`POST /v1/auth/login` with `email` and `password` returns `token` (a JWT valid for the operator sign-in check interval, 60 minutes by default) and sets cookies for the dashboard. Bearer clients send `token`.

- MFA on: the response has `mfaRequired: true` and an `mfaToken`. Post the `code` (or a `recoveryCode`) to `POST /v1/auth/mfa/verify` to get the session token.
- Required MFA and no factor yet: the response has `mfaEnrollmentRequired: true` and no session. Set up MFA in the dashboard first. Scripts should use an API key.
- reCAPTCHA on: the login needs `recaptchaToken`, so scripts should use an API key instead.
- `mustResetPassword: true`: change the password first (`POST /v1/auth/force-change-password`).

### Driver portal

`POST /v1/portal/auth/login` with the driver's `email` and `password` returns `token` (and `refreshToken`). Send it as `Authorization: Bearer <token>` on `/v1/portal/` routes. `POST /v1/portal/auth/refresh` rotates it. Public portal routes (station search, guest checkout) need no token.

## Conventions

- JSON in and out. Send `Content-Type: application/json` on requests with a body.
- IDs: resources use prefixed IDs, for example `sta_` plus 12 characters for stations and `sit_` for sites. A station also has `stationId`, its OCPP identity (`CS-001`). Detail routes such as `/v1/stations/{id}` take the prefixed ID. OCPP command routes take the OCPP identity.
- Pagination: list routes take `page` (from 1, default 1), `limit` (default 10, max 100) and often `search`, and return `{ "data": [...], "total": <count> }`. Loop until `page * limit >= total`.
- Money is in cents of the company currency (`currentCostCents`, `finalCostCents`). Energy is in Wh.
- Errors: `{ "error": "<message>", "code": "<CODE>" }`. Match on `code`, never the message. 401 means no or bad token, 403 a missing permission or forbidden action, 404 also hides resources outside the user's site access, 409 a conflict such as `EVSE_IN_USE`, 429 `RATE_LIMITED` on every rate-limited route (it was `VALIDATION_ERROR` before v0.1.40, see the `x-ratelimit-*` headers).

## Permissions

Permissions are `resource:action`, with `read` and `write`. `write` includes `read` for the same resource. `sites` and `stations` also have `search`, which `read` and `write` include: it opens only the site and station search of the pickers, with basic fields (site ID, name and address; station ID, model, online status and site name). The Finance Manager holds `sites:search` and `stations:search`, never `sites:read` or `stations:read`. Default roles: Admin (all), Operator (operations, no settings, `users:read`), Viewer (read only), Fleet Manager (fleet user permissions only), Finance Manager (invoices, credit notes, payments, reports and a few reads only, always all sites; a permission outside that list answers 400 `FINANCE_ROLE_PERMISSION_NOT_ALLOWED`). `GET /v1/permissions` returns the live catalog. The route files list the exact permission per route.

| Route group | Permission |
|---|---|
| Stations, EVSEs, connectors, station images, local auth list, event alerts, display messages, OCPP commands | `stations:read` / `stations:write` |
| SIM inventory (import, attach and confirm also need access to every site) | `sims:read` / `sims:write` |
| Sites | `sites:read` / `sites:write` |
| Sessions, transactions, meter values | `sessions:read` / `sessions:write` |
| Drivers | `drivers:read` / `drivers:write` |
| RFID cards and app tokens, Authorize Log (driver names on cards also need `drivers:read`, linking a card to a driver `drivers:write`) | `tokens:read` / `tokens:write` |
| Fleets, reservations, pricing | `fleets:*`, `reservations:*`, `pricing:*` |
| Invoices: list, PDF, generate, resend, void (credit note `creditNotes:write`, Mark Paid also `payments:write`) | `invoices:*` |
| Payments: session card payments and refunds, recorded payments (tag Received Payments, assigning also `invoices:read`), finance figures (tag Finance, `invoices:read` or `payments:read`); all sites only. A driver's saved card writes and `POST /v1/sessions/{id}/pre-authorize` are refused to the Finance Manager and its keys | `payments:*` |
| Reports, NEVI, sustainability, dashboard metrics | `reports:*`, `sustainability:*`, `dashboard:*` |
| Load management, smart charging, maintenance | `loadManagement:*`, `smartCharging:*`, `maintenance:*` |
| OCPI roaming, certificates and Plug and Charge, conformance runs | `roaming:*`, `certificates:*`, `conformance:*` |
| Notifications, support cases, users and roles | `notifications:*`, `support:*`, `users:*` |
| Audit log, access logs | `audit:*`, `logs:*` |
| AI assistant, insights and their actions, usage, MCP | `aiAssistant:*`, `aiInsights:*`, `aiUsage:read`, `aiMcp:*` |
| Settings tabs | `settings.system`, `settings.notification`, `settings.payment`, `settings.invoiceTemplates`, `settings.integrations`, `settings.security`, `settings.apiKeys`, `settings.firmware`, `settings.stationConfig`, `settings.smartCharging`, `settings.ai`, `settings.conformance` (each `:read` / `:write`) |

Some generic settings keys need a second permission. `PUT`, `PATCH` and `DELETE /v1/settings/{key}` of an AI key (`ai.*`, `chatbotAi.*`, `supportAi.*`, `opsAi.*`, `driverAi.*`, `aiInsights.*`, `aiWorkers.*`) also need `settings.ai:write`, and `vdv463.enabled` needs `settings.integrations:write` (403 `INSUFFICIENT_PERMISSIONS`). Without `settings.ai:read`, `GET /v1/settings` leaves out the AI provider API keys. A change of `ai.<provider>.baseUrl` answers 403 `SESSION_REQUIRED` to an API key, needs a fresh `proof` from a session, and removes the company key and every personal key of that provider. The generic routes refuse `pnc.*` keys (400 `VALIDATION_ERROR`): write them with `PUT /v1/pnc/settings` (`settings.integrations:write`). A site's own AI budget (`aiMonthlyTokenBudget` in `PATCH /v1/sites/{id}`) needs access to every site (else 404), `sites:write` and `settings.ai:write` (else 403 `INSUFFICIENT_PERMISSIONS`).

No settings read returns a stored secret, to any caller with any permissions. The generic routes return each `*Enc` key as `null` with a `<key without Enc>Configured` flag (`smtp.passwordEnc: null`, `smtp.passwordConfigured: true`). The dedicated routes (Stripe, Adyen, payment terminals, SIM providers, Plug and Charge, security, SSO) return each secret field as `null` with `<field>Configured`. A write that leaves a secret out keeps it, and a new value replaces it. Exception: a `PUT /v1/settings/smtp` that changes the host or port without a password clears the stored password.

`*` stands for `read` and `write`. Give a script's API key only the permissions it needs.

## OCPP commands

`POST /v1/ocpp/commands/{v21|v16}/{Action}` sends an OCPP command to a connected station and waits for its answer (up to 35 seconds). Use `v21` for stations with `ocppProtocol: "ocpp2.1"` or `"ocpp2.0.1"` and `v16` for `"ocpp1.6"`. A command defined in OCPP 2.1 only answers 400 `OCPP_VERSION_MISMATCH` for an OCPP 2.0.1 station. The body is the OCPP request payload plus `stationId`, the station's OCPP identity. `GET /v1/ocpp/commands/v16/{action}/schema` and `GET /v1/ocpp/schemas/{action}` return the JSON schema of a payload.

| Status | Body | Meaning |
|---|---|---|
| 200 | `{ status: "accepted", stationId, action, response }` | The station answered. Read `response.status` (`Accepted`, `Rejected`, `Scheduled`, ...): a station that refuses still gives 200. |
| 202 | `{ status: "queued", code: "COMMAND_QUEUED", ... }` | The station is offline. The command is queued and sent when it reconnects. |
| 502 | `{ status: "error", code: "COMMAND_ERROR", error, ... }` | No usable answer: an OCPP CALLERROR, no answer in time, a closed connection, or a command the station's version does not support. `error` says which. |
| 504 | `{ status: "timeout", code: "COMMAND_TIMEOUT", ... }` | No result reached the API within 35 seconds. |
| 400, 404 | `{ error, code }` | Bad payload, unknown station, or wrong OCPP version for the station. |

Trigger a status report (OCPP 2.1):

```bash
curl -s "$EVTIVITY_API/v1/ocpp/commands/v21/TriggerMessage" -H "Authorization: Bearer $EVTIVITY_TOKEN" \
  -H 'Content-Type: application/json' -d '{"stationId":"CS-001","requestedMessage":"StatusNotification"}'
```

Commands that change a live station (Reset, ChangeAvailability, remote start and stop, UnlockConnector, ClearCache, firmware) need the user's confirmation first. Station operations without OCPP payloads are routes too, for example `POST /v1/stations/{id}/evses/{evseId}/refresh-status` and `POST /v1/stations/{id}/evses/{evseId}/stop-active-session`.

## Examples

Set once: `H=(-H "Authorization: Bearer $EVTIVITY_TOKEN" -H 'Content-Type: application/json')` and use `curl -s "${H[@]}" ...` in bash.

List stations (online, with OCPP identity and protocol), then one station and its connectors:

```bash
curl -s "${H[@]}" "$EVTIVITY_API/v1/stations?isOnline=true&limit=100" \
  | jq '.total, (.data[] | {id, stationId, ocppProtocol, status})'
curl -s "${H[@]}" "$EVTIVITY_API/v1/stations/sta_abc123def456"
curl -s "${H[@]}" "$EVTIVITY_API/v1/stations/sta_abc123def456/connectors"
```

List sessions and one session's meter values:

```bash
curl -s "${H[@]}" "$EVTIVITY_API/v1/sessions?status=active&limit=100" \
  | jq '.data[] | {id, stationName, transactionId, energyDeliveredWh}'
curl -s "${H[@]}" "$EVTIVITY_API/v1/sessions?status=completed&page=1&limit=50"
curl -s "${H[@]}" "$EVTIVITY_API/v1/sessions/<sessionId>/meter-values"
```

Start a session remotely (confirm first). OCPP 2.1 needs an `idToken` and a `remoteStartId`. OCPP 1.6 needs an `idTag`:

```bash
curl -s "${H[@]}" "$EVTIVITY_API/v1/ocpp/commands/v21/RequestStartTransaction" \
  -d '{"stationId":"CS-001","evseId":1,"remoteStartId":1001,"idToken":{"idToken":"RFID-0001","type":"ISO14443"}}'
curl -s "${H[@]}" "$EVTIVITY_API/v1/ocpp/commands/v16/RemoteStartTransaction" \
  -d '{"stationId":"CS-016","connectorId":1,"idTag":"RFID-0001"}'
```

Stop a session (confirm first): `RequestStopTransaction` with the string `transactionId` (2.1), `RemoteStopTransaction` with the integer `transactionId` (1.6), or stop whatever runs on an EVSE:

```bash
curl -s "${H[@]}" "$EVTIVITY_API/v1/ocpp/commands/v21/RequestStopTransaction" \
  -d '{"stationId":"CS-001","transactionId":"<transactionId>"}'
curl -s "${H[@]}" -X POST "$EVTIVITY_API/v1/stations/sta_abc123def456/evses/1/stop-active-session"
```

Set a tariff. Prices are decimal strings in the company currency, `taxRate` a decimal fraction:

```bash
GROUP=$(curl -s "${H[@]}" "$EVTIVITY_API/v1/pricing-groups" -d '{"name":"Public AC"}' | jq -r .id)
curl -s "${H[@]}" "$EVTIVITY_API/v1/pricing-groups/$GROUP/tariffs" \
  -d '{"name":"Standard","pricePerKwh":"0.45","pricePerSession":"1.00","idleFeePricePerMinute":"0.40","taxRate":"0.08","isActive":true,"isDefault":true}'
curl -s "${H[@]}" "$EVTIVITY_API/v1/stations/sta_abc123def456/pricing-groups" -d "{\"pricingGroupId\":\"$GROUP\"}"
curl -s "${H[@]}" "$EVTIVITY_API/v1/stations/sta_abc123def456/active-tariff"
```

Generate and download a report. Types: `revenue`, `energy`, `sessions`, `utilization`, `stationHealth`, `sustainability`, `driverActivity`, `tariffUsage`, `nevi`, and the finance exports `invoices`, `outstandingInvoices`, `invoiceRevenue`, `invoiceTax`, `invoicePdfs`, `receivedPayments`, `refunds` (all sites only, `csv` or `xlsx`, `invoicePdfs` a `zip` of at most 2000 PDFs). Formats: `csv`, `pdf`, `xlsx` (NEVI is always `xlsx`). `GET /v1/reports/types` lists each type's formats. Filters: `dateFrom`, `dateTo` and `siteId` (most types), `stationId` and `status` (some), `year` and `quarter` (NEVI, required, else 400 `VALIDATION_ERROR`). The worker generates reports, so a report stays `pending` until it runs:

```bash
REPORT=$(curl -s "${H[@]}" "$EVTIVITY_API/v1/reports/generate" \
  -d '{"name":"September revenue","reportType":"revenue","format":"csv","filters":{"dateFrom":"2026-09-01","dateTo":"2026-09-30"}}' | jq -r .id)
curl -s "${H[@]}" "$EVTIVITY_API/v1/reports/$REPORT" | jq -r .status   # pending, generating, completed, failed
curl -s "${H[@]}" -o revenue.csv "$EVTIVITY_API/v1/reports/$REPORT/download"
```

Dashboard numbers without a file: `GET /v1/dashboard/stats`, `GET /v1/dashboard/financial-stats`. The invoice and payment figures of the Dashboard finance cards are the routes of the Finance tag (`invoices:read`, all sites).

Record money that arrived outside EVtivity and assign it to invoices with the routes of the Received Payments tag (confirm with the user first: a payment is never deleted, only reversed). They need `payments:write`, plus `invoices:read` to assign, and `drivers:read` or `fleets:read` to name a payer driver or fleet (403 `INSUFFICIENT_PERMISSIONS`). Every write takes a new UUID as `requestId`: reuse it on a retry with the same body, and a repeat returns the first result with 200 instead of recording the money twice. The same `requestId` with a different body is 409 `PAYMENT_REQUEST_ID_REUSED`: create a new one for a new payment. The currency must be the company currency or a supported one (400 `PAYMENT_CURRENCY_UNSUPPORTED`). Assigning a payment that names a payer to an invoice billed to another driver or fleet is 409 `PAYMENT_PAYER_MISMATCH`: check the invoice with the user, then resend with `confirmOtherPayer: true` (the audit log records it). Money not assigned stays on the payment to assign later. 409 `INVOICE_PAYMENT_EXCEEDS_OUTSTANDING` or `PAYMENT_ALLOCATION_EXCEEDS_REMAINDER` means an amount is too high, 400 `PAYMENT_CURRENCY_MISMATCH` a currency other than the invoice's, 409 `PROVIDER_PAYMENT_LOCKED` a card payment that only the payment provider changes.

List overdue invoices, oldest due date first:

```bash
curl -s "${H[@]}" "$EVTIVITY_API/v1/invoices?paymentState=overdue&sort=dueAt&order=asc" | jq '.data[] | {invoiceNumber, outstandingCents, dueAt}'
```

Bill a session the CSMS could not end (status `faulted`, stopped reason `EndRequestFailed`). Needs `sessions:write` and `payments:write`. It charges the driver's saved card or debits the prepaid balance, so confirm with the user first. 409 `SESSION_REBILL_NOT_ELIGIBLE`, `SESSION_REBILL_PAYMENT_PENDING` or `SESSION_REBILL_IN_PROGRESS` means it cannot be billed now:

```bash
curl -s "${H[@]}" -X POST "$EVTIVITY_API/v1/sessions/<sessionId>/rebill"
```

## AI routes and MCP

The AI routes (tags AI Insights, AI Usage and the assistant conversations) take API keys like any route. An API key reads insight actions and can reject a chat action, but never confirms a chat action and never confirms or rejects an insight action (`POST /v1/ai/insights/{id}/action/confirm|reject`): 403 `AI_CONFIRMATION_REQUIRES_SESSION`. Confirmation needs a signed-in dashboard session. AI agents connect through the MCP server with an API key that holds `aiMcp:read` (evtivity-integrations skill, MCP server workflow).

## Real-time events

`GET /v1/events/stream` is a server-sent events stream of station, session and status changes for the signed-in operator (`curl -N`). Drivers use `GET /v1/portal/events`.

## When a call fails

1. Read `code` and look it up in `references/error-codes.md`.
2. 401: token missing, expired (sign-in tokens last one hour) or revoked. 403: the key lacks the permission the route file lists.
3. OCPP command 200 with `response.status: "Rejected"`: the station refused it. 502 or 504: the station sent an error or did not answer. Check that the station is online and its protocol matches `v21` or `v16`. The station's OCPP log is at `GET /v1/stations/{id}/ocpp-logs`.
4. Connection refused or 5xx on every route: the stack is down. Use the evtivity-troubleshoot skill.
