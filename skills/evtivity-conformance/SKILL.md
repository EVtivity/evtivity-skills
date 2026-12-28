---
name: evtivity-conformance
description: "Test OCPP on EVtivity: send OCPP 1.6, 2.0.1 or 2.1 commands such as TriggerMessage, Reset or RequestStartTransaction and read the result, message and security logs, OCTT conformance tests and published results, 1.6 vs 2.1 differences. Not for simulated stations (evtivity-simulator) or a station that cannot connect (evtivity-troubleshoot)."
license: MIT
compatibility: API examples use curl and jq against a running EVtivity API (default http://localhost:7102 with Docker Compose). Command-line conformance runs need a CSMS source checkout with Node.js.
metadata:
  evtivity-version: "0.1.57"
  evtivity-release: "v0.1.57-beta.2"
  evtivity-commit: "fb0a24d3a88257d522e9ad9e2ebea73ad7f7a47d"
  evtivity-docs-section: conformance
---

# EVtivity OCPP and conformance testing

Not for: creating simulated stations or driving test sessions (use evtivity-simulator), a station that cannot connect (use evtivity-troubleshoot), API keys and the route catalog (use evtivity-api).

EVtivity speaks OCPP 1.6, 2.0.1 and 2.1 on one WebSocket server. The OCTT CSMS suites cover OCPP 2.1, 2.0.1 and 1.6. The charging station suites cover OCPP 2.1 and 1.6. An OCPP 2.0.1 station gets only the commands and values OCPP 2.0.1 defines; anything else answers 400 `OCPP_VERSION_MISMATCH` and nothing is sent. You test it two ways:

- Manual: send single OCPP commands to a station and read the answer and the message log.
- Automated: run the built-in OCTT conformance runner, which follows the Open Charge Alliance OCTT test cases. Its results are not an OCA certification.

The EVtivity Local Controller has its own suite, for the OCA note "Local Controllers in OCPP 2.x". It lives in the controller repository, not in the CSMS. Start at `references/local-controller-overview.md`. Never state a pass count unless `references/local-controller-evtivity-mode.md` or `references/local-controller-universal-mode.md` shows results of a release. A requirement can be **Partly met**: `references/local-controller-requirements.md` gives each reason.

The OCTT result references are large (hundreds of test cases). Grep them for a test case or module instead of reading them whole, for example `grep -n 'TC_E_04' references/csms-ocpp21.md` or `grep -n -i 'not applicable' references/charging-station-ocpp21.md`.

## 0. Before you start

```bash
export EVTIVITY_API=http://localhost:7102
export EVTIVITY_TOKEN=<64-hex API key>        # see evtivity-api
H=(-H "Authorization: Bearer $EVTIVITY_TOKEN" -H 'Content-Type: application/json')
```

Permissions: `stations:write` for OCPP commands, `stations:read` for logs, `conformance:read` and `conformance:write` for test runs.

Command routes take the OCPP identity (`stationId`, for example `CS-001`). Log and detail routes take the internal ID (`sta_...`).

```bash
curl -s "${H[@]}" "$EVTIVITY_API/v1/stations?search=CS-001" \
  | jq '.data[] | {id, stationId, ocppProtocol, isOnline, onboardingStatus, securityProfile}'
```

Use `v21` routes for `ocppProtocol: "ocpp2.1"` or `"ocpp2.0.1"` and `v16` routes for `"ocpp1.6"`. The wrong one answers 400 `OCPP_VERSION_MISMATCH`.

### Safety rules

- Ask the user before any command that disrupts a live station: `Reset`, `ChangeAvailability` to `Inoperative`, `UpdateFirmware` or `SignedUpdateFirmware`, `SetNetworkProfile`, `ClearChargingProfile`, `ClearCache`, `DeleteCertificate`, `RequestStopTransaction` or `RemoteStopTransaction` on a real driver's session, and `SendLocalList` with `updateType: "Full"`.
- A command to an offline station is queued, not dropped. It runs when the station reconnects, within the offline queue TTL (setting, default 24 hours). A queued Reset still resets the station later. Tell the user.
- Run conformance tests only against a development or test deployment. The runner writes test stations, tokens, a test driver, a temporary API key and settings while it runs (`references/run-tests.md`).

## 1. Send an OCPP command and read the result (`references/ocpp-commands.md`)

Dashboard: station detail, **OCPP Commands** tab. Quick actions cover the common commands. What each command does: `../evtivity-csms/references/ocpp-command-list.md`. The advanced section lists every command with a form built from the JSON schema, or a raw JSON payload. A yellow **Queued** badge means the station was offline.

API: `POST /v1/ocpp/commands/{v21|v16}/{Action}` with the OCPP request payload plus `stationId`. Payload schema: `GET /v1/ocpp/commands/v21/{action}/schema` (or `v16`).

```bash
curl -s "${H[@]}" "$EVTIVITY_API/v1/ocpp/commands/v21/TriggerMessage" \
  -d '{"stationId":"CS-001","requestedMessage":"StatusNotification","evse":{"id":1}}'
curl -s "${H[@]}" "$EVTIVITY_API/v1/ocpp/commands/v16/TriggerMessage" \
  -d '{"stationId":"CS-016","requestedMessage":"StatusNotification","connectorId":1}'
```

The API waits up to 35 seconds. Read the result in this order:

| HTTP | Body | Meaning | Next step |
|---|---|---|---|
| 200 | `{status: "accepted", response}` | The station sent a CALLRESULT. `status: "accepted"` only means it answered. | Read `response.status` (`Accepted`, `Rejected`, `NotSupported`, `RebootRequired`, ...). |
| 202 | `{status: "queued", code: "COMMAND_QUEUED"}` | Station not connected. Command stored in the offline queue. | Bring the station online, then check the message log. |
| 400 | `{code: "INVALID_PAYLOAD", validationErrors}` | Payload failed the OCPP schema. | Fix the fields in `validationErrors`. |
| 400 | `{code: "OCPP_VERSION_MISMATCH"}` | `v21` route for a 1.6 station or the reverse. | Switch the route. |
| 400 | `{code: "UNKNOWN_ACTION"}` | Action name not in that version's registry. | Check spelling and version. |
| 404 | `{code: "STATION_NOT_FOUND"}` | Unknown OCPP identity, or outside the user's site access. | Check `stationId` and the key's site access. |
| 502 | `{status: "error", code: "COMMAND_ERROR", error}` | A CALLERROR from the station (for example `NotImplemented`), no answer within 30 seconds, a closed connection, a response that failed validation, or a command not supported on the station's version. | Read `error`, then the message log. |
| 504 | `{status: "timeout", code: "COMMAND_TIMEOUT"}` | No result reached the API within 35 seconds. | The OCPP server or Redis may be down: evtivity-troubleshoot. |

Every dispatch is audited on the station **History** tab (`command_dispatched` with its outcome).

Asynchronous commands answer `Accepted` first and send the data later:

| Command | Follow-up messages |
|---|---|
| GetBaseReport, GetReport (2.1) | NotifyReport, shown on the Configurations tab |
| GetChargingProfiles (2.1) | ReportChargingProfiles |
| GetDisplayMessages (2.1) | NotifyDisplayMessages |
| GetMonitoringReport (2.1) | NotifyMonitoringReport |
| UpdateFirmware | FirmwareStatusNotification, shown on Firmware History |
| GetLog, GetDiagnostics | LogStatusNotification (2.1), DiagnosticsStatusNotification (1.6) |
| TriggerMessage | The requested message |

## 2. Read the message log and security log

```bash
STA=sta_abc123def456
curl -s "${H[@]}" "$EVTIVITY_API/v1/stations/$STA/ocpp-logs?limit=50&action=StatusNotification&direction=inbound" \
  | jq '.data[] | {createdAt, direction, messageType, action, messageId, payload, errorCode, errorDescription}'
curl -s "${H[@]}" "$EVTIVITY_API/v1/stations/$STA/security-logs?limit=50" \
  | jq '.data[] | {createdAt, source, event, severity, remoteAddress, metadata}'
```

- `messageType`: 2 CALL, 3 CALLRESULT, 4 CALLERROR. Match request and response by `messageId`. `direction`: `inbound` (station to CSMS) or `outbound`.
- Security log `source: connection`: CSMS-side events `auth_failed`, `password_changed`, `credentials_rotated`, `connected`, `disconnected`. `source: security`: OCPP `SecurityEventNotification` types from the station, with `severity` (also `GET /v1/stations/{id}/security-events?severity=critical`).
- A critical security event disables the station when `security.autoDisableOnCritical` is on (default). **Enable Station** restores it.
- Other evidence: `GET /v1/stations/{id}/events` (OCPP 2.1 NotifyEvent), `GET /v1/sessions/{id}/transaction-events`, the **Authorize Log** tab.

## 3. Other workflows

| Task | File |
|---|---|
| Run the OCTT conformance runner | `references/workflow-octt-run.md` |
| Connect a real station for testing | `references/workflow-real-station.md` |
| Differences between OCPP 1.6 and 2.1 | `references/ocpp-versions.md` |

## 4. When a result looks wrong

After a configuration change, refresh the station configuration first, or read `GET /v1/stations/{id}/config-drift`.

1. Re-read the raw exchange in the message log. Compare it with the schema (`GET /v1/ocpp/schemas/{action}`).
2. Check the station state: online, onboarding status, availability, protocol.
3. For conformance failures, open the failed test's steps and compare expected and actual.
4. If EVtivity is at fault, collect the request, the response, the log rows and `GET /v1/version`, then use evtivity-report-issue.

## References

Generated from the website docs. Never edit them. The first line of each page is its live URL: link it when you answer. To find a page this file does not name, open `references/index.md` (one line per page: file, title, description).

The steps of each Local Controller case are in `references/local-controller-tests-a.md` to `references/local-controller-tests-i.md`, one file per module: grep the case, for example `grep -n TC_LC_C_02 references/local-controller-tests-c.md`.

The `references/workflow-*.md` and `references/ocpp-versions.md` files are hand-written: they hold the steps of this skill and are edited here.
