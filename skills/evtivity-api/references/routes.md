# EVtivity API route catalog

Generated from EVtivity CSMS v0.1.57-beta.1 (https://github.com/EVtivity/evtivity-csms, commit 4a9c51b3cbf9) by `scripts/generate-api-reference.py`. Do not edit by hand.

One file per API tag. Find a route without reading every file:
`grep -n '<path or word>' references/routes-*.md`.

Permission column: the RBAC permission an operator JWT or API key needs. `public` needs no
token. `driver` needs a driver portal token. Empty means the route needs a signed-in
operator and no single permission was found; check Swagger at `<api>/docs`.
A `write` permission includes `read` for the same resource.

| Tag | Routes | File |
|---|---|---|
| Health | 2 | `references/routes-health.md` |
| Mobile App Links | 2 | `references/routes-mobile-app-links.md` |
| Sites | 48 | `references/routes-sites.md` |
| Stations | 114 | `references/routes-stations.md` |
| SIMs | 19 | `references/routes-sims.md` |
| Sessions | 12 | `references/routes-sessions.md` |
| Users | 65 | `references/routes-users.md` |
| Drivers | 36 | `references/routes-drivers.md` |
| Pricing | 19 | `references/routes-pricing.md` |
| OCPP 2.1 Commands | 57 | `references/routes-ocpp-2-1-commands.md` |
| OCPP 1.6 Commands | 27 | `references/routes-ocpp-1-6-commands.md` |
| OCPP | 1 | `references/routes-ocpp.md` |
| Transactions | 3 | `references/routes-transactions.md` |
| Fleets | 60 | `references/routes-fleets.md` |
| Tokens | 13 | `references/routes-tokens.md` |
| Dashboard | 23 | `references/routes-dashboard.md` |
| Settings | 72 | `references/routes-settings.md` |
| Documentation | 1 | `references/routes-documentation.md` |
| Payments | 41 | `references/routes-payments.md` |
| Events | 1 | `references/routes-events.md` |
| Load Management | 48 | `references/routes-load-management.md` |
| Notifications | 15 | `references/routes-notifications.md` |
| Reservations | 9 | `references/routes-reservations.md` |
| Maintenance | 11 | `references/routes-maintenance.md` |
| Portal Auth | 22 | `references/routes-portal-auth.md` |
| Portal Driver | 40 | `references/routes-portal-driver.md` |
| Portal Payments | 9 | `references/routes-portal-payments.md` |
| Portal Sessions | 8 | `references/routes-portal-sessions.md` |
| Portal Chargers | 19 | `references/routes-portal-chargers.md` |
| Portal Reservations | 1 | `references/routes-portal-reservations.md` |
| Portal Guest | 11 | `references/routes-portal-guest.md` |
| Portal Payout Onboarding | 2 | `references/routes-portal-payout-onboarding.md` |
| Access Logs | 5 | `references/routes-access-logs.md` |
| Portal Access Logs | 1 | `references/routes-portal-access-logs.md` |
| Display Messages | 4 | `references/routes-display-messages.md` |
| Reports | 13 | `references/routes-reports.md` |
| NEVI | 6 | `references/routes-nevi.md` |
| Webhooks | 3 | `references/routes-webhooks.md` |
| Invoices | 24 | `references/routes-invoices.md` |
| Received Payments | 10 | `references/routes-received-payments.md` |
| Finance | 7 | `references/routes-finance.md` |
| Support Cases | 17 | `references/routes-support-cases.md` |
| Portal Vehicles | 6 | `references/routes-portal-vehicles.md` |
| Portal Invoices | 4 | `references/routes-portal-invoices.md` |
| Portal Tokens | 4 | `references/routes-portal-tokens.md` |
| Portal Notifications | 5 | `references/routes-portal-notifications.md` |
| Portal Support | 9 | `references/routes-portal-support.md` |
| Portal Roaming | 2 | `references/routes-portal-roaming.md` |
| Portal Events | 1 | `references/routes-portal-events.md` |
| OCPI | 28 | `references/routes-ocpi.md` |
| PnC | 14 | `references/routes-pnc.md` |
| Payment Terminals | 17 | `references/routes-payment-terminals.md` |
| Local Auth List | 5 | `references/routes-local-auth-list.md` |
| Fleet Operations | 21 | `references/routes-fleet-operations.md` |
| Event Alert Rules | 4 | `references/routes-event-alert-rules.md` |
| API Keys | 6 | `references/routes-api-keys.md` |
| CSS Management | 7 | `references/routes-css-management.md` |
| CSS Actions | 15 | `references/routes-css-actions.md` |
| CSS OCPP 1.6 Actions | 15 | `references/routes-css-ocpp-1-6-actions.md` |
| CSS OCPP 2.1 Actions | 43 | `references/routes-css-ocpp-2-1-actions.md` |
| Smart Charging | 12 | `references/routes-smart-charging.md` |
| AI Assistant | 13 | `references/routes-ai-assistant.md` |
| AI | 4 | `references/routes-ai.md` |
| MCP | 1 | `references/routes-mcp.md` |
| AI Insights | 11 | `references/routes-ai-insights.md` |
| OCTT | 4 | `references/routes-octt.md` |
| Audit | 2 | `references/routes-audit.md` |
| Conformance | 1 | `references/routes-conformance.md` |
