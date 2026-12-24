# Charging profiles

Part of the evtivity-energy skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/smart-charging-schedules.md`, `references/smart-charging-templates.md`.

## Dashboard

- Smart charging: Settings > Smart Charging > Create. Pick a purpose, Absolute or Recurring, stack level, periods and a target filter. Check **Matching Stations**, then **Push to Stations**.

Confirm: push history per station (Accepted, Rejected, Failed).

## Choose the profile and push by API

| Situation | Path |
|---|---|
| Driver schedules in the car (residential) | No profile. Optional time-of-use pricing |
| Operator enforces a window (fleet) | `TxDefaultProfile` template |
| Utility cap or demand response | `ChargingStationMaxProfile` at a high stack level |
| Emergency or test block | A 0 W profile at stack level 7 |

Batch push (`smartCharging:write`):

```bash
curl -s "$EVTIVITY_API/v1/smart-charging/templates" "${auth[@]}" -d '{
  "name":"Fleet night window","ocppVersion":"2.1","profilePurpose":"TxDefaultProfile",
  "profileKind":"Recurring","recurrencyKind":"Daily","stackLevel":0,"chargingRateUnit":"A",
  "startSchedule":"2026-10-07T00:00:00Z",
  "schedulePeriods":[{"startPeriod":0,"limit":32},{"startPeriod":10800,"limit":0},{"startPeriod":82800,"limit":32}],
  "targetFilter":{"siteId":"sit_..."}}'
curl -s "$EVTIVITY_API/v1/smart-charging/templates/$TPL/matching-stations" -H "Authorization: Bearer $EVTIVITY_TOKEN"
curl -s -X POST "$EVTIVITY_API/v1/smart-charging/templates/$TPL/push" -H "Authorization: Bearer $EVTIVITY_TOKEN"
```

- Show the matching stations and confirm before the push. Each matching online station gets ClearChargingProfile (same purpose, stack level, EVSE) then SetChargingProfile.
- Confirm: `GET /v1/smart-charging/templates/{id}/pushes` (Accepted, Rejected, Failed per station). 1.6 shows only the CSMS row, so check the composite schedule: `POST /v1/stations/{id}/charging-profiles/composite`.
- One station: `POST /v1/stations/{id}/charging-profiles/push` with `templateId`. Clear all: `POST /v1/stations/{id}/charging-profiles/clear` (also factory and locally set ones, confirm first). Page: `references/smart-charging-stations.md`.
- With operator windows the session stays open while `SuspendedEVSE`, so time and idle fees can accrue. Some EVs sleep and never resume.
