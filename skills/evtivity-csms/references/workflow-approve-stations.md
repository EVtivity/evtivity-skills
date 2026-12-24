# Approve, connectors and availability

Part of the evtivity-csms skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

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
