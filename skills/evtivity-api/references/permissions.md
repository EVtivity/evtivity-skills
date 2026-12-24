# Permissions

Part of the evtivity-api skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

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
