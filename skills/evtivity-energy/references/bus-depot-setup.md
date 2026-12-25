Generated from https://www.evtivity.com/docs/integrations/bus-depot-setup. Do not edit.

# Set Up a Bus Depot System

Prepare the depot, create the depot system in the CSMS and give your vendor the connection details.

On this page you prepare a depot, create the depot system in the CSMS and give your vendor what it needs to connect.

## Before You Start

- You need `settings.integrations:write` and access to every site.
- On Kubernetes and AWS, the API is reachable over TLS, and the proxy in front of it is trusted. See [Bus Depot Systems](https://www.evtivity.com/docs/integrations/bus-depot-systems).
- With Docker Compose, the web server of the dashboard passes the bus depot interface to the API. The address the CSMS shows works as it is: `ws://`, or `wss://` when you open the dashboard over HTTPS.

## Step 1: Prepare the Depot

The depot must be a site whose **Site Type** is **Depot**. See [Sites](https://www.evtivity.com/docs/csms/sites). Each bus must be a vehicle of a driver of a fleet that charges at the depot, with the body type bus, its VIN and its battery capacity. The fleet holds a station of the depot (**Stations** tab of the fleet). See [Fleets](https://www.evtivity.com/docs/csms/fleets) and [Set Vehicle Battery Data](https://www.evtivity.com/docs/csms/route-aware-setup#step-2-set-vehicle-battery-data).

Turn on **Fleet Charging** and choose the **Departure Aware** strategy on the depot's **Load Management** tab, so the requests are planned. See [Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-setup).

## Step 2: Turn On the Bus Depot Interface

Open **Settings** > **Integrations & Features** > **Bus Depot Systems** and turn on **Accept Bus Depot Connections**. It is off by default. While it is off, EVtivity refuses every bus depot system connection. Turning it off closes the open connections at once.

![Bus Depot Systems tab with the Bus Depot Interface and the list of depot systems](https://www.evtivity.com/screenshots/csms/settings-depot-systems.png)

## Step 3: Create a Depot System

1. On the same tab, click **Add Bus Depot System**.
2. Fill in the fields in the table below.
3. Create the depot system and copy the password.

| Field | Description |
|-------|-------------|
| System ID | The ID the depot system sends in every message. It is also its sign-in user name. Visible ASCII characters, at most 255, no space and no colon. Each depot system has its own. |
| Name | The name shown in the CSMS |
| Type | BMS (depot management system) or ITCS |
| Depots | The Depot sites it sends requests for |

EVtivity generates the password and shows it once, after the create. Copy it then. EVtivity stores only a hash of it, so nobody can read it later. When the password is lost, set a new one: the old password stops working and the open connection closes.

## Step 4: Give the Vendor the Connection Details

| Detail | Value |
|--------|-------|
| URL | The **WebSocket URL** the **Bus Depot Systems** tab shows, for example `wss://<api host>/vdv463` |
| WebSocket subprotocol | `v1.463.vdv.de` |
| User name | The **System ID** |
| Password | The password shown at the create |

The depot system signs in with HTTP Basic authentication. One connection per depot system is live at a time: a new connection replaces the older one.

When the vendor is ready, open the depot system and turn on **Accept Connections**. A new depot system starts turned off, and EVtivity refuses its connection until you turn it on.

## Step 5: Tune the Timings

Each depot system has its own timings. The defaults suit most systems.

| Timing | Range | Default | Meaning |
|--------|-------|---------|---------|
| Information Interval (Seconds) | 10 to 600 s | 30 s | Time between two charging information messages |
| Confirmation Timeout (Seconds) | 5 to 120 s | 30 s | Time EVtivity waits for a confirmation before it sends a message again |
| Retries | 0 to 10 | 3 | Times a message is sent again before the connection closes |
| Silence Timeout (Seconds) | 30 to 900 s | 180 s | Silence after which the connection closes |

EVtivity also pings the depot system every 30 seconds.

## Change or Delete a Depot System

On the depot system page you can:

- Edit its name, timings and depots. A depot must be a Depot site (`400 DEPOT_SYSTEM_SITE_NOT_DEPOT`).
- Turn it on or off. Off closes its connection.
- Set a new password. The old one stops working at once.
- Delete it. Its connection closes.

![Depot system page with its connection and settings](https://www.evtivity.com/screenshots/csms/settings-depot-system-detail.png)

Removing a depot, disabling the system, a new password and a delete close its open connection. Two depot systems cannot share a presystem ID (`409 DEPOT_SYSTEM_ID_IN_USE`).

## Next Steps

- [Bus Depot Charging Requests](https://www.evtivity.com/docs/integrations/bus-depot-requests) for what a request can hold and why one is refused
- [Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-charging) to follow the departures of the depot
