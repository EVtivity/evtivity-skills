---
name: evtivity-csms
description: "Operate the EVtivity dashboard: onboard stations, sites, sessions, drivers, RFID cards, fleets, reservations, notifications, station messages, maintenance, firmware, roaming, certificates, SIMs, reports, AI, users, roles, settings, branding. Not for prices and payments (evtivity-billing) or power limits (evtivity-energy)."
license: MIT
metadata:
  evtivity-version: "0.1.57"
  evtivity-release: "v0.1.57-beta.2"
  evtivity-commit: "fb0a24d3a88257d522e9ad9e2ebea73ad7f7a47d"
  evtivity-docs-section: csms
---

# EVtivity CSMS operator dashboard

Not for: prices, payments, invoices and finance (use evtivity-billing), load management and charging profiles (use evtivity-energy), a site gateway (use evtivity-local-controller), webhooks, MCP and SIM provider setup (use evtivity-integrations), scripts and the route catalog (use evtivity-api), a broken stack or a stuck session (use evtivity-troubleshoot).

Every dashboard action calls the REST API, so each workflow also works with curl. The references are the source of truth.

## Confirm before you act

Ask the user before any destructive or customer-visible action, with what it affects:

- Deletes of any kind (sites, tokens, tariffs, pricing groups, CA certificates, partners, templates, API keys). Delete works only for a station that never connected, for every other one use Block Station.
- Saving a site layout over one another user drew. Turning dynamic QR codes on or off for many stations.
- Deactivating a driver or token, rejecting or blocking a station, disabling a station.
- Maintenance windows, above all with the Stop gracefully policy (it stops live sessions and cancels reservations).
- OCPP Reset, ChangeAvailability, ClearCache, UnlockConnector, remote stop, SIM Reset Network, Detach SIM, Deactivate SIM, Delete SIM.
- Starting a firmware campaign. Pushing configuration templates, charging profiles or a local auth list.
- Turning free vend on or off at a site.
- Publishing a site or tariff to OCPI partners, registering a partner, approving a role of a partner, suspending or disconnecting it, crediting, reissuing or closing a CDR.
- Role, permission and site access changes. Revoking an API key (permanent).
- Refunds, cancellation fees, and changes to currency, tax basis or price display.
- Bill session (charges the saved card or prepaid balance). Stopping an active session.
- Deleting an EVSE or connector. Changing branding, domains, SMTP, Twilio, currency or tax settings on a live network.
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

Path `{id}` values are internal ids from list responses (for a station, `id`, not the OCPP `stationId`). Lists return `{ data, total }` with `page` and `limit`. A `write` permission includes `read`. Errors return `{ error, code }`: branch on `code`. OCPP command routes (`/v1/ocpp/commands/v16/`, `/v1/ocpp/commands/v21/`) take the OCPP identity and need `stations:write`. A command to an offline station is queued (202 `COMMAND_QUEUED`) and delivered on reconnect.

## Router

1. Grep the task in `references/router.md`: each row names the pages, the place in the dashboard and the permission. Example: `grep -iE 'user|permission' references/router.md`. Use the words of the task and a synonym, both files are large.
2. No row fits: grep `references/index.md` (one line per page: file, title, description), for example `grep -i carbon references/index.md`.
3. For steps, API calls and the rules that trip agents, open the workflow file below.


Default roles: admin has all permissions, operator has operational read and write without settings or `users:write`, viewer is read only, fleet_manager is a fleet user, finance_manager holds only invoices, credit notes, payments, reports and a few reads, always all sites (`references/users.md`, every permission: `references/user-permissions.md`).

## Workflows

| Task | File |
|---|---|
| Create a site, onboard one or many stations | `references/workflow-onboard-station.md` |
| Approve, block, disable stations, read their state | `references/workflow-run-stations.md` |
| Monitor sessions, session cost, idle | `references/workflow-monitor-sessions.md` |
| Drivers, RFID cards, fleets, fleet managers, local auth list | `references/workflow-drivers-and-fleets.md` |
| Draw the site layout, floor plan, dynamic QR codes for many stations | `references/workflow-layout-and-qr-codes.md` |
| How drivers start and pay | `references/workflow-drivers-start-and-pay.md` |
| Reservations | `references/workflow-reservations.md` |
| Notifications, station display messages | `references/workflow-messages.md` |
| White-label: logo, colors, domains, driver portal | `references/workflow-branding.md` |
| Users, roles, settings, audit log | `references/workflow-users-and-settings.md` |
| Maintenance windows | `references/workflow-maintenance.md` |
| Firmware campaigns, configuration templates | `references/workflow-firmware.md` |
| Roaming (OCPI), certificates, Plug and Charge, reports, NEVI | `references/workflow-roaming-certificates-reports.md` |
| EVSEs, connectors, electrical site setups | `references/workflow-evses-and-site-setups.md` |
| Free vend, refunds and Bill session, access logs, support cases, AI, conformance runs, SIMs | `references/workflow-other-pages.md` |

## References

Generated from the website docs, `references/index.md` included. Never edit them. The first line of each page is its live URL: link it when you answer. Only `references/router.md` and the `references/workflow-*.md` files are hand-written and edited here.
