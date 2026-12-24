# Router: task to page and permission

Part of the evtivity-csms skill, hand-written. Grep it for the task: each row names the reference pages, the dashboard page and the permission.

| Task | Reference | Dashboard page | Permission |
|---|---|---|---|
| Overview, figures, layout (Customize) | `references/dashboard-figures.md`, `references/dashboard-customize.md` | Dashboard | `dashboard:read` |
| Payment states, finance cards, Finance Manager | `references/finance.md`, `references/finance-manager.md` | Dashboard (Finance) | `invoices:read`, all sites |
| Invoice list, Record Payment, Mark Paid | `references/invoices.md`, `references/invoice-payment.md` | Invoices | `invoices:read`, pay `payments:write` |
| Credit note for an invoice | `references/invoice-credit-note.md` | Invoices > invoice | `creditNotes:write` |
| Record, assign, release, refund, reverse a payment | `references/payment-record.md`, `references/payment-assign.md`, `references/payment-refund.md` | Payments | `payments:write`, assign also `invoices:read` |
| Create or import sites, rates, layout | `references/site-create.md`, `references/site-electricity-rates.md`, `references/site-layout-edit.md` | Sites > site | `sites:write` |
| Create a station, EVSEs, connectors | `references/station-create.md`, `references/station-evses.md` | Stations | `stations:write` |
| Approve, block, disable, delete a station | `references/station-status.md`, `references/station-disable.md` | Stations > station | `stations:write` |
| Station password, security profile | `references/station-passwords.md`, `references/security-profiles.md`, `references/security-profile-change.md` | Station > Security | `stations:write`, profile also `settings.stationConfig:write` |
| Units, QR codes, tariff on the station | `references/station-units.md`, `references/station-qr-codes.md`, `references/station-tariff.md` | Stations > station | `stations:write` |
| OCPP commands | `references/ocpp-commands.md`, `references/ocpp-command-list.md` | Station > OCPP Commands | `stations:write` |
| Station photos | `references/station-images.md` | Station > Images | `stations:write` |
| SIM status, signal, Reset Network | `references/station-connectivity.md` | Station > Connectivity | `stations:read`, Confirm SIM all sites |
| SIM records, CSV import, attach | `references/sims.md`, `references/sims-attach.md` | SIMs (`/sims`) | `sims:write`, import and attach all sites |
| Configuration templates and drift | `references/station-configuration-templates.md` | Settings > Station Configurations | `settings.stationConfig:write` |
| OCPP 1.6 keys, OCPP 2.1 variables | `references/station-configurations-ocpp16.md`, `references/station-configurations-ocpp21.md` | Station > Configurations | `stations:read` |
| Firmware campaigns, signed firmware | `references/firmware-updates.md`, `references/signed-firmware-updates.md` | Settings > Firmware Campaign | `settings.firmware:write` |
| Charging profile templates | `references/smart-charging-templates.md`, `references/smart-charging-schedules.md` | Settings > Smart Charging | `smartCharging:write` (tab: `settings.smartCharging:read`) |
| Charging profiles of one station | `references/smart-charging-stations.md` | Station > Smart Charging | `smartCharging:write` |
| How load management shares and pauses | `references/load-management-how-it-works.md`, `references/load-management-sharing.md` | Site > Load Mgmt | `loadManagement:read` |
| Set up panels, circuits, strategy | `references/load-management-setup.md`, `references/load-management-stations.md` | Site > Load Mgmt | `loadManagement:write` |
| Allocation, limit status of a station | `references/load-management-monitor.md`, `references/load-management-station-status.md` | Site > Load Mgmt | `loadManagement:read` |
| Limit methods, test a station | `references/load-management-limit-methods.md`, `references/load-management-limit-check.md` | Site > Load Mgmt > station | `loadManagement:write` |
| Depot departures, readiness | `references/route-aware-setup.md`, `references/route-aware-readiness.md` | Fleets > fleet, Site > Fleet Readiness | `fleets:write`, plan `loadManagement:read` |
| Free charging | `references/free-vend.md` | Site > Free Vend | `sites:write` |
| Turn on Local Controllers | `references/local-controller-turn-on.md` | Settings > Integrations & Features > Station | `settings.system:write` |
| Local Controller CA, signing | `references/local-controller-ca.md`, `references/local-controller-sign-certificate.md` | Settings > Station, controller > Details | `settings.system:write` all sites, sign `certificates:write` |
| Register a controller, Clear Flag, functions, password | `references/local-controller-register.md`, `references/local-controller-manage.md` | Local Controllers | `stations:write` (+ `certificates:write` with a CA) |
| Members, Connect Through Local Controller, Connect Directly | `references/local-controller-members.md` | Controller > Members, Station | `stations:write`, `settings.stationConfig:write` |
| Delegated panel | `references/local-controller-delegate-panel.md` | Controller > Load Management | `loadManagement:write`, `stations:write` |
| Controller offline, held messages, faults | `references/local-controller-offline.md`, `references/local-controller-held-messages.md`, `references/local-controller-troubleshooting.md` | Controller > Details | `stations:write` |
| Serve From Local Controller, Update Controller | `references/local-controller-firmware.md`, `references/local-controller-update.md` | Firmware Campaign, controller > Details | `settings.firmware:write` |
| Gateway setup, test without a charger | `references/local-controller-gateway.md`, `references/local-controller-try.md` | Gateway | None |
| Universal mode (any CSMS): start, stations | `references/local-controller-universal-start.md`, `references/local-controller-universal-stations.md` | Controller admin page | None |
| EVtivity mode, other vendors | `references/local-controller-evtivity-mode.md`, `references/local-controller-other-vendors.md` | Local Controllers | `stations:write` |
| Offline token list on a station | `references/local-auth-list.md` | Station > Local Auth List | `stations:write` |
| Station screen messages | `references/display-messages.md` | Station > Display Messages | `stations:write` |
| Planned maintenance windows | `references/maintenance.md` | Site > Maintenance | `maintenance:write` |
| Session status, cost, card refund | `references/session-page.md` | Sessions > session | `sessions:read`, refunds `payments:write` |
| Bill session after a failed end | `references/session-manual-billing.md` | Session > Details | `sessions:write` + `payments:write` |
| Create a driver, portal invite, invoices | `references/driver-create.md`, `references/driver-portal-access.md`, `references/driver-invoices.md` | Drivers > driver | `drivers:write` |
| Deactivate or erase a driver | `references/driver-remove.md` | Drivers > driver | `drivers:write`, erase all sites |
| Legal documents, versions, driver requirement | `references/legal-document-publish.md`, `references/legal-document-requirement.md` | Settings > Legal Documents | `legalDocuments:write` |
| RFID cards and app tokens, prepaid balance | `references/token-create.md`, `references/token-prepaid.md` | Tokens | `tokens:write`, link to a driver also `drivers:write` |
| Charge by plugging in (vehicle id) | `references/autocharge.md` | Settings > Integrations & Features > Autocharge, Site > Details | `settings.integrations:write`, site `sites:write` |
| Fleets, their RFID cards | `references/fleet-create.md`, `references/fleet-rfid-cards.md` | Fleets > fleet | `fleets:write`, bulk reservations `reservations:write` |
| Fleet credit and usage limits | `references/fleet-limits.md`, `references/fleet-usage-limits.md` | Fleets > fleet | `fleets:write`, credit also `payments:write` |
| Charge on account, fleet invoices, monthly run | `references/fleet-billing-setup.md`, `references/fleet-invoices.md` | Fleets > fleet | `fleets:write`, invoices `invoices:write` |
| Pricing groups, tariffs, holidays | `references/pricing-create.md`, `references/tariff-restrictions.md` | Pricing | `pricing:write` |
| Invoice templates and numbering | `references/invoice-template-edit.md`, `references/invoice-numbering.md` | Settings > Payment > Invoices > Invoice Templates | `settings.invoiceTemplates:write` |
| E-invoices, reverse charge | `references/e-invoicing-setup.md`, `references/e-invoicing-reverse-charge.md` | Fleets > fleet > Billing Profile, invoice page | `fleets:write`, download `invoices:read` |
| Reservations and fees | `references/reservation-create.md`, `references/reservation-manage.md`, `references/reservation-fees.md` | Reservations | `reservations:write` |
| OCPI partners, locations, CDRs | `references/roaming-partners.md`, `references/roaming-locations.md`, `references/roaming-cdrs.md` | Roaming | `roaming:write` |
| Plug and Charge and Mutual TLS PKI | `references/certificates.md`, `references/plug-and-charge.md` | Certificates | `certificates:write` |
| Notification events, templates | `references/notifications-edit-template.md`, `references/notifications-ocpp-events.md` | Notifications | `notifications:write` |
| Reports, finance exports | `references/reports.md`, `references/report-finance-exports.md` | Reports | `reports:read`, generate `reports:write` |
| NEVI uptime and excluded downtime | `references/nevi-compliance.md` | Reports | `reports:write` |
| Driver support tickets, refund from a case | `references/support-cases.md`, `references/support-case-refund.md` | Support Cases | `support:write`, refund also `payments:write` |
| Operator and fleet users, permissions | `references/user-create.md`, `references/fleet-user-create.md`, `references/user-permissions-edit.md` | Users | `users:write` |
| Own password, MFA, passkeys | `references/profile-personal-info.md`, `references/profile-mfa.md` | Profile | any user |
| Settings by tab, security, API keys | `references/settings.md`, `references/settings-security.md`, `references/settings-api-keys.md` | Settings > tab | `settings.<tab>:write` |
| Storage: S3, Cloudflare R2, MinIO, Wasabi | `references/settings-storage.md`, `references/storage-cloudflare-r2.md`, `references/storage-minio-wasabi.md` | Settings > Integrations & Features > Storage | `settings.system:write`, all sites |
| Request logs, change history | `references/access-logs.md`, `references/audit-logs.md` | Access Logs | `logs:read`, history `audit:read` |
| OCTT conformance runs | `references/conformance-testing.md` | Settings > Conformance | `conformance:write` |
| Ask AI, Explain a record | `references/ai-assistant-ask.md` | AI button, Explain | `aiAssistant:write` |
| Automatic insights, insight actions | `references/ai-insights-turn-on.md`, `references/ai-insight-actions.md` | AI Insights | `aiInsights:write` |
| Background AI workers | `references/ai-workers-turn-on.md` | Settings > AI | `settings.ai:write` |
| AI tokens and budgets | `references/ai-usage.md` | Settings > AI > Usage | `aiUsage:read` |
