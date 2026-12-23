---
name: evtivity-csms
description: "Operate the EVtivity dashboard: sites, stations, sessions, drivers, RFID tokens, fleets, pricing and tariffs, reservations, smart charging, load management, local controllers, roaming, invoices, finance, reports, users, roles, settings. Use for dashboard tasks. Not for payment provider setup (evtivity-integrations) or scripts (evtivity-api)."
license: MIT
metadata:
  evtivity-version: "0.1.55"
  evtivity-release: "v0.1.55"
  evtivity-commit: "1eb36b9658507c2cace14514b187cedaf58874d5"
  evtivity-docs-section: csms
---

# EVtivity CSMS operator dashboard

Not for: Stripe, Adyen or payment webhooks (use evtivity-integrations), scripts and the route catalog (use evtivity-api), end-to-end procedures such as onboarding a station (use evtivity-guides), a broken stack (use evtivity-troubleshoot).

Every dashboard action calls the REST API, so each workflow also works with curl. The references (website docs) are the source of truth. Do not guess.

## Confirm before you act

Ask the user before any destructive or customer-visible action, and say what it affects:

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

Never print secrets (API keys, station passwords, SMTP or provider credentials) unless the user asks for that value.

## API basics

Get an API key with the evtivity-api skill. The examples use:

```bash
export EVTIVITY_API=http://localhost:7102     # API base URL
export EVTIVITY_TOKEN=<api key or JWT>
auth=(-H "Authorization: Bearer $EVTIVITY_TOKEN" -H 'Content-Type: application/json')
```

Path `{id}` values are internal ids from list responses (for a station, `id`, not the OCPP `stationId`). Lists return `{ data, total }` with `page` and `limit`. A `write` permission includes `read`. Errors return `{ error, code }`.

## Router

Each row names the reference file for the page (page id `csms/<name>`).

