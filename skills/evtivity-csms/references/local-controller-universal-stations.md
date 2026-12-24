Generated from https://www.evtivity.com/docs/csms/local-controller-universal-stations. Do not edit.

# Connect Stations in Universal Mode

Choose which stations the controller admits, set how RFID cards work offline, and point the stations at the controller.

At the end, your stations connect to the CSMS through the controller.

## Before You Start

- The controller runs in Universal mode, and you are signed in to its admin page. See [Start the Controller in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-start).
- The CSMS is set on the admin page, and each station is registered at the CSMS.
- Each station trusts the CA that signed the controller's server certificate.

## Admit the Stations

With a panel layout, the controller admits exactly its stations, and the **Members** page shows **Stations of the panel layout**. Without a layout, choose one of these on the **Members** page:

- Enter the **Station identities**, one per line, at most 200, and click **Save**.
- Check **Admit any station the CSMS accepts**. At most 200 stations connect at once. This option works only without a panel layout, so power sharing is then off.

On the same page, **Profile 3 stations** names the stations that sign in only with a client certificate. See [Set Up Certificate Sign-In for Stations](https://www.evtivity.com/docs/csms/local-controller-universal-certificates#set-up-certificate-sign-in-for-stations).

![The Members page showing admission by the stations of the panel layout, four station identities and two profile 3 stations.](https://www.evtivity.com/screenshots/csms/lc-admin-members.png)

## Set Offline Authorization

A new controller starts with the **Controller functions** set to `AuthorizationCache`: an RFID card that the CSMS accepted at any station of the site also works while the CSMS is unreachable. It works until the expiry date the CSMS gave, or for 24 hours. A card blocked during that time still works until then. Other cards are refused.

To change it:

1. Click **Offline**.
2. In **Controller functions**, enter `AuthorizationCache`, or `Proxy` for no answer to RFID cards during an outage. When a panel layout is stored, `LocalLoadBalancing` is already there: keep it.
3. Click **Save**.

With each function, the controller stores the transaction messages and sends them later. See [Local Controller Offline Operation](https://www.evtivity.com/docs/csms/local-controller-offline).

![The Offline page with the controller functions and the offline settings.](https://www.evtivity.com/screenshots/csms/lc-admin-offline.png)

The Authorization Cache keeps the answers the CSMS gave for each RFID card and uses them while the CSMS is unreachable. In Universal mode, the controller has no connection of its own to the CSMS, so nothing fills its Local Authorization List.

The same page sets **Accept stations without authentication**, **Boot answer while the CSMS is unreachable**, **Credentials cache lifetime** and **Allow offline charging for unknown RFID cards**. Each field names the OCPP variable it sets.

## Point the Stations at the Controller

On each station, set the CSMS address to the controller's station address, for example `wss://lc01.depot.example.com:8443/ocpp`. The station keeps its identity and its password at the CSMS. It must trust the CA that signed the controller's server certificate.

### What You'll See

The **Status** page shows the mode, the CSMS online or offline with its queued messages, how many admitted stations are connected, and power sharing with the budget. Under **Details**, **Profile 3** shows the certificate sign-in state and **Refused certificates** counts the station certificates refused since the controller started. **Members at their rating** lists each station the controller counts at its full rating, with the reason. **Repeated CSMS lifts** lists each station whose CSMS sent 3 or more commands in the last hour that could lift the controller's limit. Both show `None` when all is well.

![The Status page with Universal mode, the CSMS, 0 of 4 stations connected, power sharing on with a 110.4 kW budget, Profile 3 on with 1 CA and 1 refused certificate.](https://www.evtivity.com/screenshots/csms/lc-admin-status.png)

At the CSMS, each station appears online as an ordinary station. The controller itself does not appear.

## Add a New Station

Connect a new station to the CSMS first and move it behind the controller afterwards. The CSMS then gives the station its final password before the controller passes it on.

1. Connect the station directly to the CSMS and check that it is online there.
2. Add it to the panel layout or the station list of the controller.
3. Point the station at the controller, as described above.

When the station can only be set up behind the controller, do it on a network you trust.

## Next Steps

- [Certificates in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-certificates)
- [Charging Limits From Your CSMS](https://www.evtivity.com/docs/csms/local-controller-universal-limits)
- [Local Controller Offline Operation](https://www.evtivity.com/docs/csms/local-controller-offline)
