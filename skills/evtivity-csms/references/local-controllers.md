Generated from https://www.evtivity.com/docs/csms/local-controllers. Do not edit.

# Local Controllers

Learn what an OCPP Local Controller does, when a site needs one, and how to turn the feature on in the CSMS.

This page explains what a Local Controller is, when to use one and how to turn the feature on.

## Overview

A Local Controller is a site gateway between your charging stations and the CSMS. The stations connect to the controller, and the controller relays the OCPP messages between each station and the CSMS. A CSMS command that could lift the controller's own limit on a station waits until the other stations leave room for it. When the internet connection of the site fails, the controller keeps the site running:

- Drivers still start sessions with their RFID cards, checked against the controller's Local Authorization List and Authorization Cache.
- The controller keeps sharing power among its stations within the last budget the CSMS sent.
- The controller stores the transaction messages of its stations and sends them to the CSMS when the connection is back, so every session is billed.

The stations behind a controller are its **members**. The CSMS stays the single authority for them: it sees each member as an ordinary station, sends every command to it through the controller, and sets the limits of the members.

The EVtivity Local Controller runs in one of two modes. In **EVtivity mode**, which this section covers, the EVtivity CSMS registers and manages the controller. In **Universal mode**, the controller works with any OCPP CSMS and you set it up on its own admin page. See [Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-mode). The EVtivity CSMS also accepts controllers from other vendors that follow the Open Charge Alliance application note. See [Controllers From Other Vendors](https://www.evtivity.com/docs/csms/local-controller-other-vendors).

The **Local Controllers** page lists your registered controllers. Open it from **Local Controllers** in the navigation, directly below **Stations**. It needs `stations:read`.

![The Local Controllers list with the identity, site, status, version and members of each controller.](https://www.evtivity.com/screenshots/csms/local-controllers.png)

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

## Turn On Local Controllers

Local Controllers are off by default. While the setting is off, the **Local Controllers** page leaves the navigation, every local controller action answers `400 LOCAL_CONTROLLER_DISABLED`, and so do the station page actions and the OCPP commands for a controller. The CSMS refuses a controller's own connection with `403`, and does no controller work: it sends no member lists, signs no controller certificates and sends no controller alerts. A station that reports itself as a local controller boots as an ordinary station. Registered controllers and their members stay stored.

1. Open **Settings** and click the **Integrations & Features** tab.
2. Click the **Station** tab.
3. On the **Local Controllers** card, turn on **Enable Local Controllers**.

After you turn it on, the **Local Controller CA** card appears below the switch, and **Local Controllers** shows in the navigation.

![The Local Controllers switch and the configured Local Controller CA in the settings.](https://www.evtivity.com/screenshots/csms/settings-local-controllers.png)

## Dashboard Charts

While Local Controllers are on, the [Dashboard](https://www.evtivity.com/docs/csms/dashboard#local-controllers) offers three charts, hidden by default: the controllers and their members online and offline, the held messages and link drops of each controller, and the zone budget of each delegated panel beside what its members draw. Add them with **Customize**.

![The Dashboard charts with the controller status and the budget of each controller beside what its members draw.](https://www.evtivity.com/screenshots/csms/dashboard-local-controllers.png)

## Next Steps

1. [How a Local Controller Works](https://www.evtivity.com/docs/csms/local-controller-how-it-works): the modes and the rules the controller follows.
2. [Try It Without a Charger](https://www.evtivity.com/docs/csms/local-controller-try): test the controller with simulated stations on one machine.
3. [Controller Hardware](https://www.evtivity.com/docs/csms/local-controller-hardware): pick the gateway the controller runs on.
4. [Prepare the Gateway](https://www.evtivity.com/docs/csms/local-controller-gateway): create the key files and the first certificate.
5. [Local Controller Site Security](https://www.evtivity.com/docs/csms/local-controller-site-security): protect the gateway and its network.
6. [EVtivity Mode](https://www.evtivity.com/docs/csms/local-controller-evtivity-mode): set the controller up with the EVtivity CSMS, step by step.
7. [Local Controller Certificates](https://www.evtivity.com/docs/csms/local-controller-certificates): set up the Local Controller CA.
8. [Register a Local Controller](https://www.evtivity.com/docs/csms/local-controller-register): add the controller before it connects.
9. [Local Controller Members](https://www.evtivity.com/docs/csms/local-controller-members): connect stations through the controller.
10. [Local Power Sharing](https://www.evtivity.com/docs/csms/local-controller-power-sharing): hand a panel to the controller.
11. [Local Controller Offline Operation](https://www.evtivity.com/docs/csms/local-controller-offline): what you see while a site is cut off.
12. [Local Controller Firmware](https://www.evtivity.com/docs/csms/local-controller-firmware): update stations and the controller.
13. [Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-mode): run the controller with any OCPP CSMS.
14. [Certificates in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-certificates): sign stations in with certificates.
15. [Controllers From Other Vendors](https://www.evtivity.com/docs/csms/local-controller-other-vendors): connect another vendor's controller.
16. [Local Controller Conformance](https://www.evtivity.com/docs/conformance/local-controller-requirements): see each requirement of the Open Charge Alliance (OCA) document on Local Controllers and the tests that cover it.