| Task | Reference | Dashboard page | Permission |
|---|---|---|---|
| Network overview, revenue, layout (Customize), worker and cron job charts | `references/dashboard.md` | Dashboard | `dashboard:read` |
| Payment states, Dashboard finance cards, Finance Manager | `references/finance.md` | Dashboard (Finance) | `invoices:read`, all sites |
| Invoice list, Record Payment, Mark Paid, credit notes | `references/invoices.md` | Invoices | `invoices:read`, pay `payments:write`, credit `creditNotes:write` |
| Record, assign, release, refund, reverse payments | `references/payments.md` | Payments | `payments:write`, assign also `invoices:read` |
| Create and edit sites, rates, QR codes | `references/sites.md` | Sites > site | `sites:write` |
| Register, approve, enable stations | `references/stations.md` | Stations > station | `stations:write` |
| Station photos | `references/station-images.md` | Station > Images | `stations:write` |
| SIM status, signal, Reset Network | `references/station-connectivity.md` | Station > Connectivity | `stations:read`, Confirm SIM all sites |
| SIM records, CSV import, attach | `references/sims.md` | SIMs (`/sims`) | `sims:write`, import and attach all sites |
| Configuration templates and drift | `references/station-configurations.md` | Settings > Station Configurations | `settings.stationConfig:write` |
| OCPP 1.6 key reference | `references/station-configurations-ocpp16.md` | Station > Configurations | `stations:read` |
| OCPP 2.1 variable reference | `references/station-configurations-ocpp21.md` | Station > Configurations | `stations:read` |
| Firmware campaigns, signed firmware | `references/firmware-updates.md` | Settings > Firmware Campaign | `settings.firmware:write` |
| Charging profile templates | `references/smart-charging.md` | Settings > Smart Charging | `smartCharging:write` (tab: `settings.smartCharging:read`) |
| How load management works | `references/load-management-how-it-works.md` | Site > Load Mgmt | `loadManagement:read` |
| Panels, circuits, limit status | `references/load-management.md` | Site > Load Mgmt | `loadManagement:write` |
| Sharing, pausing and resuming charging, idle points | `references/load-management-sharing.md` | Site > Load Mgmt | `loadManagement:read` |
| Limit methods, Charging Limit Check | `references/load-management-limit-methods.md` | Site > Load Mgmt > station | `loadManagement:write` |
| Depot departures, charging plans, readiness | `references/route-aware-charging.md` | Fleets > fleet, Site > Fleet Readiness | `fleets:write`, plan `loadManagement:read` |
| Charge without ID or payment | `references/free-vend.md` | Site > Free Vend | `sites:write` |
| Local Controllers: when, switch | `references/local-controllers.md` | Settings > Integrations & Features > Station | `settings.system:write` |
| Local Controller CA, signing, certificates | `references/local-controller-certificates.md` | Settings > Station, controller > Details | `settings.system:write` all sites, sign `certificates:write` |
| Register a controller, tabs, Clear Flag, password | `references/local-controller-register.md` | Local Controllers | `stations:write` (+ `certificates:write` with a CA) |
| Members, Connect Through Local Controller, Connect Directly | `references/local-controller-members.md` | Controller > Members, Station | `stations:write`, `settings.stationConfig:write` |
| Delegated panel, local power sharing | `references/local-controller-power-sharing.md` | Controller > Load Management | `loadManagement:write`, `stations:write` |
| Controller offline, held messages, alerts | `references/local-controller-offline.md` | Controller > Details | `stations:write` |
| Serve From Local Controller, Update Controller | `references/local-controller-firmware.md` | Firmware Campaign, controller > Details | `settings.firmware:write` |
| Protect the controller, stolen gateway | `references/local-controller-site-security.md` | Site network | None |
| Controller setup: files, keys, start, test without a charger | `references/local-controller-gateway.md`, `references/local-controller-try.md` | Gateway | None |
| How it works, Universal mode, hardware, other vendors | `references/local-controller-how-it-works.md`, `references/local-controller-universal-mode.md`, `references/local-controller-hardware.md`, `references/local-controller-other-vendors.md` | Controller admin page | `stations:write` |
| Offline token list on a station | `references/local-auth-list.md` | Station > Local Auth List | `stations:write` |
| Station screen messages | `references/display-messages.md` | Station > Display Messages | `stations:write` |
| Planned maintenance windows | `references/maintenance.md` | Site > Maintenance | `maintenance:write` |
| Session status, cost, refunds, Bill session | `references/sessions.md` | Sessions > session | `sessions:read`, refunds `payments:write`, Bill session `sessions:write` + `payments:write` |
| Driver accounts, invite, invoices, avatar | `references/drivers.md` | Drivers > driver | `drivers:write` |
| Terms, privacy and own legal documents, versions, driver answers | `references/legal-documents.md` | Settings > Legal Documents, Drivers > driver > Legal | `legalDocuments:write` |
| RFID cards and app tokens | `references/tokens.md` | Tokens | `tokens:write`, link to a driver also `drivers:write` |
| Charge by plugging in (vehicle id) | `references/autocharge.md` | Settings > Integrations & Features > Autocharge, Site > Details | `settings.integrations:write`, site `sites:write` |
| Fleets and bulk reservations | `references/fleets.md` | Fleets > fleet | `fleets:write`, `reservations:write` |
| Pricing groups, tariffs, holidays | `references/pricing.md` | Pricing | `pricing:write` |
| Invoice templates, letterhead, preview, assignment | `references/invoice-templates.md` | Settings > Payment > Invoices > Invoice Templates | `settings.invoiceTemplates:write` |
| Invoice and credit note number patterns | `references/invoice-numbering.md` | Invoice template > Invoice Numbering | `settings.invoiceTemplates:write` |
| Line table columns, Description, custom column | `references/invoice-line-table.md` | Invoice template > Line Table Columns | `settings.invoiceTemplates:write` |
| Per-country invoice rules, checklist, exemption note | `references/invoice-rules.md` | Invoice template, Settings > Company (country) | `settings.invoiceTemplates:write` |
| E-invoices, fleet format, Peppol endpoint, reverse charge | `references/e-invoicing.md` | Fleets > fleet > Billing Profile, invoice page | `fleets:write`, download `invoices:read` |
| Reservations and fees | `references/reservations.md` | Reservations | `reservations:write` |
| OCPI partners, locations, CDRs | `references/roaming.md` | Roaming | `roaming:write` |
| Plug and Charge and Mutual TLS PKI | `references/certificates.md` | Certificates | `certificates:write` |
| Notification templates and history | `references/notifications.md` | Notifications | `notifications:write` |
| Financial, energy, sustainability reports, finance exports | `references/reports.md` | Reports | `reports:read`, generate `reports:write` |
| NEVI uptime and excluded downtime | `references/nevi-compliance.md` | Reports | `reports:write` |
| Driver support tickets | `references/support-cases.md` | Support Cases | `support:write` |
| Operator users, roles, site access | `references/users.md` | Users | `users:write` |
| Own avatar, password, MFA, passkeys | `references/profile.md` | Profile | any user |
| System configuration, API keys | `references/settings.md` | Settings > tab | `settings.<tab>:write` |
| Request and worker logs | `references/access-logs.md` | Access Logs | `logs:read` |
| OCTT conformance runs | `references/conformance-testing.md` | Settings > Conformance | `conformance:write` |
| Ask AI, Explain a record | `references/ai-assistant.md` | AI button, Explain | `aiAssistant:write` |
| Automatic insights, scope, insight actions | `references/ai-insights.md` | AI Insights | `aiInsights:write` |
| Background AI workers | `references/ai-workers.md` | Settings > AI | `settings.ai:write` |
| AI tokens and budgets | `references/ai-usage.md` | Settings > AI > Usage | `aiUsage:read` |

