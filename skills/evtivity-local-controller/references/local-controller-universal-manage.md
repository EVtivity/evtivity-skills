Generated from https://www.evtivity.com/docs/csms/local-controller-universal-manage. Do not edit.

# Move or Recover a Universal Controller

Move a controller in Universal mode to another CSMS, or reset the lost password of its admin page.

This page shows you how to move a controller in Universal mode to another CSMS, and how to get back in when the admin password is lost.

## Before You Start

- To move to another CSMS, you need the admin password, the address of the new CSMS and the CA certificate that signed its server certificate.
- To restart the controller, you need access to the gateway.

## Move to Another CSMS

You change the CSMS in one place. The stations keep their settings.

1. Register every station at the new CSMS with the same identity and password.
2. Wait until the **Status** page shows 0 messages queued for the current CSMS.
3. Set the new address as in [Set the CSMS](https://www.evtivity.com/docs/csms/local-controller-universal-start#set-the-csms) and restart the controller.

![The Status page with Universal mode, the CSMS, 0 of 4 stations connected, power sharing on with a 110.4 kW budget, Profile 3 on with 1 CA and 1 refused certificate.](https://www.evtivity.com/screenshots/csms/lc-admin-status.png)

At the restart, the controller forgets the RFID cards, station passwords and charging limits it kept from the old CSMS. Messages still waiting for the old CSMS move to the **Refused Messages** page. They never go to the new CSMS on their own. Export them there, and give them to whoever bills the old sessions.

If it is the same CSMS under a new address, click **Send Again** on that page.

If it is another CSMS, delete the messages there after the export. **Send Again** sends every message on the page to the current CSMS.

## Reset a Lost Password

Restart the controller with the environment variable `LC_ADMIN_RESET` set to a value it has not seen before, for example the date. The controller removes the admin account, records it in the audit log and writes a new first-run code. A value left in the environment does nothing on later starts. You need access to the gateway.

## Next Steps

- [Start the Controller in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-start)
- [Connect Stations in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-stations)
- [Local Controller Troubleshooting](https://www.evtivity.com/docs/csms/local-controller-troubleshooting)
