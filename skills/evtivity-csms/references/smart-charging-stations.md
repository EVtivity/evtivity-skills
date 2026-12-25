Generated from https://www.evtivity.com/docs/csms/smart-charging-stations. Do not edit.

# Charging Profiles of a Station

See, push, clear and refresh the charging profiles of one station.

Use this for one-off targeted changes on a single station: a test push, a customer-specific override, removing a stale factory profile.

## Before You Start

- You need the `smartCharging:read` permission to see the **Smart Charging** tab, and `smartCharging:write` to use its buttons.
- The station is online.
- To push, a template for the OCPP version of the station exists. See [Charging Profile Templates](https://www.evtivity.com/docs/csms/smart-charging-templates).

## View Composite Schedule

On the station detail page, the **Charging Profiles** card on the **Smart Charging** tab provides:

![Charging Profiles card on the Smart Charging tab](https://www.evtivity.com/screenshots/csms/station-charging-profiles.png)

- **Refresh from Station**: Pull current profiles from the station via `GetChargingProfiles` (OCPP 2.0.1 and 2.1).
- **View Composite Schedule**: Request the station's composite schedule showing the merged result of all active profiles. It sends the OCPP command `GetCompositeSchedule`.
- **Clear All Profiles**: Remove every profile the CSMS may clear from the station. External constraints and local generation profiles stay on the station.
- **Push Charging Profile**: Push a single template to this specific station.

## Push to One Station

1. Open the station detail page and select the **Smart Charging** tab.
2. Click **Push Charging Profile**.
3. Pick a template that matches the station's OCPP version.
4. Click **Push Charging Profile**. On a station that load management controls, the dialog says that load management sets its own limit for each session there.

EVtivity dispatches the same Clear-then-Set sequence as a batch push, but only to this station. After Accepted, a `GetChargingProfiles` runs in the background (2.1 only) so the table refreshes automatically.

## Delete a Single Profile

1. On the **Smart Charging** tab, find the row to remove.
2. Click the trash icon at the right of the row.
3. Confirm the dialog.

EVtivity sends `ClearChargingProfile` with the row's OCPP profile id. After Accepted, the matching DB row is removed and (for 2.1) `GetChargingProfiles` re-mirrors the station's remaining profiles.

## Clear All Profiles on a Station

Click **Clear All Profiles** at the top of the tab to remove every profile the CSMS may clear. On an OCPP 2.1 station the CSMS sends one `ClearChargingProfile` per purpose it may clear, because a 2.1 clear must name a profile or a criterion. On an OCPP 1.6 station it sends one `ClearChargingProfile` with no filter. The station keeps its `ChargingStationExternalConstraints` and `LocalGeneration` profiles, which a CSMS may not clear (OCPP 2.1 K10). Use this carefully on production stations: it also removes factory or locally set profiles of the other purposes.

## Refresh from Station

Click **Refresh from Station** to send `GetChargingProfiles` on demand. The station's reply repopulates the `Source: Station` rows with whatever profiles are actually installed. This is the only way to see profiles set outside EVtivity (factory defaults, prior CSMS, the station's local UI).

## Next Steps

- [Charging Profile Templates](https://www.evtivity.com/docs/csms/smart-charging-templates): Create a charging profile template, push it to the matching stations and check the result.
- [Charging Needs and Monitors](https://www.evtivity.com/docs/csms/smart-charging-needs): What EVs ask for over ISO 15118, how the CSMS answers, and the variable monitors of a station.
- [Charging Profile Concepts](https://www.evtivity.com/docs/csms/smart-charging-profiles): What the purposes, schedule kinds and stack levels of a charging profile mean, and how profiles combine on a station.