Default roles: admin has all permissions, operator has operational read and write without settings or `users:write`, viewer is read only, fleet_manager is a fleet user, finance_manager holds only invoices, credit notes, payments, reports and a few reads, always all sites (`references/users.md`). `references/settings.md` is long: grep it for the tab or setting key.

## Core workflows

### Create a site and a station (`references/sites.md`, `references/stations.md`)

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

### Approve, connectors and availability (`references/stations.md`)

- New stations start `pending`: they connect but cannot charge. When **Require approval for new stations** is off (Settings > Integrations & Features > OCPP), stations are auto-accepted.
- **Approve** sets `accepted`. **Reject** sets `blocked` and drops the connection. **Unblock** returns it to `pending`. Delete never removes a station: it blocks it and keeps history.
- **Disable Station** sends ChangeAvailability(Inoperative). Running sessions continue. It survives reboots until **Enable Station**, which also clears a failed firmware install.
- API: `POST /v1/stations/<id>/approve`, `PATCH /v1/stations/<id>` with `{"availability":"unavailable"}` or `"available"` (`faulted` is computed and rejected with 400). Read `statusReason` and `reportedStatus` to learn why a station is unavailable or faulted.
- A critical security event auto-disables a station when `security.autoDisableOnCritical` is on (default). Commands to an offline station return `202 COMMAND_QUEUED` and run on reconnect.
- Security profiles and how to change one: `references/security-profiles.md`, `references/security-profile-change.md`. Lowering the profile of an online station is refused.

```bash
curl -s "$EVTIVITY_API/v1/stations?onboardingStatus=pending" "${auth[@]}"
curl -s -X POST "$EVTIVITY_API/v1/stations/<id>/approve" "${auth[@]}"
```

Confirm: `onboardingStatus` is `accepted` in `GET /v1/stations/<id>`.

### Drivers, tokens and fleets (`references/drivers.md`, `references/tokens.md`, `references/fleets.md`, `references/local-auth-list.md`)

- Drivers > Create Driver (name, email, phone, language). Emails are unique, case-insensitive (`409 DUPLICATE_EMAIL`).
- **Invite to Driver Portal** sends a one-time link valid for 7 days (`POST /v1/drivers/<id>/portal-invite`). `GET /v1/drivers/<id>` shows `portalAccess.status`.
- Deactivating or deleting a driver deactivates all its tokens. Reactivation does not reactivate tokens. **Generate Invoice** groups completed, uninvoiced sessions for a date range.
- Tokens > Create Token: driver, type, value (RFID UID, 4 to 20 characters). Toggle inactive to block a card. A hard delete fails with `409 TOKEN_IN_USE` during a session. A card runs one session at a time by default, set more with Sessions at Once per RFID Card (Settings > Integrations & Features > RFID Cards) or Sessions at Once on the token; prepaid cards always 1; a start past the limit gets `ConcurrentTx` (references/tokens.md, "Sessions at Once").
- The Authorize Log tab explains rejected cards (blocked, expired, concurrent_tx, no_credit).
- Fleets > Create Fleet, then add drivers and a pricing group. A driver in several fleets gets the oldest membership's pricing. Bulk Reservations reserve one connector per station. Failed slots do not roll back the rest.
- Local auth list: add and remove tokens (database only), then push. Every push sends the full list. Deactivated tokens go as `Blocked`.

