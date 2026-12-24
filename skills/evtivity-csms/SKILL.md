---
name: evtivity-csms
description: "Operate the EVtivity dashboard: sites, stations, sessions, drivers, RFID tokens, fleets, pricing and tariffs, reservations, smart charging, load management, local controllers, roaming, invoices, finance, reports, users, roles, settings. Use for dashboard tasks. Not for payment provider setup (evtivity-integrations) or scripts (evtivity-api)."
license: MIT
metadata:
  evtivity-version: "0.1.56"
  evtivity-release: "v0.1.56"
  evtivity-commit: "bc9e5310c4eb12cc5b2128bdbdd870575f4036d4"
  evtivity-docs-section: csms
---

# EVtivity CSMS operator dashboard

Not for: Stripe, Adyen or payment webhooks (use evtivity-integrations), scripts and the route catalog (use evtivity-api), end-to-end procedures such as onboarding a station (use evtivity-guides), a broken stack (use evtivity-troubleshoot).

Every dashboard action calls the REST API, so each workflow also works with curl. The references are the source of truth.

## Confirm before you act

Ask the user before any destructive or customer-visible action, with what it affects:

- Deletes of any kind (sites, tokens, tariffs, pricing groups, CA certificates, partners, templates, API keys). A station delete blocks the station.
- Deactivating a driver or token, rejecting or blocking a station, disabling a station.
- Maintenance windows, above all with the Stop gracefully policy (it stops live sessions and cancels reservations).
- OCPP Reset, ChangeAvailability, ClearCache, UnlockConnector, remote stop, SIM Reset Network, Detach SIM, Deactivate SIM, Delete SIM.
- Starting a firmware campaign. Pushing configuration templates, charging profiles or a local auth list.
- Turning free vend on or off at a site.
- Publishing a site or tariff to OCPI partners, registering a partner, issuing a credit CDR.
- Role, permission and site access changes. Revoking an API key (permanent).
- Refunds, cancellation fees, and changes to currency, tax basis or price display.
- Bill session (charges the saved card or prepaid balance).
- Notification template, SMTP, Twilio or webhook changes that reach drivers.
- Confirming AI insight actions. Turning on system AI, AI workers, the MCP server or MCP Allow Writes.

Never print secrets (API keys, passwords, credentials) unless the user asks.

## API basics

Get an API key with evtivity-api. The examples use:

```bash
export EVTIVITY_API=http://localhost:7102     # API base URL
export EVTIVITY_TOKEN=<api key or JWT>
auth=(-H "Authorization: Bearer $EVTIVITY_TOKEN" -H 'Content-Type: application/json')
```

Path `{id}` values are internal ids from list responses (for a station, `id`, not the OCPP `stationId`). Lists return `{ data, total }` with `page` and `limit`. A `write` permission includes `read`. Errors return `{ error, code }`.

## Router

The table names the pages for common tasks. Every other page: grep `references/index.md` (one line per page: file, title, description), for example `grep -i carbon references/index.md`.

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

Default roles: admin has all permissions, operator has operational read and write without settings or `users:write`, viewer is read only, fleet_manager is a fleet user, finance_manager holds only invoices, credit notes, payments, reports and a few reads, always all sites (`references/users.md`, every permission: `references/user-permissions.md`).

## Core workflows

### Create a site and a station

1. Sites > Create Site. Enter name and address, optionally coordinates, contact info and hours.
2. On the site: set the carbon region (CO2 tracking), the Electricity Rates periods (cost and profit), and the Pricing tab.
3. Stations > Create Station. The station ID must equal the identity the charger uses on its OCPP connection. Pick OCPP 1.6, 2.0.1 or 2.1, site, vendor, model and security profile. Add EVSEs and connectors with power ratings.
4. Configure the charger with the OCPP URL shown on the station Details tab (and the password for Basic Auth profiles).

```bash
curl -s "$EVTIVITY_API/v1/sites" "${auth[@]}" -d '{"name":"Main Garage","address":"1 Main St","city":"Austin","timezone":"America/Chicago"}'
curl -s "$EVTIVITY_API/v1/stations" "${auth[@]}" \
  -d '{"stationId":"CS-001","ocppProtocol":"ocpp2.1","siteId":"<site id>","securityProfile":1,"password":"<16-40 chars>"}'
```

Confirm: the station list shows the station online after the charger connects. On OCPP 1.6, each connector is EVSE N with connector N (`CONNECTOR_ID_MISMATCH` otherwise). Set a max power on every connector, else load management cannot cap it (**Max power unknown**).

