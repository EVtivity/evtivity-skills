Generated from https://www.evtivity.com/docs/csms/local-controller-universal-mode. Do not edit.

# Universal Mode

Run the EVtivity Local Controller with any OCPP CSMS and set it up on its own admin page, with the CSMS address, the stations, the panel layout and certificate sign-in for stations.

This page shows you how to set up the EVtivity Local Controller in Universal mode, so it works with any OCPP CSMS.

## Overview

In **Universal mode**, the controller works with any OCPP CSMS, EVtivity or another. It has no login of its own at the CSMS. It opens one connection to the CSMS for each station, under the station's own identity and password, so the CSMS sees only ordinary stations. You set the controller up on its **admin page**, a web page the controller serves on the site network.

The Open Charge Alliance (OCA) application note on Local Controllers allows this: a controller without its own connection to the CSMS may be configured through a different channel. The admin page is that channel.

A new controller starts in Universal mode. The other mode, **EVtivity mode**, lets the EVtivity CSMS set the controller up. See [How a Local Controller Works](https://www.evtivity.com/docs/csms/local-controller-how-it-works#two-modes).

## In This Section

- [Certificates in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-certificates): Sign stations in with certificates and add an RSA server certificate.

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

## Before You Start

- A gateway that meets the [hardware requirements](https://www.evtivity.com/docs/csms/local-controller-hardware), with Docker.
- A DNS name for the controller that the stations reach on the site network, for example `lc01.depot.example.com`.
- The key files and the server certificate for that name on the gateway. [Prepare the Gateway](https://www.evtivity.com/docs/csms/local-controller-gateway) shows how to create them. The stations check the certificate when they connect.
- The CSMS address (`wss://`) and the CA certificate that signed the CSMS server certificate. See [Add the CA Certificate of the CSMS](https://www.evtivity.com/docs/csms/local-controller-gateway#step-4-add-the-ca-certificate-of-the-csms).
- Each station registered at the CSMS with security profile 2, a password over TLS. The controller passes each station's own password to the CSMS. Stations that sign in with a client certificate (security profile 3) need more: see [Set Up Certificate Sign-In for Stations](https://www.evtivity.com/docs/csms/local-controller-universal-certificates#set-up-certificate-sign-in-for-stations).
- The ratings of the panel, its circuits and the stations, for the panel layout.

To test the mode on one machine with simulated stations, see [Try It Without a Charger](https://www.evtivity.com/docs/csms/local-controller-try#universal-mode).

## Start the Controller

The controller image is `ghcr.io/evtivity/evtivity-local-controller`. It reads one bootstrap file, named by the `LC_BOOTSTRAP_FILE` environment variable. For Universal mode, the file names no CSMS: the admin page sets it.

1. Create the files with [Prepare the Gateway](https://www.evtivity.com/docs/csms/local-controller-gateway).
2. Write the bootstrap file `config/bootstrap.json` in the `local-controller` folder. Enter an identity of your choice and your controller's DNS name in `publicUrl`:

```json
{
  "identity": "LC-DEPOT-01",
  "mode": "universal",
  "stationListen": {
    "host": "0.0.0.0",
    "port": 8443,
    "publicUrl": "wss://lc01.depot.example.com:8443/ocpp"
  },
  "stationTls": { "certificateFile": "/config/lc-server.crt", "keyFile": "/config/lc-server.p8" },
  "storeFile": "/data/lc.db",
  "admin": { "host": "0.0.0.0", "port": 9443 },
  "keys": {
    "provider": "file",
    "passphraseFile": "/run/secrets/lc_key_passphrase",
    "storeKeyFile": "/config/store.p8"
  }
}
```

3. Start the controller in the same folder:

```bash
sudo chown -R 1000:1000 config secrets data
docker run -d --name local-controller --restart unless-stopped \
  -p 8443:8443 -p 9443:9443 \
  -v "$PWD/config:/config:ro" -v "$PWD/data:/data" -v "$PWD/secrets:/run/secrets:ro" \
  -e LC_BOOTSTRAP_FILE=/config/bootstrap.json \
  ghcr.io/evtivity/evtivity-local-controller:latest
```

4. Open the admin port `9443` in the gateway firewall toward the site network only.

The first line of the start command gives the folders to the user the controller runs as. See [File Ownership](https://www.evtivity.com/docs/csms/local-controller-gateway#file-ownership).

The controller repository holds [an example file](https://github.com/EVtivity/evtivity-local-controller/blob/main/docker/bootstrap.universal.example.json) and the [reference of every field](https://github.com/EVtivity/evtivity-local-controller#running-the-controller). The example also sets `updates`. Keep that part only when you install the [update helper](https://www.evtivity.com/docs/csms/local-controller-firmware#install-the-update-helper).

When no admin account exists, the controller writes a single-use **first-run code** to the file `data/admin-first-run-code`. Read it on the gateway with:

```bash
sudo cat data/admin-first-run-code
```

The code expires after 24 hours. The next start writes a new one.

## Set Up the Admin Page

1. Open `https://<gateway>:9443/` in a browser on the site network. The page uses HTTPS only, with the controller's server certificate. The browser shows a warning until your computer trusts `site-ca.crt` and you open the page by its DNS name.
2. Enter the **First-run code** from the file on the gateway.
3. Choose the **Admin password**, at least 12 characters, and click **Set Up**.
4. Sign in with the name `admin` and the password.

![The Set Up the Local Controller page with the First-run code and Admin password fields.](https://www.evtivity.com/screenshots/csms/lc-admin-setup.png)

A session ends after 15 idle minutes, after 8 hours, at a password change and at a restart. Changing the CSMS, uploading or changing a certificate, changing the certificate rules or the profile 3 stations, starting an update, switching the mode and deleting exported messages each ask for the password again.

## Set the CSMS

1. Click **CSMS**.
2. Enter the **CSMS URL**, starting with `wss://`, for example `wss://csms.example.com:8443`.
3. Enter the **Admin password**.
4. Paste the **CSMS root CA**, the PEM certificate of the CA that signed the CSMS certificate.
5. Click **Save**.
6. Restart the controller with `docker restart local-controller`. Until then, the page shows the new address with the note **Applies after a restart**.

![The CSMS page showing the current CSMS address and the Change the CSMS form.](https://www.evtivity.com/screenshots/csms/lc-admin-csms.png)

After the restart, the **Status** page shows the new address. The CSMS shows **Waiting for a station** until the first station connects through the controller, because the controller opens a CSMS connection only for a station. When a connection fails, the page shows **Offline** and the reason.

When the bootstrap file names a CSMS, that CSMS wins over the admin page.

## Move to Another CSMS

You change the CSMS in one place. The stations keep their settings.

1. Register every station at the new CSMS with the same identity and password.
2. Wait until the **Status** page shows 0 messages queued for the current CSMS.
3. Set the new address as in [Set the CSMS](#set-the-csms) and restart the controller.

At the restart, the controller forgets the RFID cards, station passwords and charging limits it kept from the old CSMS. Messages still waiting for the old CSMS move to the **Refused Messages** page. They never go to the new CSMS on their own. Export them there, and give them to whoever bills the old sessions.

If it is the same CSMS under a new address, click **Send Again** on that page.

If it is another CSMS, delete the messages there after the export. **Send Again** sends every message on the page to the current CSMS.

## Enter the Panel Layout

The panel layout is the electrical tree the stations sit on: a service transformer or a panel on top, then sub-panels, circuits and stations. A stored layout turns power sharing on, and the controller admits exactly the stations of the layout.

1. Go to **Panel Layout**.
2. Under **Set Up the Top Node**, select the **Type**: **Panel** or **Service transformer**. Select the **Strategy**: **Equal share** or **Priority based**.
3. Enter a **Name** and, if you like, an **Id**. Then enter the top node's ratings: for a panel, the **Breaker rating** (A), **Continuous load** (%), **Phases** and **Voltage** (V, phase to neutral on three-phase). For a service transformer, the **Rated power** (kVA), **Power factor** and **Loading limit** (%). Save it with **Save Top Node**.
4. Under **Add a circuit**, enter each circuit with its **Id**, **Name**, **Breaker rating** and **Phase connections**, for example `L1L2L3`, and click **Add Circuit**. Add sub-panels the same way under **Add a sub-panel**.
5. Under **Add a station**, enter each station: its **Station identity** as the CSMS knows it, its **Circuit**, **Maximum power** (kW) and its **EVSEs**, for example `1:ac:32` for one AC EVSE rated 32 A. Click **Add Station**.

![The Panel Layout page with power sharing on, the layout in use and the Top Node form.](https://www.evtivity.com/screenshots/csms/lc-admin-layout.png)

The **Tree** beside the forms shows every node and station. Click one to open its form.

![The layout tree with a depot panel, two circuits and two 22 kW stations on each.](https://www.evtivity.com/screenshots/csms/lc-admin-layout-tree.png)

Each edit is kept as a draft. When the draft forms a valid layout, it replaces the layout in use. When it does not, the page lists the problems, and the stations keep the last valid layout. For example, a station's **Maximum power** must be at least what its EVSEs can draw: one 32 A EVSE on three phases at 230 V draws 32 A x 230 V x 3 = 22.08 kW.

The budget is the top node's continuous capacity. Example: a 200 A panel at 80 percent continuous load, 230 V and three phases carries 200 A x 0.8 x 230 V x 3 = 110.4 kW.

You can also import and export the whole layout as JSON under **Import and Export**.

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

## Session Limits From Your CSMS

Your CSMS can still set a charging limit for a session, or a default limit for new sessions, on a station behind the controller. With a panel layout stored, the controller keeps each such limit, answers your CSMS and applies it as its own limit on the EVSE, never above what your CSMS set. Reads of these limits show what the controller keeps, so your CSMS sees its own limits as it sent them. A clear goes to the station, and the controller also removes the limits it keeps that the clear matches. See [Session Limits From the CSMS](https://www.evtivity.com/docs/csms/local-controller-how-it-works#session-limits-from-the-csms).

## Station Limits From Your CSMS

Your CSMS can keep sending charging profiles and settings to the stations. The controller passes each command to the station unchanged. Its own station maximum sits at the highest stack level each station accepts, so it stays the limit. What your CSMS notices:

- A station maximum below that stack level goes out at once. The controller never gives the station more than it.
- A command that could lift the controller's limit, for example a station maximum at the top stack level or a clear of every charging profile, can take up to your CSMS timeout to be answered. It waits until the other stations leave room for the station at its full rating.
- When room does not come in time, your CSMS gets the OCPP error `InternalError`. Send the command again later.
- Replies to `GetChargingProfiles` and `GetCompositeSchedule` come from the station and include the controller's own profiles.

For the most power on each station, have your CSMS send station maximums below the station's top stack level, leave smart charging on and clear only the charging profiles it set. See [How the Controller Keeps Its Limit](https://www.evtivity.com/docs/csms/local-controller-how-it-works#how-the-controller-keeps-its-limit).

## Other Pages

| Page | What it does |
|---|---|
| **Certificate** | Uploads a new server certificate and key. It must match, be valid now and name the controller's station address host. A second form takes an RSA certificate: see [Add an RSA Server Certificate](https://www.evtivity.com/docs/csms/local-controller-universal-certificates#add-an-rsa-server-certificate). The same page sets up certificate sign-in for stations: see [Set Up Certificate Sign-In for Stations](https://www.evtivity.com/docs/csms/local-controller-universal-certificates#set-up-certificate-sign-in-for-stations). |
| **Refused Messages** | Lists the transaction messages the CSMS refused after every attempt. **Send Again** sends them again, **Export JSON** saves them. After an export, **Delete Exported Messages** deletes the exported ones. It asks for the admin password. Deleted messages cannot be sent to the CSMS any more. |
| **Updates** | Requests a controller update by image digest (`repository@sha256:digest`). It installs when no station charges, through the update helper on the gateway. |
| **Mode** | Switches to EVtivity mode. The controller restarts once no station charges, or at once when you force it. A `mode` in the bootstrap file fixes the mode, and the page then cannot switch it. |
| **Audit Log** | Lists the newest 10,000 sign-ins and changes, and the newest 2,000 failed sign-ins. |
| **Account** | Changes the admin password. |

## Remove the Layout

**Remove Layout** on the **Panel Layout** page asks you to confirm with a checkbox. It turns power sharing off and holds every station at 0 kW until you store a new layout or turn on open admission. The controller never releases a station to its full rating by itself.

## Reset a Lost Password

Restart the controller with the environment variable `LC_ADMIN_RESET` set to a value it has not seen before, for example the date. The controller removes the admin account, records it in the audit log and writes a new first-run code. A value left in the environment does nothing on later starts. You need access to the gateway.

## Next Steps

- [How a Local Controller Works](https://www.evtivity.com/docs/csms/local-controller-how-it-works#the-rules-it-follows): the rules the controller follows.
- [Controller Hardware](https://www.evtivity.com/docs/csms/local-controller-hardware): pick the gateway.
- [Register a Local Controller](https://www.evtivity.com/docs/csms/local-controller-register): use EVtivity mode with the EVtivity CSMS.
