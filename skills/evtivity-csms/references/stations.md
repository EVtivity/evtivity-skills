Generated from https://www.evtivity.com/docs/csms/stations. Do not edit.

# Stations

Register charging stations, manage connectors, and configure OCPP settings.

## Overview

Stations represent physical charging hardware that communicates with the CSMS over OCPP 1.6, 2.0.1 or 2.1. Each station has one or more EVSEs (Electric Vehicle Supply Equipment), and each EVSE has one or more connectors. The CSMS manages the full lifecycle: registration, real-time monitoring, configuration, security, and certificate management.

![Stations list with the status, model, site and connectors of each station](https://www.evtivity.com/screenshots/csms/stations-list.png)

## Find a Station

The search matches any part of a station's station ID, internal ID, model, serial number, site name or vendor name. It finds a station ID as a person says it, without case, separators and leading zeros: `cs 955` finds `CS-0955`. It runs as you type, after a short pause, and stays in the page address, so a reload or a shared link keeps it.

Filter the list with these fields. A station must match all the filters you set.

| Filter | Choices |
|---|---|
| **Sites** | One of your sites |
| **Status** | **Charging**, **EV Connected**, **Reserved**, **Available**, **Faulted**, **Unavailable** |
| **Connectivity** | **Online**, **Offline** |
| **Onboarding Status** | **Pending**, **Accepted**, **Blocked** |
| **Type** | **Simulators**, **Real Stations** |
| **AI Insights** | **In Scope**, **Suppressed** |

The filters stay in the page address too. The faults number on the Dashboard opens the list filtered to stations with a fault.

The list marks blocked and pending stations with a badge. It shows each station's connectors as icons. For a station with [units](https://www.evtivity.com/docs/csms/station-units), the icons are grouped by unit and the unit count, such as **8 Units**, shows under the model.

![Stations list with a station divided into units](https://www.evtivity.com/screenshots/csms/stations-list-units.png)

## In This Section

- [Create a Station](https://www.evtivity.com/docs/csms/station-create): Add a charging station to the CSMS, so it can connect over OCPP.
- [Station Page](https://www.evtivity.com/docs/csms/station-page): Every tab of the station page, what it shows and which permission it needs.
- [Station Status](https://www.evtivity.com/docs/csms/station-status): What the onboarding status and the station status mean, and how to approve or block a station.
- [EVSEs and Connectors](https://www.evtivity.com/docs/csms/station-evses): Add, edit, retire and delete the EVSEs and connectors of a station.
- [Station Units](https://www.evtivity.com/docs/csms/station-units): Split one OCPP station into the charger boxes that drivers see.
- [Station Passwords](https://www.evtivity.com/docs/csms/station-passwords): Change or rotate the Basic Auth password of a station, and what happens after wrong passwords.
- [Security Profiles](https://www.evtivity.com/docs/csms/security-profiles): What each OCPP security profile protects and which one to choose.
- [Change a Security Profile](https://www.evtivity.com/docs/csms/security-profile-change): Move a station to another security profile.
- [Station QR Codes](https://www.evtivity.com/docs/csms/station-qr-codes): Print static QR codes and set up dynamic QR codes for a station.
- [OCPP Commands](https://www.evtivity.com/docs/csms/ocpp-commands): Send OCPP commands to a station and read the answers.

## Connector Types

| Type | Description |
|------|-------------|
| CCS1 | Combined Charging System, Combo 1 (North America) |
| CCS2 | Combined Charging System, Combo 2 (Europe) |
| CHAdeMO | DC fast charging (common in Japan) |
| Type2 | AC charging (European standard) |
| Type1 | AC charging (North American standard) |
| GBT | AC/DC charging (Chinese standard) |
| Tesla | Tesla proprietary connector |
| NACS | North American Charging Standard |

## Next Steps

- [Create a Station](https://www.evtivity.com/docs/csms/station-create) to add your first station
- [Station Onboarding](https://www.evtivity.com/docs/setup/station-onboarding) to connect and approve it, step by step
- [A Station Does Not Connect](https://www.evtivity.com/docs/troubleshooting/station-does-not-connect) when it stays offline
