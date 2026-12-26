---
name: evtivity-energy
description: "EVtivity power control: load management with panels, circuits, transformers, battery and solar, sharing and pausing, Charging Limit Check, smart charging profiles and schedules, fleet departures, bus depot systems, how EVs behave. Use to limit or share site power, schedule charging or explain a low or zero limit. Not for tariffs (evtivity-billing)."
license: MIT
metadata:
  evtivity-version: "0.1.57"
  evtivity-release: "v0.1.57-beta.1"
  evtivity-commit: "4a9c51b3cbf90e187bdc4656dc3d460d890168a1"
---

# EVtivity energy and load management

Not for: tariffs and prices (use evtivity-billing), creating stations and connectors (use evtivity-csms), a panel handed to a site gateway (use evtivity-local-controller).

The website docs are the source of truth. Read the page for a step before you act on it.

## Safety rules

- Ask before pushing load management or charging profile changes to live stations. They cap the power drivers get.
- Ask before you turn load management on or off, change a breaker, panel, circuit or transformer rating, or apply a limit method. Enter the real electrical ratings: the limits protect the installation. Never raise a rating to get more power.
- Ask before you clear charging profiles. Clear All also removes factory and locally set ones.
- Show the matching stations before you push a charging profile template.

## API basics

```bash
export EVTIVITY_API=http://localhost:7102      # Docker Compose default
export EVTIVITY_TOKEN=<API key>                  # see evtivity-api, keep it out of logs
auth=(-H "Authorization: Bearer $EVTIVITY_TOKEN" -H 'Content-Type: application/json')
```

Path `{id}` values are internal ids from list responses (`sta_...`, `sit_...`), not the OCPP identity. Errors return `{ error, code }`: branch on `code`.

Load management of a site: `GET`, `PUT /v1/sites/{id}/load-management` (`loadManagement:read`, `loadManagement:write`). Charging profiles need `smartCharging:write`.

## Open the file for the task

| Task | File |
|---|---|
| Panels, circuits, strategy, priority, turn it on, carbon region | `references/workflow-load-management.md` |
| Charging profile templates, schedules, one station | `references/workflow-smart-charging.md` |
| Bus depot systems | `references/workflow-bus-depots.md` |

## In the dashboard

| Task | Reference | Dashboard page | Permission |
|---|---|---|---|
| Charging profile templates | `references/smart-charging-templates.md`, `references/smart-charging-schedules.md` | Settings > Smart Charging | `smartCharging:write` (tab: `settings.smartCharging:read`) |
| Charging profiles of one station | `references/smart-charging-stations.md` | Station > Smart Charging | `smartCharging:write` |
| How load management shares and pauses | `references/load-management-how-it-works.md`, `references/load-management-sharing.md` | Site > Load Mgmt | `loadManagement:read` |
| Set up panels, circuits, strategy | `references/load-management-setup.md`, `references/load-management-stations.md` | Site > Load Mgmt | `loadManagement:write` |
| Allocation, limit status of a station | `references/load-management-monitor.md`, `references/load-management-station-status.md` | Site > Load Mgmt | `loadManagement:read` |
| A station draws more than its limit (Above Its Limit), No Power Left for Charging | `references/load-management-station-status.md`, `references/load-management-monitor.md` | Site > Load Mgmt | `loadManagement:read` |
| DC chargers, safety margin, Continuous Load (%) | `references/load-management-capacity.md` | Site > Load Mgmt > panel | `loadManagement:write` |
| Limit methods, test a station | `references/load-management-limit-methods.md`, `references/load-management-limit-check.md` | Site > Load Mgmt > station | `loadManagement:write` |
| Depot departures, readiness | `references/route-aware-setup.md`, `references/route-aware-readiness.md` | Fleets > fleet, Site > Fleet Readiness | `fleets:write`, plan `loadManagement:read` |

## References

Generated from the website docs. Never edit them. The first line of each page is its live URL: link it when you answer. To find a page this file does not name, open `references/index.md` (one line per page: file, title, description).

The `references/workflow-*.md` files are hand-written: they hold the steps of this skill and are edited here.
