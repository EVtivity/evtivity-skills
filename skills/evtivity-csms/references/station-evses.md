Generated from https://www.evtivity.com/docs/csms/station-evses. Do not edit.

# EVSEs and Connectors

Add, edit, retire and delete the EVSEs and connectors of a station.

The **EVSE & Connectors** tab of a station lists its EVSEs and connectors. Each connector shows its current status with a color-coded badge. A connected station reports its EVSEs and connectors, and the CSMS adds them. Here you add missing ones, edit connector types and power ratings, and retire or delete hardware.

## Before You Start

- You have the `stations:write` permission.
- The station exists. See [Create a Station](https://www.evtivity.com/docs/csms/station-create).

## Add an EVSE or Connector

1. Open the station and select the **EVSE & Connectors** tab.
2. Click **Create EVSE**. To add another connector to an existing EVSE, open the menu of the EVSE card (the three dots) and click **Create Connector** instead.
3. Enter the EVSE ID and the connector ID.
4. Select the **Connector Type**, and enter the max power (kW) and the max current (A).
5. Click **Create**.

![EVSE & Connectors tab with the status, type and max power of each connector](https://www.evtivity.com/screenshots/csms/station-connectors-tab.png)

The menu of each EVSE card holds the actions you need less often: **Create Connector**, **Edit EVSE**, **Retire EVSE** or **Restore EVSE**, and **Delete EVSE**. **Stop Active Session** and the status refresh stay as buttons on the card. The EVSE card of a faulted connector shows the cause the station named.

The [Connector Status](https://www.evtivity.com/docs/csms/connector-status) page explains each status and its color.

EVSE numbers are unique per station, and connector numbers are unique per EVSE.

To group the EVSEs of the station by physical charger box, add [units](https://www.evtivity.com/docs/csms/station-units#manage-units) on this tab.

On a simulator station, the paired simulator follows these changes: an added, edited or deleted EVSE or connector is changed in the simulator too, so a deleted plug does not come back with the simulator's next status report.

## Max Power

A connector the CSMS creates automatically, because the station reported a connector it did not know, starts without a max power. OCPP 2.0.1 and 2.1 stations fill it in from their configuration report (`NotifyReport`, the `maxLimit` of the `EVSE` component's `Power` variable). The report never replaces a value an operator set. OCPP 1.6 has no equivalent report.

A connector without a max power shows a **Max power unknown** badge. Load management cannot cap the connector at its rating until you set it, so it caps the connector at its equal share of the circuit. Click **Edit EVSE** in the menu of the EVSE card to set the max power.

NACS, GB/T and Tesla connectors need a max power when you create or edit them. The power decides whether the connector is AC (22 kW or less) or DC (above 22 kW), and so which AC or DC tariffs price it. The form says so below the **Max Power** field. Connectors the station reports are not refused.

## Retire an EVSE or Connector

**Retire EVSE** and **Retire Connector** take hardware out of service and keep its history. Drivers and roaming partners no longer see it, and it takes no new sessions or reservations. The station status and uptime leave it out, and the station is told it is Inoperative. A retired EVSE or connector shows a **Retired** badge, and **Restore EVSE** or **Restore Connector** puts it back in service. Retire is refused while the hardware is in use or holds an active or upcoming reservation. Delete is only for hardware without history: retire an EVSE or connector that sessions, reservations or meter values refer to. A status report the station sends for a retired connector is stored, and the connector stays retired until you restore it.

## Delete an EVSE or Connector

The CSMS keeps an EVSE or connector that has charging history. Deleting one that sessions, reservations or meter values refer to fails with `409 EVSE_HAS_HISTORY`: retire it instead. Deleting one that is in use fails with `409 CONNECTOR_OCCUPIED`. The page shows the reason.

## OCPP 1.6 Stations

An OCPP 1.6 station has no EVSEs. The CSMS stores connector N as EVSE N with a single connector N.

- In the **Create EVSE** dialog, the connector number follows the EVSE number and cannot be edited.
- The **Create Connector** button is hidden, because a 1.6 EVSE holds exactly one connector.
- `POST /v1/stations/:id/evses` and `POST /v1/stations/:id/evses/:evseId/connectors` return `400 CONNECTOR_ID_MISMATCH` when the request breaks this rule.

## Next Steps

- [Station Units](https://www.evtivity.com/docs/csms/station-units) to group the EVSEs by charger box
- [Load Management](https://www.evtivity.com/docs/csms/load-management) to keep the station within its circuit
- [Station QR Codes](https://www.evtivity.com/docs/csms/station-qr-codes) to print a code for each EVSE
