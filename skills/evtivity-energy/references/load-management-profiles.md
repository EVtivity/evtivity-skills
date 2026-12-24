Generated from https://www.evtivity.com/docs/csms/load-management-profiles. Do not edit.

# Load Management Charging Profiles

Which OCPP charging profiles carry the load management limit, and which other profiles the CSMS refuses.

## Profiles Load Management Sends

Load management sends a `ChargingStationMaxProfile` with its own profile ID (1000000000 or higher) at stack level 1. This is the limit computed without battery and solar readings. When a fresh reading allows more, it also sends a second `ChargingStationMaxProfile` with the next profile ID (1000000001) at stack level 2. Its `validTo` is the time the reading expires. The station uses the higher stack level while it is valid and returns to stack level 1 when it expires. A station that reports a maximum stack level below 2 (`SmartChargingCtrlr.ProfileStackLevel`, OCPP 1.6 `ChargeProfileMaxStackLevel`) gets the stack level 1 limit only.

| Feature | OCPP Purpose |
|---------|-------------|
| Load management, Whole-Station Limit | `ChargingStationMaxProfile`, stack level 1, and stack level 2 while a battery or solar reading raises the limit |
| Load management, Separate Limit per EVSE | `TxProfile` of the transaction, stack level 1 |
| Load management, EVSE Default Limits | `TxDefaultProfile` per EVSE, stack level 1 or 0 |
| Smart Charging | `ChargingStationMaxProfile` or `TxDefaultProfile` |

A station applies the lowest limit across purposes, so a `TxDefaultProfile` template at stack level 0 still caps sessions below the load management limit. Within the same purpose the highest stack level wins: on a load-managed station, the load management limit replaces a `ChargingStationMaxProfile` template at stack level 0.

## Profiles the CSMS Refuses

On a load-managed station, the CSMS refuses with `CHARGING_PROFILE_LOAD_MANAGED`:

- A `ChargingStationMaxProfile` at stack level 1 or higher, and any profile with a load management profile ID.
- Any `TxProfile`. A load-managed station takes one `TxProfile` per session, the one load management sends. A remote start that carries a charging profile is refused too: start it without the profile.
- A `TxDefaultProfile` at stack level 1 or higher.
- A clear that could remove a load management limit.

So no other profile lifts the breaker limit. The depot plan and ISO 15118 limits of a session go into the limit load management sends for it.
