Generated from https://www.evtivity.com/docs/csms/station-units. Do not edit.

# Station Units

Split one OCPP station into the charger boxes that drivers see.

Some charging hardware is one OCPP station spread over several physical charger boxes, for example a master box and its extenders under one Charge Point ID. Units group the EVSEs of such a station by box, so you and your drivers see each box as a charger. For example, the OCPP 1.6 demo station `EM4-MASTER-01` at the site Parkhaus Lindenhof has 8 units, **Box 1** to **Box 8**, with 2 AC EVSEs each. Units are optional: a station without units shows its EVSEs in one grid, and drivers see it as one charger. Each box is one charger with two ports, one EVSE each, and both ports can charge at the same time.

A unit is a grouping in the CSMS only. The station keeps one OCPP connection, and sessions, OCPP commands, configuration, firmware updates, load management, QR codes and billing stay with the station and its EVSE numbers.

Load management can still hold each unit under its own fuse rating: see [Station Unit Budgets](https://www.evtivity.com/docs/csms/load-management-unit-budgets). A station with unit fuse ratings that is balanced per EVSE takes EVSE Default Limits only: see [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods#which-methods-are-offered).

## Before You Start

- You have the `stations:write` permission. Without it, **Create Unit** and the unit buttons are hidden.
- **Enable Station Units** is on in **Settings > Integrations & Features > Station**. It is off for a new install.

## Turn Units on for a Station

Units are chosen per station. Check **This station has multiple physical units** on the **Create Station** page, or later in the station's **Details** edit form, and save. While it is unchecked, the **EVSE & Connectors** tab shows no unit controls and the station looks as it always has. You can uncheck it only while the station has no units: delete its units first.

While **Enable Station Units** is off, no station can use units: nobody can check the checkbox, create a unit or put an EVSE in a unit. The setting can be turned off only while no station uses units: uncheck **This station has multiple physical units** on every station first.

## Manage Units

Open the station's **EVSE & Connectors** tab. The tab header shows **Create Unit** before **Create EVSE**. With units, each unit is a card that holds the cards of its EVSEs and shows the unit's status and EVSE count. The EVSEs without a unit are in the **EVSEs Without a Unit** card, shown while there are any. A unit shows offline while its station is offline.

![EVSE & Connectors tab with units](https://www.evtivity.com/screenshots/csms/station-connectors-units.png)

1. Click **Create Unit** in the tab header, enter a **Unit Name**, such as Box 1, and save. The other fields are optional.
2. Put each EVSE in its unit. Click **Assign EVSE** on the unit card and pick an EVSE. The list shows the EVSEs without a unit first, then the EVSEs of other units, each with its current unit. An EVSE belongs to one unit only, so an EVSE from another unit moves out of that unit. The EVSE card moves into the card of its unit.
3. To change a unit's name, model, serial number, IP address or position, use the **Edit Unit** button on its card. An empty field clears the value. **Delete Unit** removes the unit. Deleting a unit asks for confirmation. Its EVSEs stay on the station without a unit, and drivers' favorites and watches of that unit are removed.

For a master and extender system, name the master's unit so it is clear which box holds the OCPP connection, for example **Box 1 (Master)**.

A unit has these fields:

| Field | Value | Who sees it |
|---|---|---|
| **Unit Name** | 1 to 50 characters, unique per station, whatever its case | Everyone |
| **Model** | Optional, up to 20 characters | Operators only |
| **Serial Number** | Optional, up to 64 characters | Operators only |
| **IP Address** | Optional, one IPv4 or IPv6 address, without a port | Operators only |
| **Latitude** and **Longitude** | Optional, decimal degrees, both or neither | Drivers and roaming partners, for the box's EVSEs |

The unit card shows the model and serial number. Enter a position when the box stands apart from the station position. A box without its own position uses the station position. A station holds at most 64 units.

![Create Unit dialog](https://www.evtivity.com/screenshots/csms/station-unit-dialog.png)

**Assign EVSE** lists the EVSEs without a unit first:

![Assign EVSE dialog of a unit](https://www.evtivity.com/screenshots/csms/station-unit-assign-evse.png)

To take an EVSE out of a unit, click **Remove EVSE** on the unit card, pick the EVSE and save. The EVSE moves to the **EVSEs Without a Unit** card and stays on the station. The button is disabled while the unit has no EVSEs.

![Remove EVSE dialog of a unit](https://www.evtivity.com/screenshots/csms/station-unit-remove-evse.png)

On a station with units, the **Create EVSE** dialog has an optional **Unit** field, **No Unit** by default, that puts the new EVSE straight into the unit you pick.

On a station with units, put every EVSE in a unit. The EVSEs without a unit show to drivers as one more charger named after the station, and a driver's favorite or watch of that charger covers the whole station. To avoid that, click **Assign EVSE** on a unit card for each EVSE in the **EVSEs Without a Unit** card. Each unit change is recorded in the station's **History** tab as **Unit changed**. The session details show the unit in the session's charging point path, in the **Station** row.

## What Drivers and Partners See

- In the [portal](https://www.evtivity.com/docs/portal/charging#search-for-a-station) and the [mobile app](https://www.evtivity.com/docs/mobile-app/guide/find-a-charger), each unit is its own charger in search, nearby, the station page, the location page, favorites and Station Watch. The EVSEs without a unit of a station with units form one more charger, named by the station. A unit without an EVSE in service does not show. A box with its own position shows at that position, and the nearby list measures its distance from it.
- Roaming partners receive each EVSE's unit name as its physical reference, and the unit position as the EVSE coordinates when the box has its own (see [Roaming](https://www.evtivity.com/docs/csms/roaming-locations#evse-identifiers)).

## API

| Request | Permission | Result |
|---|---|---|
| `GET /v1/stations/:id/units` | `stations:read` | Lists the units |
| `POST /v1/stations/:id/units` | `stations:write` | Creates a unit |
| `PATCH /v1/stations/:id/units/:unitId` | `stations:write` | Renames or reorders a unit |
| `DELETE /v1/stations/:id/units/:unitId` | `stations:write` | Deletes a unit |
| `PUT /v1/stations/:id/evses/:evseId/unit` | `stations:write` | Moves an EVSE into a unit or out of it |
| `POST /v1/stations`, `PATCH /v1/stations/:id` | `stations:write` | The field `usesUnits` turns units on |

Requests name EVSEs by their OCPP EVSE number. All these unit fields are optional:

| Unit field | Rule |
|---|---|
| `serialNumber`, `ipAddress`, `model` | Admin only: the portal, the site layout and roaming partners never receive them |
| `serialNumber`, `ipAddress` | An empty string or null clears the value |
| `latitude`, `longitude` | Decimal degrees, sent together |

| Error | Cause |
|---|---|
| 400 `VALIDATION_ERROR` with `field` `ipAddress` | The IP address is invalid |
| 400 `VALIDATION_ERROR` with the `field` | One of `latitude` and `longitude` without the other, or a value out of range |
| 409 `STATION_UNITS_DISABLED` | A unit create, or a move of an EVSE into a unit, on a station with `usesUnits` off |
| 409 `STATION_UNITS_IN_USE` | `usesUnits` turned off while the station has a unit |
| 409 `STATION_UNITS_FEATURE_OFF` | `usesUnits` turned on, a unit create, or a move of an EVSE into a unit, while the **Enable Station Units** setting (`stationUnits.enabled`) is off |
| 409 `STATION_UNITS_FEATURE_IN_USE` | The setting turned off while a station uses units |

## Next Steps

- [Set Up Load Management](https://www.evtivity.com/docs/csms/load-management-unit-budgets) to hold each unit under its own fuse rating
- [EVSEs and Connectors](https://www.evtivity.com/docs/csms/station-evses) to add ports to a box
- [Roaming](https://www.evtivity.com/docs/csms/roaming) for what roaming partners receive
