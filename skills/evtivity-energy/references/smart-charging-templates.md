Generated from https://www.evtivity.com/docs/csms/smart-charging-templates. Do not edit.

# Charging Profile Templates

Create a charging profile template, push it to the matching stations and check the result.

## Before You Start

- You need the `smartCharging:write` permission.
- You know which purpose, schedule kind and stack level the profile needs. See [Charging Profile Concepts](https://www.evtivity.com/docs/csms/smart-charging-profiles).
- The stations you push to are online.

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
| Profile ID | The OCPP ID of the profile on each station. The form offers the lowest free ID from 100 on. No two templates can share one. Pushing the same ID again replaces the profile |
| EVSE ID | 0 for the entire station (the default), or the number of one EVSE |
| Rate Unit | W (watts) or A (amps), the unit of the power limits |
| Valid From, Valid To | Optional start and end of the time the profile applies |
| Duration (seconds) | Optional length of the schedule in seconds, for example 86400 for one day |

![Create smart charging template](https://www.evtivity.com/screenshots/csms/smart-charging-create.png)

## Define Schedule Periods

Use the **Schedule Periods** editor to define power limit periods:

1. Click **Add Time Slot** to create a time slot.
2. Set the **Start Time** for the period as a clock time.
3. Enter the **Power Limit** in watts or amps. A new time slot has no limit, and a template needs a limit in every time slot.
4. Set **Phases** to the number of phases, 1 to 3. A new time slot starts with 3.
5. Add additional periods to create a multi-step schedule.

Example: a recurring daily schedule with off-peak (22:00-06:00) at 22 kW and peak (06:00-22:00) at 11 kW.

> **Warning:**
>
> A limit of 0 stops charging: vehicles get no energy during that time slot at every station you push the template to. The CSMS asks before it saves such a template. Click **Save With Limit 0** only when you want this.

## Template Rules

The CSMS checks every template when you create or edit it and again before each push:

- **Start Schedule** is required for both Absolute and Recurring templates. Enter it in your own timezone (your profile setting); the CSMS stores it as an exact point in time.
- A template needs at least one time slot. The first schedule period starts at 0, and later periods start strictly later.
- A Recurring template needs a recurrence (Daily or Weekly).
- **Valid From** must be before **Valid To**.
- An OCPP 1.6 template uses ChargingStationMaxProfile or TxDefaultProfile only.

A template that breaks a rule is refused with a message that names it, so a station never receives a profile it must reject.

## Set Target Filter

Define which stations receive this profile:

- **Site**: Push to all stations at a specific site.
- **Vendor**: Filter by station vendor/manufacturer.
- **Model**: Filter by station model.

Filters can be combined. Leave all filters empty to target all stations.

## Push a Template to Stations

1. Open the template detail page.
2. Review the **Matching Stations** count to verify your target filter.
3. Click **Push to Stations**. The question names the target stations that load management controls. Load management sets its own limit for each session there, so your limit alone does not decide how fast a vehicle charges. A station can also refuse it.
4. Confirm. The system sends OCPP commands to each matching online station:
   - `ClearChargingProfile` (same purpose, stack level and EVSE) to remove existing profiles
   - `SetChargingProfile` with the template payload

One push or clear runs per template at a time. Pushing or clearing again while one is still running opens the running one instead of starting a second. A push whose stations stopped reporting progress for 10 minutes is closed, and its remaining stations show Failed with the reason Interrupted.

## What You Should See After a Successful Batch Push

For OCPP 2.1 stations, EVtivity automatically refreshes each station's reported profile list (sends `GetChargingProfiles` in the background). After the push completes, the station detail page's **Smart Charging** tab will show both the CSMS-pushed row (`Source: CSMS`) and a station-reported row (`Source: Station, Limit Source: CSO`). The second row confirms that the profile is installed.

OCPP 1.6 has no equivalent command, so 1.6 stations only show the CSMS-pushed row. There is no way for the CSMS to confirm a 1.6 station's actual profile state, only that the station replied `Accepted` to the push.

## Track Push Results

The **Pushes** list shows every push and clear with its counts of accepted, rejected and failed stations. Click a row to see the state of each station and any error details:

| Status | Meaning |
|--------|---------|
| Accepted | Station accepted the charging profile |
| Rejected | Station rejected the profile (check error info) |
| Failed | Communication failure or station offline, or the profile conflicts with load management |
| Pending | The CSMS has not sent the command to this station yet, or waits for its answer |

## Clear a Template from Stations

On the template page, click **Clear from Stations** and confirm. The CSMS sends `ClearChargingProfile` to every online station that matches the target filter. It removes the profiles with the template's purpose, stack level and EVSE, including ones that another template or tool set. The template itself stays. You need `smartCharging:write`.

## Next Steps

- [Charging Profiles of a Station](https://www.evtivity.com/docs/csms/smart-charging-stations): See, push, clear and refresh the charging profiles of one station.
- [How Charging Schedules Take Effect](https://www.evtivity.com/docs/csms/smart-charging-schedules): Choose between scheduling in the car and a charging profile, and know what each does to a session.
- [API Reference](https://www.evtivity.com/api-reference): The smart charging routes.
