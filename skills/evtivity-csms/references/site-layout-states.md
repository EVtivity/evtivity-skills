Generated from https://www.evtivity.com/docs/csms/site-layout-states. Do not edit.

# Station States in the Layout

The markers, legend, driver avatars, details popup and screen messages of the live layout.

## State Markers

Each station shows its state icon above it on a solid white round background, without a border. This applies on every site type, at any number of stations and in both views. **Edit** mode shows no markers. The markers and avatars shrink with the site as you zoom out, down to a readable size, and when the markers crowd each other only the state icons show.

The station names show only when you point at a station or tap it.

When several states apply, the marker shows the first in this order: **Faulted**, **In Maintenance**, **Unavailable**, **Offline**, **Reserved**, **Charging**, **EV Connected**, **Available**. **EV Connected** means that a car is plugged in and does not charge. A station in an active maintenance window shows **In Maintenance**, even though the window turns it off.

Click the station or its marker, or tap it on a touch screen, to open its details.

## Legend

One legend is under the drawing, the same in 2D and 3D. It lists only what the site has, each once:

- The charger kinds it has.
- Its batteries and solar canopies.
- The building, the street, the parking spots, or the bus bays and truck lanes of its site type.
- The states: **Faulted**, **Unavailable**, **Offline**, **Charging** and **Available**, plus **In Maintenance**, **Reserved**, **EV Connected** and **Online** when a station shows them. **Reserved** also shows while the site takes reservations.
- The connection types its stations have: **Cellular**, **Wi-Fi** and **Wired**, each with its own icon, and **Wi-Fi or Wired** for a station that did not report which.

The **Reserved** and **Maintenance** overlays carry their own text and are not in the legend.

## Connection and Signal Bars

Point at a station or its marker with a mouse to see its station ID, its state and its connection:

- Cellular, from its data plan or SIM. It also shows signal bars (0 to 4) when the station reported its signal strength.
- Wi-Fi or wired, from the network interface an OCPP 2.0.1 or 2.1 station reported.

The signal bars follow the reported RSSI:

| Bars | Reported RSSI |
|---|---|
| 4 | Above -70 dBm |
| 3 | -70 to -85 dBm |
| 2 | -86 to -100 dBm |
| 1 | -101 to -109 dBm |
| 0 | -110 dBm or below |

## Live Updates, Faults and AI Insights

The layout updates live. Station states, connector statuses, charging, power, sessions, faults and AI insights change as they happen, without a reload. A faulted station shows the fault on its own status light, in red: the light bar, lens or ring of the charger blinks, and stays steady when your system reduces motion. The **Faulted** marker shows above it. A station with an open AI insight gets a small sparkle marker beside its state marker. Click the marker to open the newest insight. You need `aiInsights:read` to see the markers.

## Summary Chip and Station List

The summary chip in the corner of the view counts the **Faulted**, **Offline** and **Charging** stations. Click a count to turn the view to the next station in that state and open its details. **Stations** in the toolbar opens the **Items** panel. Its **Stations and Controllers** part lists every station with its ID, state, power now, session energy and driver name. From 8 stations on, **Search Stations** finds one by its ID or state, for example `faulted`. Choose a station to turn the view to it, mark it with a ring and open its details. When it stands on another floor, that floor opens. Click a Local Controller in the list to turn the view to it. The list works with the keyboard, where Up and Down move between stations, and with screen readers.

## Driver Avatars

A charging car carries its driver's avatar above it: the picture on a white round background, without a ring. Click the avatar to open the session: the driver's avatar and name, the energy and cost so far, the duration, the station, **Open Session** and **Open Driver**. The energy and cost update live.

You need `sessions:read` to see session data. Without it, the car shows a plain marker that opens nothing. You need `drivers:read` to see the driver's name and avatar. Without it, the session shows a person icon instead. An avatar that would cover a station marker moves higher, or hides when there is no room.

## Station Details

Click a station or its marker to open its details.

![Station details in the 3D layout](https://www.evtivity.com/screenshots/csms/site-layout-3d-popup.png)

The popup is the same in 2D and 3D:

- The model with **DC Fast**, **Level 2**, **Level 1** or **AC**.
- The **Status** and its **Reason**.
- The **Power** now and the maximum.
- The **Allocated Limit** when load management sets one.
- The **Session Energy**.
- The **Connection**: the network type the SIM provider reported, else the data plan, with the signal bars and dBm when known.
- The **OCPP Version** when known.
- **Screen Shows**: the text on the charger screen and its source (**Display Message**, **Station Message Template** or **Default Welcome**).
- The display message.
- Each connector with its state.

**Open Station** goes to the station page. Press Escape to close the popup. The popup also lists the payment terminals paired to the station, each with its connector and whether it is online. For a simulator station, **Simulate** opens its simulator controls.

## Messages on Charger Screens

A lit charger shows a message on its screen: the station's display message, else the station message template of its state, else a welcome with your company name, such as "Welcome to EVtivity", in your CSMS language. Every charger with a screen shows it, and so does a card reader with its own screen. The message changes live.

![Display message on a charger screen](https://www.evtivity.com/screenshots/csms/site-layout-3d-screen-message.png)

A message that fits stays still. A longer one scrolls across the screen in one line, and stays still, cut short, when your system reduces motion. Point at a screen with the mouse to see a larger copy of its full text next to the pointer, with the station and the source. The station details show the same text under **Screen Shows**, also for keyboard and touch screen users.
