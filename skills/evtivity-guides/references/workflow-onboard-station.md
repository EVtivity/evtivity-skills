# Onboard a station

Part of the evtivity-guides skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/station-onboarding.md`, by API or CSV `references/station-bulk-onboarding.md`.

1. Collect: OCPP identity, OCPP version (1.6, 2.0.1 or 2.1), security profile (No Auth, Basic Auth, TLS + Basic Auth, Mutual TLS), password or client certificate, target site.
2. Create the record. Dashboard: Stations > Create Station. API (`stations:write`):

   ```bash
   curl -s "$EVTIVITY_API/v1/stations" ... \
     -d '{"stationId":"CS-001","ocppProtocol":"ocpp2.1","securityProfile":1,"password":"<16-40 chars>","siteId":"sit_..."}'
   ```

   409 `STATION_ID_EXISTS` means the identity is taken. Pre-populate EVSEs with `POST /v1/stations/{id}/evses` (`evseId`, `connectors` with `connectorId`, `connectorType`, `maxPowerKw`). Bulk: Sites page CSV import (`GET /v1/sites/export/template`, `POST /v1/sites/import`).
3. Password length: 2.1 allows 16 to 40 characters, 1.6 allows 16 to 20. Rotate Credentials creates 20 characters, valid for both.
4. Station URL: `ws://<host>:7103/<stationId>` for No Auth and Basic Auth, `wss://<host>:8443/<stationId>` for TLS profiles. The path is case-sensitive.
5. Registration policy (`ocpp.registrationPolicy`): the default `approval-required` leaves the station `pending`. Approve it with `POST /v1/stations/{id}/approve`. `open` accepts on creation (lab only). Details: `references/station-approval.md`.
6. Confirm: the station shows Online, the OCPP log has `BootNotification`, `Heartbeat` and `StatusNotification`, and a round trip works:

   ```bash
   curl -s "$EVTIVITY_API/v1/ocpp/commands/v21/TriggerMessage" ... \
     -d '{"stationId":"CS-001","requestedMessage":"StatusNotification"}'
   ```

7. Set max power on 1.6 connectors (Connectors tab, Edit EVSE). Without it, load management caps the connector at an equal share.

When it does not connect, use `references/station-does-not-connect.md`: **Authentication Failed** in the Security Event Log, HTTP 403 (blocked), BootNotification stuck `Pending` (not approved), drops after connecting (heartbeat interval), missing connectors. Stack-level failures: evtivity-troubleshoot.
