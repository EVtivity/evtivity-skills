Generated from https://www.evtivity.com/docs/csms/site-layout-styles. Do not edit.

# Choose Charger Styles

Pick how each station and Local Controller looks in the layout.

EVtivity draws each station with an automatic model of its kind. Pick another style when your hardware looks different. The style changes only the drawing, never the station.

## Before You Start

- You need the `sites:write` permission.
- The station has its EVSEs and connectors. See [EVSEs and Connectors](https://www.evtivity.com/docs/csms/station-evses).
- For a Local Controller, Local Controllers are turned on and the controller belongs to the site.

## Pick a Style

1. On the **Layout** tab, click **Edit**.
2. In the **Items** panel, find the station under **Stations and Controllers**. Click the palette button beside it (**Change Style**).
3. Click a style. The drawing shows it at once. **Automatic** goes back to the standard model.
4. Click **Save**.

![Edit mode with the Charger Style picker of a station](https://www.evtivity.com/screenshots/csms/site-layout-styles.png)

## Which Styles a Station Offers

The picker shows only styles that fit the EVSEs and connectors of the station:

| Style | Kind | EVSEs | Connectors per EVSE |
|---|---|---|---|
| **AC Pedestal** | AC with cable | 1 or 2 | 1 |
| **Tall AC Pedestal with Cable Retractor** | AC with cable | 2 | 1 |
| **Curb Post**, **Slim Post with Cable** | AC with cable | 1 | 1 |
| **Two Wall Boxes on a Shared Post** | AC with cable | 2 | 1 |
| **Wall Box with Cable** | AC with cable, on a building wall only | 1 or 2 | 1 |
| **Slim Post with Socket**, **Lamppost Charger** | AC with socket | 1 | 1 |
| **Wall Box with Socket** | AC with socket, on a building wall only | 1 | 1 |
| **DC Dispenser** | DC | 1 or 2 | 1 to 3 with one EVSE, 1 or 2 with two |
| **Slim DC Dispenser**, **Compact DC Wall Charger on Stand** | DC | 1 or 2 | 1 or 2 with one EVSE, 1 with two |
| **Multi-Standard DC Dispenser** | DC | 1 | 2 or 3 |
| **Tall High-Power DC Dispenser** | DC | 1 or 2 | 1 |
| **Slim Single-Cable DC Post** | DC | 1 | 1 |

**Example.** A DC station has one EVSE with a CCS and a CHAdeMO connector. The picker offers the DC dispenser, the slim and the multi-standard dispenser and the compact wall charger. It does not offer the high-power dispenser, which has one connector per EVSE.

- A station counts as one with a socket only when it reports a socket type over OCPP 2.x, such as `sType2`. A plain `Type2` counts as a cable.
- The connectors are always drawn from the connector types of the station.
- A station with [units](https://www.evtivity.com/docs/csms/station-units), a DC station with three or more EVSEs, and the bus, megawatt and pantograph chargers of a Depot keep their automatic model.
- When the connectors of a station change and its style does not fit any more, the station goes back to the automatic model.

## Styles of a Local Controller

A Local Controller stands on the drawing where it is installed: **Wall Enclosure Beside the Switchboard** (the standard), **Enclosure on a Post**, **DIN Rail Module in the Switchboard**, **Outdoor Cabinet** or **Inside a Charger**. Where no wall stands beside the switchboard, the wall enclosure hangs on a frame.

## Next Steps

- [Equipment in the Layout](https://www.evtivity.com/docs/csms/site-layout-equipment): What the chargers, cables, readers, signs and vehicles in the 3D layout show.
- [Local Controllers](https://www.evtivity.com/docs/csms/local-controllers): Connect the stations of a site through a controller on site.
