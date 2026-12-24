Generated from https://www.evtivity.com/docs/basics/charging-site-connection-setups. Do not edit.

# Charging Site Connection Setups

The five ways a charging site connects to EVtivity over OCPP, what the CSMS sees in each, and when station units apply.

This page shows the five ways a charging site connects to EVtivity, and what the CSMS sees in each.

OCPP 2.1 Part 1, chapter 8, describes the topologies OCPP supports. OCPP was originally used for a setup where each charging station communicates directly with the CSMS, and OCPP has no knowledge of the topology of the charging station network. How a station reaches the internet (its own LTE modem, site Wi-Fi or Ethernet) is separate from the OCPP topology.

EVtivity accepts OCPP 1.6, 2.0.1 and 2.1 stations in every setup below. What changes is what the CSMS sees: one station per charger, or one station with many EVSEs.

| Setup | OCPP 2.1 Part 1 | Who speaks OCPP to the CSMS | What the CSMS sees |
|---|---|---|---|
| 1. A station with its own internet connection | 8.1 | Each station | Each station |
| 2. Several stations sharing one internet gateway or router | 8.1 | Each station, over the shared link | Each station |
| 3. A Local Proxy | 8.2 | The proxy, on behalf of each station | Each station. The proxy is invisible |
| 4. A Local Controller with OCPP chargers | 8.3 | The controller, for each station and for itself | Each station. The controller is listed separately on the **Local Controllers** page |
| 5. A Local Controller with non-OCPP chargers (master and extender) | 8.4 | Only the master | One station with many EVSEs, or several stations |

## 1. A Station with Its Own Internet Connection

The basic, original OCPP setup (section 8.1). Each station opens its own OCPP connection to the CSMS and appears in EVtivity as one station.

**The CSMS Sees 1 Station**

- CSMS
- Charging Station

Connections:

- Charging Station <-> CSMS (OCPP)

## 2. Several Stations Sharing One Internet Gateway or Router

Several OCPP stations sit behind one shared router or LTE gateway, and each keeps its own OCPP connection. For OCPP this is still section 8.1: the router carries IP traffic only and is not an OCPP topology. Each station appears in EVtivity as one station.

**The CSMS Sees 3 Stations**

- CSMS
- Router or Gateway: network only, OCPP passes through
- Station 1
- Station 2
- Station 3

Connections:

- Router or Gateway <-> CSMS (3 OCPP connections)
- Station 1 <-> Router or Gateway (OCPP)
- Station 2 <-> Router or Gateway (OCPP)
- Station 3 <-> Router or Gateway (OCPP)

## 3. A Local Proxy

An on-site gateway relays the stations' OCPP messages to the CSMS and makes no decisions (section 8.2). The specification's example is a group of stations in an underground parking garage with little or no mobile network access. They are linked over a LAN to a central data communications unit. That unit connects to the mobile network and acts as a proxy. For the CSMS the proxy is the charging station, so each station appears in EVtivity as one station.

**The CSMS Sees 3 Stations**

- CSMS
- Local Proxy: relays OCPP
- Station 1
- Station 2
- Station 3

Connections:

- Local Proxy <-> CSMS (OCPP)
- Station 1 <-> Local Proxy (OCPP)
- Station 2 <-> Local Proxy (OCPP)
- Station 3 <-> Local Proxy (OCPP)

## 4. A Local Controller with OCPP Chargers

A Local Controller relays OCPP messages and can also act on its own, for example to impose charge limits on its stations (section 8.3). The controller has its own station identity without EVSEs or connectors, and it opens a connection to the CSMS for each station behind it. Each charger appears in EVtivity as one station. In EVtivity, you register the controller on the **Local Controllers** page. It is not counted as a station. See [Local Controllers](https://www.evtivity.com/docs/csms/local-controllers). The EVtivity Local Controller can also run in Universal mode with any OCPP CSMS. It then has no connection of its own, and the CSMS sees only the stations. See [Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-mode).

**The CSMS Sees 3 Stations and 1 Local Controller**

- CSMS
- Local Controller: relays OCPP and sends its own limits
- Station 1
- Station 2
- Station 3

Connections:

- Local Controller <-> CSMS (OCPP)
- Station 1 <-> Local Controller (OCPP and limits)
- Station 2 <-> Local Controller (OCPP and limits)
- Station 3 <-> Local Controller (OCPP and limits)

## 5. A Local Controller with Non-OCPP Chargers (Master and Extender)

The chargers do not speak OCPP themselves, and an OCPP-enabled controller abstracts them away (section 8.4). In a master and extender setup the master is that controller and the extenders are the chargers behind it. The specification allows two forms:

- **Several stations:** the master acts as one OCPP station per charger, each with its own identity. Each charger appears in EVtivity as one station.
- **One station with many EVSEs:** the master is one OCPP station, and every charger behind it is a set of EVSEs of that station. EVtivity shows one station with all its EVSEs and connectors.

In the one-station form, load management sets one power limit for the whole station (see [Load Management](https://www.evtivity.com/docs/csms/load-management)), and a master that supports OCPP smart charging shares it among its chargers.

**The CSMS Sees 1 Station with 8 EVSEs**

- CSMS
- Master: EVSE 1, 2
- Extender 1: EVSE 3, 4, no OCPP
- Extender 2: EVSE 5, 6, no OCPP
- Extender 3: EVSE 7, 8, no OCPP

Connections:

- Master <-> CSMS (OCPP)
- Extender 1 <-> Master (LAN or WLAN)
- Extender 2 <-> Master (LAN or WLAN)
- Extender 3 <-> Master (LAN or WLAN)

## Station Units

Station units apply only to setup 5 in its one-station form. A unit groups the EVSEs of one station by physical charger:

- Drivers see each charger with its own name in the portal and the app.
- The site layout draws each charger.
- Roaming partners receive the unit name as the EVSE `physical_reference`.

Sessions, OCPP commands and billing stay with the station. In every other setup each charger is already its own station, so units are not needed.

A unit is a grouping in the CSMS only. It is not an OCPP or OCPI object: the OCPP model stays station, EVSE and connector.

## Next Steps

- [Units](https://www.evtivity.com/docs/csms/station-units) to set up station units on the Stations page
- [EVSEs and Connectors](https://www.evtivity.com/docs/basics/evses-and-connectors) for how OCPP numbers EVSEs and connectors in each version
