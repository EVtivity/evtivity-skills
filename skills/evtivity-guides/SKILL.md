---
name: evtivity-guides
description: "EVtivity how-to guides: onboard a station, station lifecycle, session monitoring, RFID cards, reservations, charging profiles, notifications, display messages, users and audit, white-labeling, fix stuck sessions and SuspendedEV, EVSEs and site setups. Use for an end-to-end procedure. Not for one dashboard page in detail (evtivity-csms)."
license: MIT
metadata:
  evtivity-version: "0.1.56"
  evtivity-release: "v0.1.56"
  evtivity-commit: "bc9e5310c4eb12cc5b2128bdbdd870575f4036d4"
  evtivity-docs-section: guides
---

# EVtivity operator guides

Not for: field-by-field detail of one dashboard page (use evtivity-csms), payment providers (use evtivity-integrations), a stack that fails or a station that cannot connect at all (use evtivity-troubleshoot), OCTT and raw OCPP command testing (use evtivity-conformance).

Each workflow file gives the steps and names its pages. The website docs are the source of truth: read the page before you act on details this file does not state.

## Conventions for API calls

Set `EVTIVITY_API` (Docker Compose: `http://localhost:7102`) and `EVTIVITY_TOKEN` (an API key, see evtivity-api). Every call below sends `-H "Authorization: Bearer $EVTIVITY_TOKEN" -H 'Content-Type: application/json'` (shown as `...`).

- Detail routes take prefixed IDs (`sta_...`, `sit_...`). OCPP command routes (`/v1/ocpp/commands/v16/`, `/v1/ocpp/commands/v21/`) take the station's OCPP identity (`CS-001`) and need `stations:write`.
- Errors are `{ "error", "code" }`. Branch on `code`. A command to an offline station is queued: 202 with `code: COMMAND_QUEUED`, delivered on reconnect.

## Safety stops

Ask the user before any of these, and say what drivers will notice:

- Rejecting, blocking or deleting a station (delete blocks it), deleting an EVSE or connector.
- Disabling a station, stopping an active session, clearing all charging profiles, pushing a smart charging profile to many stations.
- Deactivating or deleting a token, deactivating a driver (cascades to all of the driver's tokens).
- Cancelling a reservation with a fee (`chargeCancellationFee: true`).
- Pushing a configuration template, enabling OCPP event webhooks to external URLs.
- Changing a user's role, permissions or site access, creating or revoking API keys.
- Changing branding, domains, SMTP, Twilio, currency or tax settings on a live network.

## Workflows

Open the file for the task. Read only the ones you need.

| Task | File |
|---|---|
| Onboard a station, one or many (API, CSV) | `references/workflow-onboard-station.md` |
| Station status, approve, disable, lifecycle | `references/workflow-run-stations.md` |
| Monitor sessions, session cost | `references/workflow-monitor-sessions.md` |
| Register and manage RFID cards | `references/workflow-rfid-cards.md` |
| Reservations and how they end | `references/workflow-reservations.md` |
| Charging profiles and schedules | `references/workflow-smart-charging.md` |
| Driver and operator notifications | `references/workflow-notifications.md` |
| Messages on the station screen | `references/workflow-display-messages.md` |
| Users, roles, audit log | `references/workflow-users-and-audit.md` |
| White-label: logo, colors, domains, driver portal | `references/workflow-branding.md` |
| Session does not end or was not billed, connector status stuck, SuspendedEV, no power | `references/workflow-field-troubleshooting.md` |
| Send OCPP commands to test a station | `references/workflow-ocpp-testing.md` |
| How drivers start and pay | `references/workflow-drivers-start-and-pay.md` |
| EVSEs, connectors, electrical site setups | `references/workflow-evses-and-site-setups.md` |
| Set up a fleet manager | `references/workflow-fleet-managers.md` |

## References

Generated from the website docs. Never edit them. The first line of each page is its live URL: link it when you answer. To find a page this file does not name, open `references/index.md` (one line per page: file, title, description).

The `references/workflow-*.md` files are hand-written: they hold the steps of this skill and are edited here.
