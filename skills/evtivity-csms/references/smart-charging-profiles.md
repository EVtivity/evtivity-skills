Generated from https://www.evtivity.com/docs/csms/smart-charging-profiles. Do not edit.

# Charging Profile Concepts

What the purposes, schedule kinds and stack levels of a charging profile mean, and how profiles combine on a station.

A charging profile limits the power of a station or a session. A template holds one profile that you push to many stations.

## Profile Purposes

| Purpose | Applies To | Description |
|---------|-----------|-------------|
| ChargingStationMaxProfile | Entire station (evseId=0) | Caps the station's total power output |
| TxDefaultProfile | All sessions (evseId=0) | Default power limit for every charging session |
| PriorityCharging | Per EVSE (2.1 only) | Priority override for specific EVSEs |
| LocalGeneration | Station (2.1 only) | Extra power from local generation, added on top of the other limits |

Two purposes are excluded from templates:

- `TxProfile`: requires an active transaction ID per station.
- `ChargingStationExternalConstraints`: only a station or an external energy management system sets it. A CSMS never sends it.

## Schedule Kinds

| Kind | Behavior |
|------|----------|
| Absolute | Schedule periods start from a fixed date and time |
| Recurring | Schedule repeats daily or weekly from a start time |

`Relative` (needs transaction context) and `Dynamic` (real-time EMS) are excluded from templates.

## Profile Stacking

A station can have multiple active profiles simultaneously. Different purposes coexist (e.g., a station max profile plus a default transaction profile). Within the same purpose, higher stack levels take precedence. The station computes a composite schedule from all profiles and applies the most restrictive limit. Two purposes of OCPP 2.1 differ: PriorityCharging replaces TxProfile and TxDefaultProfile while it is active, and LocalGeneration adds its power on top of the limit.

- A station can hold multiple profiles. They occupy slots keyed by `(purpose, stack level, EVSE)`. Pushing a new profile with the same triple replaces the old one.
- Higher stack levels win within the same purpose. Different purposes coexist; the station applies the lowest active limit at each point in time, except that a `TxProfile` replaces the `TxDefaultProfile` for its session.
- The **View Composite Schedule** button shows the merged result of every active profile. This is what the EV actually sees as its limit.
- For OCPP 1.6 stations, the `Source: Station` rows do not exist (1.6 has no `ReportChargingProfiles`). The CSMS only knows what it sent, not what the station ultimately retains. Use the composite schedule view to verify on-station state.

## Profiles Refused Under Load Management

On a station under [load management](https://www.evtivity.com/docs/csms/load-management), the CSMS refuses these profiles, so nothing lifts the breaker limit:

- A `ChargingStationMaxProfile` at stack level 1 or higher.
- A `TxProfile`.
- A `TxDefaultProfile` at stack level 1 or higher.
- A `PriorityCharging` or `LocalGeneration` profile.
- Any profile with a reserved profile ID (1000000000 or higher).

A station push or a `SetChargingProfile` command returns `CHARGING_PROFILE_LOAD_MANAGED`, and a template push marks the station Failed.

## OCPP Version Handling

| Feature | OCPP 1.6 | OCPP 2.1 |
|---------|----------|----------|
| Supported purposes | ChargePointMaxProfile, TxDefaultProfile | All except TxProfile, ExternalConstraints |
| Connector addressing | connectorId | evseId |
| Command translation | Automatic | Native |

OCPP 1.6 uses `ChargePointMaxProfile` instead of `ChargingStationMaxProfile`. The command translation layer handles the mapping automatically.

## Next Steps

- [How Charging Schedules Take Effect](https://www.evtivity.com/docs/csms/smart-charging-schedules): Choose between scheduling in the car and a charging profile, and know what each does to a session.
- [Charging Profile Templates](https://www.evtivity.com/docs/csms/smart-charging-templates): Create a charging profile template, push it to the matching stations and check the result.
- [Load Management Charging Profiles](https://www.evtivity.com/docs/csms/load-management-profiles): Which OCPP charging profiles carry the load management limit, and which other profiles the CSMS refuses.
