Generated from https://www.evtivity.com/docs/csms/local-controller-universal-mode. Do not edit.

# Universal Mode

Run the EVtivity Local Controller with any OCPP CSMS. You set the CSMS address, the stations, the panel layout and certificate sign-in for stations on its own admin page.

This page explains Universal mode, in which the EVtivity Local Controller works with any OCPP CSMS, and how it differs from EVtivity mode.

## Overview

In **Universal mode**, the controller works with any OCPP CSMS, EVtivity or another. It has no login of its own at the CSMS. It opens one connection to the CSMS for each station, under the station's own identity and password, so the CSMS sees only ordinary stations. You set the controller up on its **admin page**, a web page the controller serves on the site network.

The Open Charge Alliance (OCA) application note on Local Controllers allows this: a controller without its own connection to the CSMS may be configured through a different channel. The admin page is that channel.

A new controller starts in Universal mode. The other mode, **EVtivity mode**, lets the EVtivity CSMS set the controller up. See [How a Local Controller Works](https://www.evtivity.com/docs/csms/local-controller-how-it-works#two-modes).

![The Status page with Universal mode, the CSMS, 0 of 4 stations connected, power sharing on with a 110.4 kW budget, Profile 3 on with 1 CA and 1 refused certificate.](https://www.evtivity.com/screenshots/csms/lc-admin-status.png)

## In This Section

- [Start the Controller in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-start): Start the EVtivity Local Controller in Universal mode, set up its admin page and connect it to your CSMS.
- [Panel Layout in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-layout): Enter the panel, its circuits and its stations on the admin page, so the controller shares the power among them.
- [Connect Stations in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-stations): Choose which stations the controller admits, set how RFID cards work offline, and point the stations at the controller.
- [Charging Limits From Your CSMS](https://www.evtivity.com/docs/csms/local-controller-universal-limits): What your CSMS notices when it sets charging limits on a station behind a controller in Universal mode.
- [Certificates in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-certificates): Sign stations in with client certificates on a controller in Universal mode.
- [Move or Recover a Universal Controller](https://www.evtivity.com/docs/csms/local-controller-universal-manage): Move a controller in Universal mode to another CSMS, or reset the lost password of its admin page.

## Universal Mode or EVtivity Mode

| | Universal mode | EVtivity mode |
|---|---|---|
| CSMS | Any OCPP CSMS | The EVtivity CSMS with Local Controllers turned on |
| Setup | The admin page | The CSMS registers the controller and sends its setup |
| Stations admitted | The stations of the panel layout, else a station list, else any station the CSMS accepts | The member list the CSMS sends |
| Panel layout | Entered on the admin page: the full tree with phases | The delegated panel, sent by the CSMS |
| Budget | Fixed: the capacity of the top of the layout | Sent by the CSMS, following the rest of the site |
| Offline RFID cards | Authorization Cache | Authorization Cache and Local Authorization List |
| Messages the CSMS refuses | Kept, to send again, export or delete on the admin page | Kept, reported to the CSMS and retried from there |
| Controller updates | Started on the admin page | Sent by the CSMS |
| What the CSMS sees | Only the stations | The stations and the controller |

Choose **Universal mode** when your CSMS is not EVtivity, or when you want the site's power limit set on site and not by the CSMS. Choose **EVtivity mode** when you run the EVtivity CSMS and want it to manage the controller: the budget then follows the rest of the site, and alerts, certificates and updates come from the CSMS.

## Other Pages of the Admin Page

| Page | What it does |
|---|---|
| **Certificate** | Uploads a new server certificate and key. It must match, be valid now and name the controller's station address host. A second form takes an RSA certificate: see [Add an RSA Server Certificate](https://www.evtivity.com/docs/csms/local-controller-universal-rsa). The same page sets up certificate sign-in for stations: see [Set Up Certificate Sign-In for Stations](https://www.evtivity.com/docs/csms/local-controller-universal-certificates#set-up-certificate-sign-in-for-stations). |
| **Refused Messages** | Lists the transaction messages the CSMS refused after every attempt. **Send Again** sends them again, **Export JSON** saves them. After an export, **Delete Exported Messages** deletes the exported ones. It asks for the admin password. Deleted messages cannot be sent to the CSMS any more. |
| **Updates** | Requests a controller update by image digest (`repository@sha256:digest`). It installs when no station charges, through the update helper on the gateway. |
| **Mode** | Switches to EVtivity mode. The controller restarts once no station charges, or at once when you force it. A `mode` in the bootstrap file fixes the mode, and the page then cannot switch it. |
| **Audit Log** | Lists the newest 10,000 sign-ins and changes, and the newest 2,000 failed sign-ins. |
| **Account** | Changes the admin password. |

## Next Steps

- [Start the Controller in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-start)
- [Controller Hardware](https://www.evtivity.com/docs/csms/local-controller-hardware)
- [Register a Local Controller](https://www.evtivity.com/docs/csms/local-controller-register)
