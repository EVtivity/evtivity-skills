# Stuck session, unbilled session, stale connector, no power

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/session-does-not-end.md`, `references/session-not-billed.md`, `references/connector-status-stuck.md`, `references/session-without-power.md`.

If the platform itself is down, go back to the symptoms in `SKILL.md`.

| Symptom | Action | API |
|---|---|---|
| Session stays active after unplug, new starts get 409 `EVSE_IN_USE` | Connectors tab > Stop active session (confirm first) | `POST /v1/stations/{id}/evses/{evseId}/stop-active-session` |
| Session `faulted` with stopped reason `EndRequestFailed`, operators got a Session End Failed alert, driver not charged | Session detail > Billing > Bill session (confirm first). Manual billing if it cannot be charged | `POST /v1/sessions/{id}/rebill` |
| Connector badge stale | Connectors tab > Refresh connector status | `POST /v1/stations/{id}/evses/{evseId}/refresh-status` |
| Session starts, no power, `SuspendedEV` | Refresh profiles, view composite schedule, clear the low profile, ask the driver to replug | `POST /v1/stations/{id}/charging-profiles/refresh`, `.../composite`, `.../clear` |

For `SuspendedEV`: first look for a charging profile or load allocation below about 6 A. With none, check the vehicle with the checklist in `references/ev-charging-behaviors.md` (car-side schedule, SoC limit, cold battery, 12 V battery, cable not latched) and the brand notes in `references/ev-behaviors-by-brand.md`.
