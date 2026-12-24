Generated from https://www.evtivity.com/docs/troubleshooting/session-without-power. Do not edit.

# A Session Starts Without Power

The session is active and the cable is in, but the car takes no energy (SuspendedEV).

## Before You Start

- You have the permission `smartCharging:write`.
- The station is online, so that it can answer the commands.

## Symptom

A session starts cleanly but no energy flows. The OCPP message log on the station detail page shows a `TransactionEvent` shortly after the session starts with `triggerReason: ChargingStateChanged` and `transactionInfo.chargingState: SuspendedEV`. The cable is connected, the contactor never closes, and meter values stay flat at zero.

## Why It Happens

`SuspendedEV` is the OCPP 2.1 charging state the station reports when the EV refuses to draw current. In most field cases this is a real EV-side condition: battery already at the configured charge limit, the car's scheduled-charging feature is active, or the vehicle needs to be woken up.

It also fires when the station offers less power than the EV will accept, including zero. The most common operator-side cause is a leftover charging profile that caps the offered current or power below the EV's minimum acceptance threshold. A `ChargingStationMaxProfile` or `TxDefaultProfile` with a `limit` of 0 (or a value lower than the EV's floor, typically 6 A) makes the station offer almost nothing. The EV then responds with `SuspendedEV` instead of `Charging`. Stale smart-charging templates pushed earlier and never cleared are a frequent cause.

## Fix

Open the station detail page and go to the **Smart Charging** tab.

![Charging Profiles card on the Smart Charging tab with the profiles of the station](https://www.evtivity.com/screenshots/csms/station-charging-profiles.png)

You have two options:

1. **Clear all profiles.** Click **Clear All Profiles** and confirm. The CSMS sends OCPP `ClearChargingProfile` to remove every profile it may clear, across every purpose and stack level (one clear per purpose on OCPP 2.1). External constraints and local generation profiles stay, because a CSMS may not clear them. If one of them caps the offer, it shows in **View Composite Schedule**. Use this when you don't need any CSMS profiles active and want a clean slate.
2. **Identify and fix the offending profile.** Click **Refresh from Station** to pull the station's current profile list. Inspect each entry's `chargingSchedule` periods. Look for `limit` values that are 0 or unreasonably low for the connector type, for example a 32 A AC connector with a 6 A or lower limit. Either edit the offending profile to a sensible limit and re-push, or click the trash icon on that row to delete it.

After clearing, ask the driver to unplug and replug. Some EVs cache the previous offer and won't retry until the session restarts.

## Example

A 32 A AC connector still has a `ChargingStationMaxProfile` with a `limit` of 4 A from an old template. The car needs at least 6 A, so it reports `SuspendedEV` and the meter stays at 0. After **Clear All Profiles**, the station offers 32 A again, and the car charges once it is plugged in again.

## If It Doesn't Work

- **Profiles stack.** A station can have several active profiles at once and applies the most restrictive limit at each point in time. Clearing one isn't enough if a second profile still caps the offer. Click **View Composite Schedule** to see the merged schedule the station is actually using; that is the offer the EV is reacting to.
- **Load management is the source.** EVtivity load management sets a `ChargingStationMaxProfile` on the whole station and a `TxProfile` on charging EVSEs. If the site is over its power budget, the allocation can drop the per-EVSE limit low enough to trigger `SuspendedEV`. Check the site's load management status.
- **Power offer below EV minimum.** Some EVs refuse to charge below 6 A or have a higher minimum on DC. If your tariff current limit or load management settings cap the offer that low, the car will sit in `SuspendedEV` indefinitely. Raise the floor.
- **Real EV-side cause.** If no profile is restricting the offer and load management is not active, the cause is on the vehicle:
  - The battery is full or near the configured charge limit.
  - A scheduled-charging feature is on (Tesla Scheduled Departure, Ford or GM off-peak schedule).
  - The EV needs to be woken up by opening a door or touching the manufacturer app.
- **Cable not fully latched.** A loose CP signal can present the same way to the CSMS. Re-seat the connector and listen for the contactor click.

## Next Steps

- [Smart Charging](https://www.evtivity.com/docs/csms/smart-charging): how profiles stack and how to push a new one
- [Monitor Load Management](https://www.evtivity.com/docs/csms/load-management-monitor): the limit each station gets