### Pricing groups and tariffs (`references/pricing.md`)

1. Pricing > Create Pricing Group. Mark one group as default.
2. Create Tariff: per kWh, per minute, per session, idle fee per minute, reservation fee per minute, tax rate.
3. Assign the group on a driver, fleet, station or site Pricing tab. Priority: driver, fleet, station, site, default group.

Rules that trip agents:

- Tax rate is a fraction from 0 to 1. Enter `0.0825` for 8.25%.
- Whether prices include tax depends on Settings > Company Info > **Tariff prices are entered** (`company.taxBasis`). Changing it does not convert existing prices.
- Restriction priorities: default 0, time 10, day and time 20, date range 30, holiday 40, energy threshold 50.
- Energy-threshold tariffs bill only with split billing (`pricing.splitBillingEnabled`).
- A tariff referenced by any session cannot be deleted (`409 TARIFF_IN_USE`). Tariffs have no currency: the company currency applies.

Confirm: the group Schedule tab, and the station Pricing tab or `GET /v1/stations/<id>/active-tariff`.

### Smart charging and load management (`references/smart-charging.md`, `references/load-management-how-it-works.md`, `references/load-management.md`, `references/load-management-sharing.md`, `references/load-management-limit-methods.md`)

- Smart charging: Settings > Smart Charging > Create. Pick a purpose, Absolute or Recurring, stack level, periods and a target filter. Check **Matching Stations**, then **Push to Stations**.
- Load management: Site > Load Mgmt. Add panels and circuits, assign stations to circuits, add unmanaged loads. Toggle **Enable Load Management**, pick Equal Share or Priority Based (1 to 10, default 5). Stations without a circuit are not managed.

Confirm: push history per station (Accepted, Rejected, Failed), the Load Mgmt power bar and allocation history, Station > Charging Profiles > View Composite Schedule.

### Users and settings (`references/users.md`, `references/settings.md`)

- Users > Create User: first and last name, email, mobile, role. The user gets an invitation email to set a password. Role defaults are copied, then edit on the Permissions tab.
- New users see nothing until you grant **All sites** or specific sites under Site Access. Drivers, tokens, fleets, pricing, settings and roaming are not filtered by site access.
- Settings tab permissions: Company Info, Marketing, Content, Sustainability `settings.system`; Notification `settings.notification`; Payment `settings.payment` (provider actions also `payments:write`); Integrations & Features `settings.integrations`; Security `settings.security`; API Keys `settings.apiKeys`.
- Changing the company currency does not relabel past records. API keys show the token once. Revoking is permanent.

### Invoices and payments (`references/finance.md`, `references/invoices.md`, `references/payments.md`)

- An issued invoice never changes: correct it with **Issue Credit Note** (full credit only), which releases its payments.
- Money moves only through recorded payments. An overpayment leaves money to assign; release an allocation to move money between invoices, record a refund for money paid back outside EVtivity, reverse a payment entered by mistake. Changes are permanent and audited: confirm amounts with the user first.
- Every ledger write takes a `requestId` (UUID): reuse the same id when you retry, so the money is recorded once. Payments of method `provider` (card captures) are refused by hand with `PROVIDER_PAYMENT_LOCKED`.

### Other pages (`references/more-workflows.md`)

Maintenance windows, reservations, Local Controllers, notifications and display messages, roaming, Plug and Charge, reports and NEVI, firmware campaigns, configuration templates, free vend, sessions and refunds (Bill session), access logs, support cases, AI, conformance testing and SIMs: read that file, then the page reference from the Router.

## References

The page references are generated from the website docs. Never edit them. The first line of each file is the live page URL: link it when you answer. Every page of this section is listed once in the Router table above. `references/more-workflows.md` is not generated: it holds the workflows moved out of this file and is edited here.