### Approve, connectors and availability

- New stations start `pending`: they connect but cannot charge. When **Require approval for new stations** is off (Settings > Integrations & Features > OCPP), stations are auto-accepted.
- **Approve** sets `accepted`. **Reject** sets `blocked` and drops the connection. **Unblock** returns it to `pending`. Delete never removes a station: it blocks it and keeps history.
- **Disable Station** sends ChangeAvailability(Inoperative). Running sessions continue. It survives reboots until **Enable Station**, which also clears a failed firmware install.
- API: `POST /v1/stations/<id>/approve`, `PATCH /v1/stations/<id>` with `{"availability":"unavailable"}` or `"available"` (`faulted` is computed and rejected with 400). Read `statusReason` and `reportedStatus` to learn why a station is unavailable or faulted.
- A critical security event auto-disables a station when `security.autoDisableOnCritical` is on (default). Commands to an offline station return `202 COMMAND_QUEUED` and run on reconnect.
- Lowering the profile of an online station is refused.

```bash
curl -s "$EVTIVITY_API/v1/stations?onboardingStatus=pending" "${auth[@]}"
curl -s -X POST "$EVTIVITY_API/v1/stations/<id>/approve" "${auth[@]}"
```

Confirm: `onboardingStatus` is `accepted` in `GET /v1/stations/<id>`.

### Drivers, tokens and fleets

- Drivers > Create Driver (name, email, phone, language). Emails are unique, case-insensitive (`409 DUPLICATE_EMAIL`).
- **Invite to Driver Portal** sends a one-time link valid for 7 days (`POST /v1/drivers/<id>/portal-invite`). `GET /v1/drivers/<id>` shows `portalAccess.status`.
- Deactivating or deleting a driver deactivates all its tokens. Reactivation does not reactivate tokens. **Generate Invoice** groups completed, uninvoiced sessions for a date range.
- Tokens > Create Token: driver, type, value (RFID UID, 4 to 20 characters). Toggle inactive to block a card. A hard delete fails with `409 TOKEN_IN_USE` during a session. A card runs one session at a time by default, set more with Sessions at Once per RFID Card (Settings > Integrations & Features > RFID Cards) or Sessions at Once on the token; prepaid cards always 1; a start past the limit gets `ConcurrentTx` (`references/token-sessions-at-once.md`).
- The Authorize Log tab explains rejected cards (blocked, expired, concurrent_tx, no_credit): `references/token-authorization.md`.
- Fleets > Create Fleet, then add drivers and a pricing group. A driver in several fleets gets the oldest membership's pricing. Bulk Reservations reserve one connector per station. Failed slots do not roll back the rest (`references/fleet-bulk-reservations.md`).
- Local auth list: add and remove tokens (database only), then push. A push sends only the changes when the station still holds the last list, else the full list. Deactivated tokens go as `Blocked`.

### Pricing groups and tariffs

1. Pricing > Create Pricing Group. Mark one group as default.
2. Create Tariff: per kWh, per minute, per session, idle fee per minute, reservation fee per minute, tax rate.
3. Assign the group on a driver, fleet, station or site Pricing tab. Priority: driver, fleet, station, site, default group (`references/pricing-assignment.md`).

Rules that trip agents:

- Tax rate is a fraction from 0 to 1. Enter `0.0825` for 8.25%.
- Whether prices include tax depends on Settings > Company Info > **Tariff prices are entered** (`company.taxBasis`). Changing it does not convert existing prices (`references/pricing-tax.md`).
- Restriction priorities: default 0, time 10, day and time 20, date range 30, holiday 40, energy threshold 50.
- Energy-threshold tariffs bill only with split billing (`pricing.splitBillingEnabled`, `references/pricing-split-billing.md`).
- A tariff referenced by any session cannot be deleted (`409 TARIFF_IN_USE`). Tariffs have no currency: the company currency applies.

Confirm: the group Schedule tab, and the station Pricing tab or `GET /v1/stations/<id>/active-tariff`.

### Other pages (`references/more-workflows.md`)

Read that file for smart charging, load management, users, settings, invoices, payments, maintenance, reservations, Local Controllers, notifications, roaming, reports, firmware, configuration templates, refunds, support cases, AI and SIMs.

## References

Generated from the website docs, `references/index.md` included. Never edit them. The first line of each page is its live URL: link it when you answer. Only `references/more-workflows.md` is hand-written and edited here.
