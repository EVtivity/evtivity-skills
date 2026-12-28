Generated from https://www.evtivity.com/docs/csms/connector-status. Do not edit.

# Connector Status

Every status a connector can have, for OCPP 1.6 and OCPP 2.1.

Each connector reports one of 13 distinct status values across the two protocols. OCPP 1.6 sends fine-grained statuses directly via `StatusNotification`. OCPP 2.1 sends only five coarse `StatusNotification` values (Available, Occupied, Reserved, Unavailable, Faulted). It conveys finer-grained activity through `chargingState` on `TransactionEvent` (Charging, EVConnected, SuspendedEV, SuspendedEVSE, Idle). The CSMS writes that state back into the same connector status field.

For the status of the whole station, see [Station Status](https://www.evtivity.com/docs/csms/station-status).

## OCPP 1.6 Statuses

All 9 values come directly from `StatusNotification`.

| Status | Description |
|---|---|
| available | No vehicle connected, ready for a session |
| preparing | Cable connected, vehicle identified, energy not yet flowing |
| charging | Actively delivering energy to the vehicle |
| suspended_ev | Charging paused by the vehicle (e.g., battery full) |
| suspended_evse | Charging paused by the station (e.g., load management) |
| finishing | Charging session ended, cable still connected. Cleared when the driver unplugs. |
| reserved | Held for a specific driver via ReserveNow |
| unavailable | Taken out of service |
| faulted | Hardware or software error |

## OCPP 2.1 Statuses

Five coarse values come from `StatusNotification`. Six fine-grained values come from `chargingState` enrichment on `TransactionEvent`.

| Status | Source | Description |
|---|---|---|
| available | StatusNotification | No vehicle connected, ready for a session |
| occupied | StatusNotification | Cable connected; the connector is in use. `chargingState` carries the actual activity (charging, idle, etc.). On its own, `occupied` does not mean energy is flowing. |
| reserved | StatusNotification | Held for a specific driver via ReserveNow |
| unavailable | StatusNotification | Taken out of service |
| faulted | StatusNotification | Hardware or software error |
| charging | chargingState=Charging | Actively delivering energy to the vehicle |
| ev_connected | chargingState=EVConnected | Vehicle connected, no energy flowing: before charging starts, or after it ends until the driver unplugs. |
| suspended_ev | chargingState=SuspendedEV | Charging paused by the vehicle (e.g., battery full) |
| suspended_evse | chargingState=SuspendedEVSE | Charging paused by the station (e.g., load management) |
| idle | chargingState=Idle | Transaction active, vehicle not drawing power |
| discharging | chargingState=Discharging | Vehicle-to-grid (V2G) discharge in progress. Not a standard OCPP 2.1 value: it shows only for a station that sends it. |

After a session stops, OCPP 2.1 connectors stay at `occupied` (with `chargingState=EVConnected`) until the driver unplugs. The OCPP 1.6 equivalent of that post-stop state is `finishing`.

## Colors in the Dashboard

The **EVSE & Connectors** tab of a station shows each status as a colored badge:

| Status | Color | Description |
|--------|-------|-------------|
| available | Blue | Ready for use |
| charging | Green | Actively charging |
| occupied | Blue | In use (OCPP 2.0.1 and 2.1) |
| preparing | Cyan | Cable plugged in, not yet charging |
| ev_connected | Cyan | EV connected (OCPP 2.0.1 and 2.1) |
| reserved | Orange | Reserved for a driver |
| suspended_ev | Yellow | Paused by vehicle |
| suspended_evse | Yellow | Paused by station |
| idle | Yellow | Transaction active, no energy demand |
| finishing | Violet | Session ending |
| discharging | Green | V2G energy flow |
| faulted | Red | Hardware fault |
| unavailable | Gray | Out of service |

When a connector is faulted, its EVSE card shows the last fault with the cause the station named and its time. The **Details** tab of the station lists the same faults for 30 days. See [Station Page](https://www.evtivity.com/docs/csms/station-page#details).

## Words and Colors

The CSMS shows operators the OCPP terms. The driver portal and the mobile app show drivers plain words, and other colors: green is a connector to use, blue one in use, and red one that does not work.

| Status | CSMS | Color in the CSMS | Portal and App | Color for Drivers |
| --- | --- | --- | --- | --- |
| available | Available | Blue | Available | Green |
| reserved | Reserved | Orange | Reserved | Orange |
| preparing | Preparing | Cyan | Preparing | Cyan |
| occupied | Occupied | Blue | Plugged In | Blue |
| ev_connected | EV Connected | Cyan | Plugged In | Cyan |
| charging | Charging | Green | Charging | Blue |
| discharging | Discharging | Green | Discharging | Blue |
| suspended_ev | Suspended EV | Yellow | Paused by the Car | Yellow |
| suspended_evse | Suspended EVSE | Yellow | Paused by the Charger | Yellow |
| idle | Idle | Yellow | Idle | Yellow |
| finishing | Finishing | Violet | Unplug to Finish | Violet |
| unavailable | Unavailable | Gray | Unavailable | Red |
| faulted | Faulted | Red | Faulted | Red |

## What Each Status Allows

EVtivity decides from these statuses in the same way for OCPP 1.6, 2.0.1 and 2.1.

| Status | Car Plugged In | Driver Can Start | Delete or Retire | Status for Roaming Partners |
| --- | --- | --- | --- | --- |
| available | No | Yes | Yes | `AVAILABLE` |
| reserved | No | No | Yes | `RESERVED` |
| preparing | Yes | Yes | No | `CHARGING` |
| occupied | Yes | Yes | No | `CHARGING` |
| ev_connected | Yes | Yes | No | `CHARGING` |
| charging | Yes | No | No | `CHARGING` |
| discharging | Yes | No | No | `CHARGING` |
| suspended_ev | Yes | No | No | `CHARGING` |
| suspended_evse | Yes | No | No | `CHARGING` |
| idle | Yes | No | No | `CHARGING` |
| finishing | Yes | Yes | Yes | `BLOCKED` |
| unavailable | As before | No | Yes | `INOPERATIVE` |
| faulted | As before | No | Yes | `OUTOFORDER` |

**As before** means that a faulted or unavailable connector says nothing about the cable. The site layout keeps the car the connector had. A driver can also start on a reserved connector that they reserved.

## One Status for Several Connectors

A station, a station unit or an EVSE with several connectors shows one status. The first one in the list that applies wins:

- **Operators**: charging, EV connected, reserved, faulted, available, unavailable. **Available** needs one free connector, not all of them.
- **Drivers**, for each EVSE: in use, reserved, available, faulted, unavailable. A faulted connector does not hide a free one next to it.
- **Roaming partners**, for each EVSE: `OUTOFORDER`, `CHARGING`, `BLOCKED`, `RESERVED`, `INOPERATIVE`, `AVAILABLE`.
