# Approve, disable and run stations

Part of the evtivity-csms skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/station-status.md`, `references/station-disable.md`, `references/station-lifecycle.md`.

## Approve, block and availability

- New stations start `pending`: they connect but cannot charge. When **Require approval for new stations** is off (Settings > Integrations & Features > OCPP), stations are auto-accepted.
- **Approve** sets `accepted`. **Reject** sets `blocked` and drops the connection. **Unblock** returns it to `pending`. **Block Station** closes the connection and keeps the history (409 `STATION_HAS_ACTIVE_SESSION` while a session runs). **Delete** removes only a station that never connected and has no records (409 `STATION_HAS_RECORDS` otherwise): block that one instead (`references/station-disable.md`).
- **Disable Station** sends ChangeAvailability(Inoperative). Running sessions continue. It survives reboots until **Enable Station**, which also clears a failed firmware install.
- API: `POST /v1/stations/<id>/approve`, `PATCH /v1/stations/<id>` with `{"availability":"unavailable"}` or `"available"` (`faulted` is computed and rejected with 400). Read `statusReason` and `reportedStatus` to learn why a station is unavailable or faulted.
- A critical security event auto-disables a station when `security.autoDisableOnCritical` is on (default). Commands to an offline station return `202 COMMAND_QUEUED` and run on reconnect.
- Lowering the profile of an online station is refused.

```bash
curl -s "$EVTIVITY_API/v1/stations?onboardingStatus=pending" "${auth[@]}"
curl -s -X POST "$EVTIVITY_API/v1/stations/<id>/approve" "${auth[@]}"
```

Confirm: `onboardingStatus` is `accepted` in `GET /v1/stations/<id>`.

## Read the state

- Read status: `GET /v1/stations/{id}` returns `statusReason` and `reportedStatus`. `GET /v1/stations/{id}/connectors` lists EVSEs and connectors.
- Availability, first match wins: operator or security disable (unavailable), failed firmware or any fault (faulted), firmware installing or station-reported unavailable (unavailable), else available. A reboot does not clear a disable or a failed install.
- One station out of service with no end time: `PATCH /v1/stations/{id}` with `{"availability":"unavailable"}` (ChangeAvailability Inoperative). Running sessions continue. Back: `"available"`. Planned site windows: `references/workflow-maintenance.md`.
- Read configuration: `POST /v1/stations/{id}/configurations/refresh` (GetBaseReport on 2.1, GetConfiguration on 1.6).
- Interpret a state: 2.1 `occupied` alone does not mean energy flows. Read the chargingState-derived value (`charging`, `ev_connected`, `suspended_ev`, `idle`). After a stop, 2.1 stays `occupied`/`ev_connected` and 1.6 stays `finishing` until unplug.
