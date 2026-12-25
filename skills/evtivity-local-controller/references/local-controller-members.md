Generated from https://www.evtivity.com/docs/csms/local-controller-members. Do not edit.

# Local Controller Members

Connect stations through a Local Controller and back to the CSMS directly, and see what the member list and the station page show.

This page shows you how to connect a station through a Local Controller, and how to connect it to the CSMS directly again.

## Overview

A **member** is a station that connects through a Local Controller. When a station joins, the CSMS stores the membership, sends the controller its new member list and then gives the station the controller's address. When the controller does not accept the list, or the station refuses the new address, the CSMS undoes the membership.

The member keeps its own identity and credentials. In the CSMS it stays an ordinary station with its own page, sessions and commands. Its page shows **This station connects through local controller** with the controller's name.

## Before You Start

- The controller is registered and online. See [Register a Local Controller](https://www.evtivity.com/docs/csms/local-controller-register).
- You need `stations:write` and `settings.stationConfig:write`.
- The station belongs to the controller's site and uses security profile 2 or 3. To change the profile first, see [Change a Security Profile](https://www.evtivity.com/docs/csms/security-profile-change). It is not a member of another controller.
- The station trusts the CA that signed the controller's server certificate. Install the CA certificate on the station first, from the station's **Certificates** tab with the type **CSMS Root Certificate**. You can copy it from the **Local Controller CA** card in Settings.
- While the controller manages a delegated panel, the station must be on a circuit under that panel.

A controller holds at most 200 members. Simulated stations can be members too. See [Try It Without a Charger](https://www.evtivity.com/docs/csms/local-controller-try#evtivity-mode).

## Add a Member

You can add a member from the controller page or from the station page.

### From the Controller Page

1. Open the controller page and click the **Members** tab.
2. Select the **Station**. The list shows the stations of this site that use security profile 2 or 3 and belong to no Local Controller. **No station of this site can join** means none qualifies. Raise the security profile of any other station first, on its **Security** tab.
3. Click **Add Member**.

![The Members tab with the stations that connect through the controller.](https://www.evtivity.com/screenshots/csms/local-controller-members.png)

### From the Station Page

1. Open the station page.
2. Click **Connect Through Local Controller**.
3. Select the **Local Controller**. The list shows the controllers of the station's site.
4. For an OCPP 2.0.1 station, select the **Network Interface** the station uses.
5. Click **Connect Through Local Controller**.

![The Connect Through Local Controller dialog on a station page.](https://www.evtivity.com/screenshots/csms/station-connect-local-controller.png)

### What You'll See

- A connected OCPP 2.x station gets the controller's address and restarts when idle. The message **The station got the new address and connects there when idle.** appears.
- An OCPP 1.6 station or an offline station shows **Enter this address on the station:** with the controller's `wss://` address. Enter it in the station's own setup.
- When the controller has not connected yet, the message says that its address is not known. The address shows on the controller page once the controller connects. Enter it on the station then.

The station then appears on the controller's **Members** tab with its **Status**, **OCPP Version** and **Security Profile**, and the **Member List** on the **Details** tab shows **Current**.

## Connect a Station Directly Again

A station leaves its controller from its own page.

1. Open the station page.
2. Click **Connect Directly**.
3. For an OCPP 2.0.1 station, select the **Network Interface**.
4. Click **Connect Directly**.

A connected OCPP 2.x station gets the CSMS address and restarts when idle. On an OCPP 1.6 or offline station, enter the address the message shows. The CSMS then ends the membership, gives a security profile 2 station a new password, and sends the controller its new member list. It also closes the connection the controller still holds for the station. A station that is charging then stays offline in the CSMS until its session ends and it restarts with the new address. It keeps its session data and sends it afterwards.

The controller relayed the station password on every connection, so the CSMS changes it when the station leaves. A connected station gets the new password at once, an OCPP 1.6 station included. When the station is offline or refuses it, the leave still completes and a message asks you to change the password: open the station page and set a new password under **Security**. From then on, the station downloads campaign firmware from the firmware URL again.

The CSMS refuses to let a station leave, with `409`, while:

- The station is on a circuit under the controller's delegated panel. Move it off the panel, or end the delegation first. See [Local Power Sharing](https://www.evtivity.com/docs/csms/local-controller-power-sharing).
- The controller still holds transaction messages of the station that it has not delivered. Wait until the controller delivers them.

## Rules for Members

- A member cannot move to another site. The CSMS refuses the site change, and the same applies to the controller.
- A station joins with only the controller's `wss://` address, on its DNS name and TLS port.
- A security profile 2 member signs in with its own password, which the controller relays to the CSMS. For a security profile 3 member, the controller connects to the CSMS with its own client certificate. The CSMS accepts it only when the member belongs to that controller, the controller is not blocked and the member is at the controller's site.

## Next Steps

- [Local Power Sharing](https://www.evtivity.com/docs/csms/local-controller-power-sharing)
- [Local Controller Offline Operation](https://www.evtivity.com/docs/csms/local-controller-offline)
- [Set Up the Local Controller CA](https://www.evtivity.com/docs/csms/local-controller-ca#install-the-ca-on-members)
