Generated from https://www.evtivity.com/docs/csms/smart-charging. Do not edit.

# Smart Charging

Create charging profile templates with time-of-day power schedules and push them to multiple stations.

## Overview

Smart charging lets you define charging profile templates with time-based power limits and push them to groups of stations. Templates control when and how much power stations deliver, enabling time-of-use optimization, demand response, and power capping.

![Smart charging template list](https://www.evtivity.com/screenshots/csms/smart-charging-list.png)

## Concepts

### Profile Purposes

| Purpose | Applies To | Description |
|---------|-----------|-------------|
| ChargingStationMaxProfile | Entire station (evseId=0) | Caps the station's total power output |
| TxDefaultProfile | All sessions (evseId=0) | Default power limit for every charging session |
| PriorityCharging | Per EVSE (2.1 only) | Priority override for specific EVSEs |
| LocalGeneration | Station (2.1 only) | Extra power from local generation, added on top of the other limits |

Two purposes are excluded from templates: `TxProfile` (requires an active transaction ID per station) and `ChargingStationExternalConstraints` (only a station or an external energy management system sets it; a CSMS never sends it).

### Schedule Kinds

| Kind | Behavior |
|------|----------|
| Absolute | Schedule periods start from a fixed date and time |
| Recurring | Schedule repeats daily or weekly from a start time |

`Relative` (needs transaction context) and `Dynamic` (real-time EMS) are excluded from templates.

### Profile Stacking

A station can have multiple active profiles simultaneously. Different purposes coexist (e.g., a station max profile plus a default transaction profile). Within the same purpose, higher stack levels take precedence. The station computes a composite schedule from all profiles and applies the most restrictive limit. Two purposes of OCPP 2.1 differ: PriorityCharging replaces TxProfile and TxDefaultProfile while it is active, and LocalGeneration adds its power on top of the limit.

On a station under [load management](https://www.evtivity.com/docs/csms/load-management), the CSMS refuses a `ChargingStationMaxProfile` at stack level 1 or higher, a `TxProfile`, a `TxDefaultProfile` at stack level 1 or higher, a `PriorityCharging` or `LocalGeneration` profile, and any profile with a reserved profile ID (1000000000 or higher), so nothing lifts the breaker limit. A station push or a `SetChargingProfile` command returns `CHARGING_PROFILE_LOAD_MANAGED`, and a template push marks the station Failed.

### Notes

- A station can hold multiple profiles. They occupy slots keyed by `(purpose, stack level, EVSE)`. Pushing a new profile with the same triple replaces the old one.
- Higher stack levels win within the same purpose. Different purposes coexist; the station applies the lowest active limit at each point in time, except that a `TxProfile` replaces the `TxDefaultProfile` for its session.
- The **View Composite Schedule** button shows the merged result of every active profile. This is what the EV actually sees as its limit.
- For OCPP 1.6 stations, the `Source: Station` rows do not exist (1.6 has no `ReportChargingProfiles`). The CSMS only knows what it sent, not what the station ultimately retains. Use the composite schedule view to verify on-station state.

## Create a Charging Profile Template

1. Navigate to **Settings** and open the **Smart Charging** tab.
2. Click **Create**.
3. Fill in the template fields:

| Field | Description |
|-------|-------------|
| Name | Descriptive name for the template |
| Profile Purpose | ChargingStationMaxProfile, TxDefaultProfile, PriorityCharging, or LocalGeneration |
| Schedule Kind | Absolute or Recurring |
| Stack Level | Priority level for profile stacking (higher wins within same purpose) |
| Start Schedule | Start date/time for the schedule |
| Recurrence | Daily or Weekly (Recurring kind only) |
| Description | Optional note about the template |
| OCPP Version | 2.1 or 1.6. The template goes only to stations of a matching version |
| Profile ID | The OCPP ID of the profile on each station, 100 by default. No two templates can share one. Pushing the same ID again replaces the profile |
| EVSE ID | 0 for the entire station (the default), or the number of one EVSE |
| Rate Unit | W (watts) or A (amps), the unit of the power limits |
| Valid From, Valid To | Optional start and end of the time the profile applies |
| Duration (seconds) | Optional length of the schedule in seconds, for example 86400 for one day |

![Create smart charging template](https://www.evtivity.com/screenshots/csms/smart-charging-create.png)

### Template Rules

The CSMS checks every template when you create or edit it and again before each push:

- **Start Schedule** is required for both Absolute and Recurring templates. Enter it in your own timezone (your profile setting); the CSMS stores it as an exact point in time.
- The first schedule period starts at 0, and later periods start strictly later.
- A Recurring template needs a recurrence (Daily or Weekly).
- **Valid From** must be before **Valid To**.
- An OCPP 1.6 template uses ChargingStationMaxProfile or TxDefaultProfile only.

A template that breaks a rule is refused with a message that names it, so a station never receives a profile it must reject.

### Define Schedule Periods

Use the **Schedule Periods** editor to define power limit periods:

1. Click **Add Time Slot** to create a time slot.
2. Set the **Start Time** for the period as a clock time.
3. Set the **Power Limit** in watts or amps.
4. Set **Phases** to the number of phases, 1 to 3. A new time slot starts with 3.
5. Add additional periods to create a multi-step schedule.

Example: a recurring daily schedule with off-peak (22:00-06:00) at 22 kW and peak (06:00-22:00) at 11 kW.

### Set Target Filter

Define which stations receive this profile:

- **Site**: Push to all stations at a specific site.
- **Vendor**: Filter by station vendor/manufacturer.
- **Model**: Filter by station model.

Filters can be combined. Leave all filters empty to target all stations.

## Push a Template to Stations

1. Open the template detail page.
2. Review the **Matching Stations** count to verify your target filter.
3. Click **Push to Stations**.
4. The system sends OCPP commands to each matching online station:
   - `ClearChargingProfile` (same purpose, stack level and EVSE) to remove existing profiles
   - `SetChargingProfile` with the template payload

One push or clear runs per template at a time. Pushing or clearing again while one is still running opens the running one instead of starting a second. A push whose stations stopped reporting progress for 10 minutes is closed, and its remaining stations show Failed with the reason Interrupted.

### Clear a Template from Stations

On the template page, click **Clear from Stations** and confirm. The CSMS sends `ClearChargingProfile` to every online station that matches the target filter. It removes the profiles with the template's purpose, stack level and EVSE, including ones that another template or tool set. The template itself stays. You need `smartCharging:write`.

### Track Push Results

The **Pushes** list shows every push and clear with its counts of accepted, rejected and failed stations. Click a row to see the state of each station and any error details:

| Status | Meaning |
|--------|---------|
| Accepted | Station accepted the charging profile |
| Rejected | Station rejected the profile (check error info) |
| Failed | Communication failure or station offline, or the profile conflicts with load management |
| Pending | The CSMS has not sent the command to this station yet, or waits for its answer |

### What You Should See After a Successful Batch Push

For OCPP 2.1 stations, EVtivity automatically refreshes each station's reported profile list (sends `GetChargingProfiles` in the background). After the push completes, the station detail page's **Smart Charging** tab will show both the CSMS-pushed row (`Source: CSMS`) and a station-reported row (`Source: Station, Limit Source: CSO`) confirming the profile is installed.

OCPP 1.6 has no equivalent command, so 1.6 stations only show the CSMS-pushed row. There is no way for the CSMS to confirm a 1.6 station's actual profile state, only that the station replied `Accepted` to the push.

## OCPP Version Handling

| Feature | OCPP 1.6 | OCPP 2.1 |
|---------|----------|----------|
| Supported purposes | ChargePointMaxProfile, TxDefaultProfile | All except TxProfile, ExternalConstraints |
| Connector addressing | connectorId | evseId |
| Command translation | Automatic | Native |

OCPP 1.6 uses `ChargePointMaxProfile` instead of `ChargingStationMaxProfile`. The command translation layer handles the mapping automatically.

## View Composite Schedule

On the station detail page, the **Charging Profiles** card on the **Smart Charging** tab provides:

![Charging Profiles card on the Smart Charging tab](https://www.evtivity.com/screenshots/csms/station-charging-profiles.png)

- **Refresh from Station**: Pull current profiles from the station via `GetChargingProfiles` (OCPP 2.0.1 and 2.1).
- **View Composite Schedule**: Request the station's composite schedule showing the merged result of all active profiles. It sends the OCPP command `GetCompositeSchedule`.
- **Clear All Profiles**: Remove every profile the CSMS may clear from the station. External constraints and local generation profiles stay on the station.
- **Push Charging Profile**: Push a single template to this specific station.

## Per-Station Push and Delete

Use this for one-off targeted changes on a single station: a test push, a customer-specific override, removing a stale factory profile.

### Push to One Station

1. Open the station detail page and select the **Smart Charging** tab. The tab needs `smartCharging:read`.
2. Click **Push Charging Profile**.
3. Pick a template that matches the station's OCPP version.
4. Click **Push Charging Profile**.

EVtivity dispatches the same Clear-then-Set sequence as a batch push, but only to this station. After Accepted, a `GetChargingProfiles` runs in the background (2.1 only) so the table refreshes automatically.

### Delete a Single Profile

1. On the **Smart Charging** tab, find the row to remove.
2. Click the trash icon at the right of the row.
3. Confirm the dialog.

EVtivity sends `ClearChargingProfile` with the row's OCPP profile id. After Accepted, the matching DB row is removed and (for 2.1) `GetChargingProfiles` re-mirrors the station's remaining profiles.

### Clear All Profiles on a Station

Click **Clear All Profiles** at the top of the tab to remove every profile the CSMS may clear. On an OCPP 2.1 station the CSMS sends one `ClearChargingProfile` per purpose it may clear, because a 2.1 clear must name a profile or a criterion. On an OCPP 1.6 station it sends one `ClearChargingProfile` with no filter. The station keeps its `ChargingStationExternalConstraints` and `LocalGeneration` profiles, which a CSMS may not clear (OCPP 2.1 K10). Use this carefully on production stations: it also removes factory or locally set profiles of the other purposes.

### Refresh from Station

Click **Refresh from Station** to send `GetChargingProfiles` on demand. The station's reply repopulates the `Source: Station` rows with whatever profiles are actually installed. This is the only way to see profiles set outside EVtivity (factory defaults, prior CSMS, the station's local UI).

## Grid Control Commands

An energy management system or a grid operator integration can steer OCPP 2.1 stations through the OCPP command routes of the API. It needs an API key with `stations:write` and `smartCharging:write`.

| Route | What it does |
|---|---|
| `POST /v1/ocpp/commands/v21/UpdateDynamicSchedule` | Changes periods of a `Dynamic` charging profile on the station in place, without sending the whole profile again |
| `POST /v1/ocpp/commands/v21/SetDERControl`, `GetDERControl`, `ClearDERControl` | Sets, reads and clears distributed energy resource (DER) controls |
| `POST /v1/ocpp/commands/v21/AFRRSignal` | Sends an automatic frequency restoration reserve (aFRR) signal |

These messages exist only in OCPP 2.1. For an OCPP 2.0.1 or 1.6 station the API answers 400 `OCPP_VERSION_MISMATCH` and sends nothing. Load management does not read them back, so they do not change the limits it sends (see [Energy Management Systems](https://www.evtivity.com/docs/csms/load-management-battery-solar#energy-management-systems)). The request and response fields are in the API reference.

## EV Charging Needs and Variable Monitors

On the station detail page of an OCPP 2.0.1 or 2.1 station, the **Charging Needs and Monitors** tab shows what EVs ask for over ISO 15118 and the variable monitors set on the station. OCPP 1.6 stations do not show the tab.

### EV Charging Needs

When an EV sends its charging needs during a session, the CSMS computes a charging schedule and sends it to the station as a transaction profile for that session, when **Send Profiles from Charging Needs** is on. The setting is on the **ISO 15118 Charging Profiles** card on the Smart Charging tab of [Settings](https://www.evtivity.com/docs/csms/settings#smart-charging). When the EV reports no maximum power, the schedule assumes **Default EV Maximum Power (W)** of that card (default 22000 W). The limit is the lowest of what the EV accepts, the connector maximum and the current limit of the tariff. On a station under load management, load management applies the EV limit. With a departure time and an energy amount, it is also capped at the rate that delivers that energy by the departure time. Without an active session, the CSMS sends no schedule and the station uses its default profile.

The **Charging Needs and Monitors** card shows, per EVSE: the energy transfer, control mode, requested energy, departure time and the **CSMS Limit** sent, or **No Profile Sent**. The needs end with the session.

### EV Charging Schedules

The EV answers with the schedule it plans to follow. The CSMS checks it against the schedule it sent: **Within Limits** is accepted. **Exceeds Limits** is rejected, and the CSMS sends its schedule again once so the station renegotiates with the EV. **Not Checked** means the CSMS had no schedule to compare with. A schedule in amperes is not compared with a schedule in watts; the station checks it.

### Variable Monitors

A variable monitor makes the station report an event when a device model variable crosses a threshold, changes by a delta, or on a period.

1. Click **Add Monitor** (the station must be online).
2. Enter the **Component** and **Variable** (for example `EVSE` and `Power`), the **Monitor Type**, the **Value** and the **Severity** (0 to 9).
3. Click **Create**.

The CSMS sends the monitor to the station and stores its answer: Active with the station's **Monitor ID**, or Error with the reason. Delta and periodic monitors need a value above 0. **Clear Monitor** removes an active monitor from the station first; the station must be online, and a monitor the station refuses to clear stays Active. Adding and clearing monitors needs `stations:write` and `settings.stationConfig:write`.
