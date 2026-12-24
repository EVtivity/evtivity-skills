# Connect a real station for testing

Part of the evtivity-conformance skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

1. Create the station first. An unknown station gets HTTP 404 at the WebSocket upgrade. `POST /v1/stations` with `stationId`, `ocppProtocol` (`ocpp1.6`, `ocpp2.0.1` or `ocpp2.1`) and `securityProfile` (0 none, 1 Basic Auth, 2 TLS + Basic Auth, 3 mutual TLS).
2. Password for profile 1 or 2: Security tab, **Change Password**, or `POST /v1/stations/{id}/credentials` with `{"password": "..."}`. 16 to 40 characters for 2.1, 16 to 20 for 1.6. `appliedTo` says `station` (sent and accepted) or `stored`.
3. Point the station at `ws://<host>:7103/<stationId>` (profile 0 or 1) or `wss://<host>:8443/<stationId>` (profile 2 or 3). The path equals the station ID exactly. The Basic Auth username is the station ID.
4. Approve it (`POST /v1/stations/{id}/approve`) under the default `approval-required` policy. A pending station can connect and take configuration commands, but remote start is refused.
5. Verify: Online, inbound `BootNotification`, `Heartbeat` and `StatusNotification` in the log, and a TriggerMessage round trip (section 1 of `SKILL.md`).
6. Read its configuration: `POST /v1/stations/{id}/configurations/refresh` (400 when the station is offline).

Onboarding in full: evtivity-guides. If it does not connect: evtivity-troubleshoot.

Test the session flow next (confirm with the user on a real station):

```bash
curl -s "${H[@]}" "$EVTIVITY_API/v1/ocpp/commands/v21/RequestStartTransaction" \
  -d '{"stationId":"CS-001","evseId":1,"remoteStartId":1001,"idToken":{"idToken":"RFID-0001","type":"ISO14443"}}'
curl -s "${H[@]}" "$EVTIVITY_API/v1/sessions?status=active&limit=100" | jq '.data[] | {id, stationName, transactionId}'
```

Watch the log for `TransactionEvent` (2.1) or `StartTransaction` and `MeterValues` (1.6). Stop with `RequestStopTransaction` (string `transactionId`) or `RemoteStopTransaction` (integer `transactionId`).
