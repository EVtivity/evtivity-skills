# Station display messages

Part of the evtivity-guides skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/station-message-templates.md`, `references/evtivity-station-screens.md`.

1. Turn on `stationMessage.enabled` (Settings > Integrations & Features > Messages). Set language, brand line, pricing format and refresh interval. A site can override the language.
2. Edit the eight state templates per language (`available`, `occupied`, `reserved`, `charging`, `suspended`, `discharging`, `faulted`, `unavailable`): `GET /v1/station-message-templates`, `PUT /v1/station-message-templates/{state}?language=en` with `{"body":"..."}`, preview with `POST /v1/station-message-templates/preview`, reset with `DELETE`.
3. Confirm: saving re-renders online stations within seconds. On a 2.1 station: `POST /v1/stations/{stationId}/display-messages/refresh`, then `GET /v1/stations/{stationId}/display-messages`. A slot counts as pushed only when the station answers `Accepted`, and every boot sends all slots again, so a station reboot fixes a stale screen.

2.1 uses slots 9000 to 9005. 1.6 gets only the Idle text as `DataTransfer` (`vendorId com.evtivity`, `messageId PricingDisplay`). A 1.6 station without that extension answers `UnknownVendorId`.
