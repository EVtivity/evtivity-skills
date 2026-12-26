---
name: evtivity-local-controller
description: "Run the EVtivity Local Controller, a site gateway for OCPP 1.6, 2.0.1 and 2.1 stations: install, register, members, certificates, outages, held messages, updates, power sharing, Universal mode with any CSMS, and other vendors' controllers. Use for a site gateway or offline charging. Not for a station without a gateway (evtivity-troubleshoot)."
license: MIT
compatibility: Universal mode needs no EVtivity CSMS. EVtivity mode needs a running EVtivity CSMS with Local Controllers turned on.
metadata:
  evtivity-version: "0.1.57"
  evtivity-release: "v0.1.57-beta.1"
  evtivity-commit: "4a9c51b3cbf90e187bdc4656dc3d460d890168a1"
---

# EVtivity Local Controller

A gateway at the charging site between the stations and the CSMS. It keeps stations charging while the CSMS is not reachable and shares the site's power.

Not for: load management by the CSMS itself (use evtivity-energy), a station that connects without a gateway (use evtivity-troubleshoot), the Local Controller conformance cases (use evtivity-conformance).

## Choose the mode first

| Situation | File |
|---|---|
| EVtivity Local Controller, managed by the EVtivity CSMS | `references/workflow-evtivity-mode.md` |
| EVtivity Local Controller in front of any OCPP CSMS, set up on its own admin page | `references/workflow-universal-mode.md` |
| Another vendor's controller on the EVtivity CSMS | `references/workflow-other-vendors.md` |

The modes compared: `references/local-controller-how-it-works.md`. Hardware: `references/local-controller-hardware.md`.

## Safety rules

Ask the user before any of these, and say which stations are affected:

- Restarting, updating or replacing a controller, and changing its functions: every station behind it is affected.
- Moving stations on or off a controller, delegating a panel, or changing panel and circuit ratings. Enter the real ratings.
- Deleting refused or held messages. A deleted message never reaches the CSMS, so a session can stay unbilled.
- Uploading or replacing certificates. Stations that do not trust the new one can no longer connect.
- Creating a setup code for a controller that runs: when the code is used, the controller gets a new password and a running one is disconnected.
- Never print the admin password, setup codes, station passwords or private keys.

## What happens in an outage

- During an outage the controller stores messages with every function, `Proxy` too. `Proxy` alone answers no RFID card. A new Universal mode controller starts with `AuthorizationCache`, so cards the CSMS accepted at the site keep working. A full store drops some meter updates, never the start or end of a transaction (`references/local-controller-offline.md`, `references/local-controller-storage.md`).

## Find the page

| Task | Reference | Dashboard page | Permission |
|---|---|---|---|
| Turn on Local Controllers | `references/local-controller-turn-on.md` | Settings > Integrations & Features > Station | `settings.system:write` |
| Local Controller CA, signing | `references/local-controller-ca.md`, `references/local-controller-sign-certificate.md` | Settings > Station, controller > Details | `settings.system:write` all sites, sign `certificates:write` |
| Register a controller, Clear Flag, functions, password | `references/local-controller-register.md`, `references/local-controller-manage.md` | Local Controllers | `stations:write` (+ `certificates:write` with a CA) |
| Members, Connect Through Local Controller, Connect Directly | `references/local-controller-members.md` | Controller > Members, Station | `stations:write`, `settings.stationConfig:write` |
| Delegated panel | `references/local-controller-delegate-panel.md` | Controller > Load Management | `loadManagement:write`, `stations:write` |
| Controller offline, held messages, faults | `references/local-controller-offline.md`, `references/local-controller-held-messages.md`, `references/local-controller-troubleshooting.md` | Controller > Details | `stations:write` |
| Serve From Local Controller, Update Controller | `references/local-controller-firmware.md`, `references/local-controller-update.md` | Firmware Campaign, controller > Details | `settings.firmware:write` |
| Connect a new controller with a one-time setup code | `references/local-controller-setup-code.md` | Controller > Details > Installation | `stations:write`, `settings.stationConfig:write` |
| Gateway setup, test without a charger | `references/local-controller-gateway.md`, `references/local-controller-try.md` | Gateway | None |
| Universal mode (any CSMS): start, stations | `references/local-controller-universal-start.md`, `references/local-controller-universal-stations.md` | Controller admin page | None |
| EVtivity mode, other vendors | `references/local-controller-evtivity-mode.md`, `references/local-controller-other-vendors.md` | Local Controllers | `stations:write` |

Something fails: `references/local-controller-troubleshooting.md`. A refused client certificate, commands held back or a station counted at its full rating: evtivity-troubleshoot has step by step fixes.

## References

Generated from the website docs. Never edit them. The first line of each page is its live URL: link it when you answer. To find a page this file does not name, open `references/index.md` (one line per page: file, title, description).

The `references/workflow-*.md` files are hand-written: they hold the steps of this skill and are edited here.
