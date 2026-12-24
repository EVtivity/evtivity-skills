# Run stations day to day

Part of the evtivity-guides skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/station-status.md`, `references/station-disable.md`, `references/station-lifecycle.md`.

- Read status: `GET /v1/stations/{id}` returns `statusReason` and `reportedStatus`. `GET /v1/stations/{id}/connectors` lists EVSEs and connectors.
- Availability, first match wins: operator or security disable (unavailable), failed firmware or any fault (faulted), firmware installing or station-reported unavailable (unavailable), else available. A reboot does not clear a disable or a failed install.
- One station out of service with no end time: `PATCH /v1/stations/{id}` with `{"availability":"unavailable"}` (ChangeAvailability Inoperative). Running sessions continue. Back: `"available"`. Planned site windows: maintenance (evtivity-csms).
- Read configuration: `POST /v1/stations/{id}/configurations/refresh` (GetBaseReport on 2.1, GetConfiguration on 1.6).
- Interpret a state: 2.1 `occupied` alone does not mean energy flows. Read the chargingState-derived value (`charging`, `ev_connected`, `suspended_ev`, `idle`). After a stop, 2.1 stays `occupied`/`ev_connected` and 1.6 stays `finishing` until unplug.
