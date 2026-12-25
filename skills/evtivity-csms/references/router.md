# Router: task to page and permission

Part of the evtivity-csms skill, hand-written. Grep it for the task: each row names the reference pages, the dashboard page and the permission.

| Task | Reference | Dashboard page | Permission |
|---|---|---|---|
| Overview, figures, layout (Customize) | `references/dashboard-figures.md`, `references/dashboard-customize.md` | Dashboard | `dashboard:read` |
| Create or import sites, electricity rates | `references/site-create.md`, `references/site-electricity-rates.md` | Sites > site | `sites:write` |
| Site layout: draw, move chargers, floor plan, charger styles | `references/site-layout-edit.md`, `references/site-layout-draw.md`, `references/site-layout-floor-plan.md`, `references/site-layout-styles.md` | Site > Layout | `sites:write` |
| Dynamic QR codes, one or many stations | `references/station-dynamic-qr-codes.md`, `references/site-dynamic-qr-codes.md` | Site or Station > QR Codes | `stations:write` |
| Create a station, EVSEs, connectors | `references/station-create.md`, `references/station-evses.md` | Stations | `stations:write` |
| Approve, block, disable, delete a station | `references/station-status.md`, `references/station-disable.md` | Stations > station | `stations:write` |
| Station password, security profile | `references/station-passwords.md`, `references/security-profiles.md`, `references/security-profile-change.md` | Station > Security | `stations:write`, profile also `settings.stationConfig:write` |
| Units, QR codes, tariff on the station | `references/station-units.md`, `references/station-qr-codes.md`, `../evtivity-billing/references/station-tariff.md` | Stations > station | `stations:write` |
| OCPP commands | `references/ocpp-commands.md`, `references/ocpp-command-list.md` | Station > OCPP Commands | `stations:write` |
| Station photos | `references/station-images.md` | Station > Images | `stations:write` |
| SIM status, signal, Reset Network | `references/station-connectivity.md` | Station > Connectivity | `stations:read`, Confirm SIM all sites |
| SIM records, CSV import, attach | `references/sims.md`, `references/sims-attach.md` | SIMs (`/sims`) | `sims:write`, import and attach all sites |
| Configuration templates and drift | `references/station-configuration-templates.md` | Settings > Station Configurations | `settings.stationConfig:write` |
| OCPP 1.6 keys, OCPP 2.1 variables | `references/station-configurations-ocpp16.md`, `references/station-configurations-ocpp21.md` | Station > Configurations | `stations:read` |
| Firmware campaigns, signed firmware | `references/firmware-updates.md`, `references/signed-firmware-updates.md` | Settings > Firmware Campaign | `settings.firmware:write` |
| Free charging | `references/free-vend.md` | Site > Free Vend | `sites:write` |
| Offline token list on a station | `references/local-auth-list.md` | Station > Local Auth List | `stations:write` |
| Station screen messages | `references/display-messages.md` | Station > Display Messages | `stations:write` |
| Planned maintenance windows | `references/maintenance.md` | Site > Maintenance | `maintenance:write` |
| Session status, cost, refund to the credit card | `references/session-page.md`, `../evtivity-billing/references/session-refund.md` | Sessions > session | `sessions:read`, refunds `payments:write` |
| Sessions marked Check Billing | `../evtivity-billing/references/session-check-billing.md` | Sessions > Status filter | `sessions:write` |
| Payments that need attention | `../evtivity-billing/references/payments-need-attention.md` | Payments | `payments:write` |
| Create a driver, portal invite, invoices | `references/driver-create.md`, `references/driver-portal-access.md`, `../evtivity-billing/references/driver-invoices.md` | Drivers > driver | `drivers:write` |
| Deactivate or erase a driver | `references/driver-remove.md` | Drivers > driver | `drivers:write`, erase all sites |
| Legal documents, versions, driver requirement | `references/legal-document-publish.md`, `references/legal-document-requirement.md` | Settings > Legal Documents | `legalDocuments:write` |
| RFID cards and app tokens, prepaid balance | `references/token-create.md`, `../evtivity-billing/references/token-prepaid.md` | Tokens | `tokens:write`, link to a driver also `drivers:write` |
| Charge by plugging in (vehicle id) | `references/autocharge.md` | Settings > Integrations & Features > Autocharge, Site > Details | `settings.integrations:write`, site `sites:write` |
| Fleets, their RFID cards | `references/fleet-create.md`, `references/fleet-rfid-cards.md` | Fleets > fleet | `fleets:write`, bulk reservations `reservations:write` |
| Fleet credit and usage limits | `references/fleet-money-limits.md`, `references/fleet-limits.md`, `references/fleet-usage-limits.md` | Fleets > fleet | `fleets:write`, credit also `payments:write` |
| Reservations and fees | `references/reservation-create.md`, `references/reservation-manage.md`, `../evtivity-billing/references/reservation-fees.md` | Reservations | `reservations:write` |
| OCPI partners, approved roles, locations, CDRs, credit a CDR | `references/roaming-partners.md`, `references/roaming-locations.md`, `references/roaming-cdrs.md`, `references/roaming-cdr-corrections.md` | Roaming | `roaming:write` |
| Plug and Charge and Mutual TLS PKI | `references/certificates.md`, `references/plug-and-charge.md` | Certificates | `certificates:write` |
| Notification events, templates | `references/notifications-edit-template.md`, `references/notifications-ocpp-events.md` | Notifications | `notifications:write` |
| Reports, schedule by email, finance exports | `references/reports.md`, `references/report-schedule.md`, `../evtivity-billing/references/report-finance-exports.md` | Reports | `reports:read`, generate `reports:write` |
| NEVI uptime and excluded downtime | `references/nevi-compliance.md` | Reports | `reports:write` |
| Driver support tickets, refund from a case | `references/support-cases.md`, `references/support-case-refund.md` | Support Cases | `support:write`, refund also `payments:write` |
| Operator and fleet users, permissions | `references/user-create.md`, `references/fleet-user-create.md`, `references/user-permissions-edit.md` | Users | `users:write` |
| Own password, two-factor authentication (MFA), passkeys | `references/profile-personal-info.md`, `references/profile-mfa.md` | Profile | any user |
| Unlock a user, reset two-factor sign-in | `references/user-security.md` | User > Security, driver page | `users:write`, driver `drivers:write` |
| Google Analytics | `references/settings-google-analytics.md` | Settings > Marketing | `settings.system:write` |
| Settings by tab, security, API keys | `references/settings.md`, `references/settings-security.md`, `references/settings-api-keys.md` | Settings > tab | `settings.<tab>:write` |
| Storage: S3, Cloudflare R2, MinIO, Wasabi | `references/settings-storage.md`, `references/storage-cloudflare-r2.md`, `references/storage-minio-wasabi.md` | Settings > Integrations & Features > Storage | `settings.system:write`, all sites |
| Request logs, change history | `references/access-logs.md`, `references/audit-logs.md` | Access Logs | `logs:read`, history `audit:read` |
| Ask AI, Explain a record | `references/ai-assistant-ask.md` | AI button, Explain | `aiAssistant:write` |
| Automatic insights, insight actions | `references/ai-insights-turn-on.md`, `references/ai-insight-actions.md` | AI Insights | `aiInsights:write` |
| Background AI workers | `references/ai-workers-turn-on.md` | Settings > AI | `settings.ai:write` |
| AI tokens and budgets | `references/ai-usage.md` | Settings > AI > Usage | `aiUsage:read` |
| OCTT conformance runs | `../evtivity-conformance/references/conformance-testing.md` | Settings > Conformance | `conformance:write` |
