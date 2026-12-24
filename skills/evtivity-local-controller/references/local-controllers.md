Generated from https://www.evtivity.com/docs/csms/local-controllers. Do not edit.

# Local Controllers

Learn what an OCPP Local Controller does, and when a site needs one.

This page explains what a Local Controller is, what it does for a site and when to use one.

## Overview

A Local Controller is a site gateway between your charging stations and the CSMS. The stations connect to the controller, and the controller relays the OCPP messages between each station and the CSMS. A CSMS command that could lift the controller's own limit on a station waits until the other stations leave room for it. When the internet connection of the site fails, the controller keeps the site running:

- Drivers still start sessions with their RFID cards, checked against the controller's Local Authorization List and Authorization Cache.
- The controller keeps sharing power among its stations within the last budget the CSMS sent.
- The controller stores the transaction messages of its stations and sends them to the CSMS when the connection is back, so every session is billed.

The stations behind a controller are its **members**. The CSMS stays the single authority for them: it sees each member as an ordinary station, sends every command to it through the controller, and sets the limits of the members.

The EVtivity Local Controller runs in one of two modes. In **EVtivity mode**, which this section covers, the EVtivity CSMS registers and manages the controller. In **Universal mode**, the controller works with any OCPP CSMS and you set it up on its own admin page. See [Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-mode). The EVtivity CSMS also accepts controllers from other vendors that follow the Open Charge Alliance application note. See [Controllers From Other Vendors](https://www.evtivity.com/docs/csms/local-controller-other-vendors).

The **Local Controllers** page lists your registered controllers. Open it from **Local Controllers** in the navigation, directly below **Stations**. It needs `stations:read`.

![The Local Controllers list with the identity, site, status, version and members of each controller.](https://www.evtivity.com/screenshots/csms/local-controllers.png)

## In This Section

- [How a Local Controller Works](https://www.evtivity.com/docs/csms/local-controller-how-it-works): A plain overview of what a Local Controller does online and offline, its two modes, and the safety rules it follows, station certificates included.
- [Turn On Local Controllers](https://www.evtivity.com/docs/csms/local-controller-turn-on): Turn the Local Controllers feature on in the settings, and see what the CSMS does while it is off.
- [Try It Without a Charger](https://www.evtivity.com/docs/csms/local-controller-try): Test the EVtivity Local Controller in both modes on one machine, with the CSMS from the Quick Start and simulated stations.
- [Prepare the Gateway](https://www.evtivity.com/docs/csms/local-controller-gateway): Create the folders, the passphrase, the key files and the first server certificate the EVtivity Local Controller needs on its gateway.
- [EVtivity Mode](https://www.evtivity.com/docs/csms/local-controller-evtivity-mode): Run the EVtivity Local Controller with the EVtivity CSMS, from the CSMS setup and the bootstrap file to the member stations and power sharing.
- [Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-mode): Run the EVtivity Local Controller with any OCPP CSMS. You set the CSMS address, the stations, the panel layout and certificate sign-in for stations on its own admin page.
- [Controller Hardware](https://www.evtivity.com/docs/csms/local-controller-hardware): Pick the gateway the EVtivity Local Controller runs on, and place it so it keeps working at the site.
- [Local Controller Site Security](https://www.evtivity.com/docs/csms/local-controller-site-security): Protect a Local Controller at the site: the network, the open ports, remote access, the cabinet and what to do when a gateway is stolen.
- [Local Controller Certificates](https://www.evtivity.com/docs/csms/local-controller-certificates): How the server certificates of Local Controllers get signed, automatically or by hand, and when they expire.
- [Set Up the Local Controller CA](https://www.evtivity.com/docs/csms/local-controller-ca): Set up the CA that signs controller server certificates, install it on the member stations, and change it later.
- [Register a Local Controller](https://www.evtivity.com/docs/csms/local-controller-register): Register a Local Controller before it connects, and handle a station that reports itself as an unregistered controller.
- [Local Controller Members](https://www.evtivity.com/docs/csms/local-controller-members): Connect stations through a Local Controller and back to the CSMS directly, and see what the member list and the station page show.
- [Local Power Sharing](https://www.evtivity.com/docs/csms/local-controller-power-sharing): How a Local Controller shares one power budget among the stations of a panel, also while the CSMS is unreachable.
- [Local Controller Offline Operation](https://www.evtivity.com/docs/csms/local-controller-offline): See what a site with a Local Controller does while the CSMS is unreachable, which alerts you get, and what happens when the site is back.
- [Local Controller Firmware](https://www.evtivity.com/docs/csms/local-controller-firmware): Serve station firmware from a Local Controller in a firmware campaign.
- [Local Controller Troubleshooting](https://www.evtivity.com/docs/csms/local-controller-troubleshooting): Find the cause and the fix when a station, a session or a command behind a Local Controller does not work.
- [Controllers From Other Vendors](https://www.evtivity.com/docs/csms/local-controller-other-vendors): Connect an OCA Local Controller from another vendor to the EVtivity CSMS, and see what works with it today.
- [Local Controller Conformance](https://www.evtivity.com/docs/conformance/local-controller-requirements): see each requirement of the Open Charge Alliance (OCA) document on Local Controllers and the tests that cover it.

## When to Use a Local Controller

Use a Local Controller when a site must keep charging and billing correctly through internet outages, for example:

- A bus or truck depot where vehicles must charge overnight even when the uplink fails.
- A parking garage with a weak cellular connection, where drivers start sessions with RFID cards.
- A site whose panel is smaller than the sum of its stations, so power sharing must continue offline.

A site with a reliable connection and no shared panel limit does not need one. Each station can connect to the CSMS directly.

## How It Works

| Term | Meaning |
|---|---|
| Local Controller | The gateway at the site. In the CSMS it has its own OCPP identity, its own connection and a DNS name stations reach it at. |
| Member | A station that connects through the controller. A member belongs to the controller's site and uses security profile 2 or 3. |
| Member list | The list of stations the controller admits. The CSMS sends it after every membership change and when the controller boots. |
| Server certificate | The TLS certificate stations check when they connect to the controller. It names only the controller's DNS name and is valid for at most 90 days. |
| Local Controller CA | Your certificate authority (CA) that signs the controller server certificates automatically. |
| Delegated panel | A panel of the site's load management tree whose stations the controller manages. The CSMS sends the controller one power budget for that panel. |

Example: a depot has one controller, `lc01.depot.example.com`, and 12 stations on one 200 A panel at 400 V three-phase. The 12 stations join the controller as members. You delegate the panel to the controller. The CSMS sends the controller one budget of at most 200 A x 230 V x 3 phases = 138 kW, and the controller divides it among the 12 stations. When the uplink fails, the controller keeps the stations within that budget, and the sessions reach the CSMS when it is back.

A controller does not appear in the station lists, counts, maps, reports or roaming publications. Its own station page, with its connection, logs and commands, opens from the controller page.

A controller holds at most 200 members.

## Dashboard Charts

While Local Controllers are on, the [Dashboard](https://www.evtivity.com/docs/csms/dashboard-optional-charts#local-controllers) offers three charts, hidden by default: the controllers and their members online and offline, the held messages and link drops of each controller, and the zone budget of each delegated panel beside what its members draw. Add them with **Customize**.

![The Dashboard charts with the controller status and the budget of each controller beside what its members draw.](https://www.evtivity.com/screenshots/csms/dashboard-local-controllers.png)

## Next Steps

- [How a Local Controller Works](https://www.evtivity.com/docs/csms/local-controller-how-it-works)
- [Turn On Local Controllers](https://www.evtivity.com/docs/csms/local-controller-turn-on)
- [EVtivity Mode](https://www.evtivity.com/docs/csms/local-controller-evtivity-mode)
