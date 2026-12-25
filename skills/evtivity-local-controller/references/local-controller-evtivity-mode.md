Generated from https://www.evtivity.com/docs/csms/local-controller-evtivity-mode. Do not edit.

# EVtivity Mode

Run the EVtivity Local Controller with the EVtivity CSMS, from the CSMS setup and the bootstrap file to the member stations and power sharing.

This page takes you through the setup of an EVtivity Local Controller in EVtivity mode, from start to finish. Each step links to the page with the details.

## Overview

In **EVtivity mode**, the EVtivity CSMS manages the controller. The controller has its own login at the CSMS. Over that connection, the CSMS sends its member list and power budget, signs its certificate and updates it. The controller also relays each station on a connection of its own.

A new controller starts in Universal mode unless its bootstrap file says `"mode": "evtivity"`. To choose between the two, see [Universal Mode or EVtivity Mode](https://www.evtivity.com/docs/csms/local-controller-universal-mode#universal-mode-or-evtivity-mode).

## Before You Start

- An EVtivity CSMS on the same version line as the controller, with `stations:write` and `certificates:write` for you.
- A gateway that meets the [hardware requirements](https://www.evtivity.com/docs/csms/local-controller-hardware), with Docker.
- A DNS name for the controller that the stations reach on the site network, for example `lc01.lc.example.com`.
- The key files, the first server certificate and the CA certificate of the CSMS on the gateway. [Prepare the Gateway](https://www.evtivity.com/docs/csms/local-controller-gateway) shows how to create them.
- A CSMS whose server certificate names the address the controller uses. A CSMS on Docker Compose starts with a test certificate that works only on its own machine. See [OCPP TLS Certificate](https://www.evtivity.com/docs/deployment/ocpp-tls-certificate).

To test the mode on one machine with simulated stations, see [Try It Without a Charger](https://www.evtivity.com/docs/csms/local-controller-try#evtivity-mode).

## Step 1: Prepare the CSMS

1. Turn on **Enable Local Controllers**. See [Turn On Local Controllers](https://www.evtivity.com/docs/csms/local-controller-turn-on).
2. Set up the **Local Controller CA**, so the CSMS signs the controller's certificate by itself. See [Set Up the Local Controller CA](https://www.evtivity.com/docs/csms/local-controller-ca#set-up-the-local-controller-ca).

![The Local Controllers switch and the Local Controller CA card in the settings.](https://www.evtivity.com/screenshots/csms/settings-local-controllers.png)

## Step 2: Register the Controller

Open **Local Controllers**, click **Register Local Controller**, and enter the identity, the site, the DNS name and the password. Keep the identity and the password for the bootstrap file. See [Register a Local Controller](https://www.evtivity.com/docs/csms/local-controller-register).

![The Register Local Controller form.](https://www.evtivity.com/screenshots/csms/local-controller-register.png)

## Step 3: Start the Controller

With a controller of version 0.1.57 or newer, you can use a [setup code](https://www.evtivity.com/docs/csms/local-controller-setup-code) in place of the complete bootstrap file below.

1. Create the files with [Prepare the Gateway](https://www.evtivity.com/docs/csms/local-controller-gateway).
2. Write the bootstrap file `config/bootstrap.json` in the `local-controller` folder:

```json
{
  "identity": "LC-DEPOT-01",
  "mode": "evtivity",
  "csmsUrl": "wss://csms.example.com:8443",
  "csmsRootCaFile": "/config/csms-root-ca.crt",
  "security": { "profile": 2, "password": "<commissioning password>" },
  "stationListen": {
    "host": "0.0.0.0",
    "port": 8443,
    "publicUrl": "wss://lc01.lc.example.com:8443/ocpp"
  },
  "stationTls": { "certificateFile": "/config/lc-server.crt", "keyFile": "/config/lc-server.p8" },
  "storeFile": "/data/lc.db",
  "keys": {
    "provider": "file",
    "passphraseFile": "/run/secrets/lc_key_passphrase",
    "storeKeyFile": "/config/store.p8"
  }
}
```

   | Field | What to enter |
   |---|---|
   | `identity`, `security.password` | The **OCPP Identity** and **Password** you registered |
   | `csmsUrl`, `csmsRootCaFile` | The TLS address of the CSMS OCPP server and the CA that signed its certificate |
   | `stationListen` | The port the stations connect to. `publicUrl` holds the registered DNS name |
   | `stationTls` | The first server certificate and its key |
   | `storeFile` | The encrypted store, on a volume that survives a restart |
   | `keys` | The passphrase file and the store key |

3. Start the controller in the same folder:

```bash
sudo chown -R 1000:1000 config secrets data
docker run -d --name local-controller --restart unless-stopped \
  -p 8443:8443 \
  -v "$PWD/config:/config:ro" -v "$PWD/data:/data" -v "$PWD/secrets:/run/secrets:ro" \
  -e LC_BOOTSTRAP_FILE=/config/bootstrap.json \
  ghcr.io/evtivity/evtivity-local-controller:latest
```

The first line gives the folders to the user the controller runs as. See [File Ownership](https://www.evtivity.com/docs/csms/local-controller-gateway#file-ownership). `latest` is the newest stable version. When your CSMS runs an older version, use that version as the tag, for example `:0.1.55`.

The controller and a CSMS on the same machine both use port 8443. For such a test, see [Try It Without a Charger](https://www.evtivity.com/docs/csms/local-controller-try).

The controller also has an admin page in this mode. You need it only to export or delete messages the CSMS refused. It is closed by default. To open it:

1. Add this line to the bootstrap file, for example after the `storeFile` line:

```json
"admin": { "host": "0.0.0.0", "port": 9443 },
```

2. Add `-p 9443:9443` to the start command. Remove a controller that already runs with `docker rm -f local-controller` first.
3. Read the first-run code with `sudo cat data/admin-first-run-code` and follow [Set Up the Admin Page](https://www.evtivity.com/docs/csms/local-controller-universal-start#set-up-the-admin-page).

The [controller repository](https://github.com/evtivity/evtivity-local-controller#running-the-controller) lists every field.

### What You'll See

The controller page changes to **Online**. The **Details** tab shows **EVtivity Mode** under **Extension**, the version and the station URL. The **Server Certificate** card shows the certificate the CSMS signed.

![The Details tab of a connected Local Controller.](https://www.evtivity.com/screenshots/csms/local-controller-details.png)

When the page stays **Offline**, read the log of the controller. See [Troubleshooting](https://www.evtivity.com/docs/csms/local-controller-gateway#troubleshooting).

## Step 4: Add the Stations

First install the Local Controller CA on each station, so it trusts the controller: open the **Certificates** tab of the station, click **Install Certificate** and select **CSMS Root Certificate**. Then open the **Members** tab of the controller, select each station and click **Add Member**. See [Local Controller Members](https://www.evtivity.com/docs/csms/local-controller-members#before-you-start).

![The Members tab with the stations that connect through the controller.](https://www.evtivity.com/screenshots/csms/local-controller-members.png)

## Step 5: Share Power on Site

This step is optional. On the **Load Management** tab, select the **Delegated Panel** and click **Save**. The controller then shares the panel's budget among its stations, also while the CSMS is unreachable. See [Local Power Sharing](https://www.evtivity.com/docs/csms/local-controller-power-sharing).

![The Load Management tab of a Local Controller with a delegated panel.](https://www.evtivity.com/screenshots/csms/local-controller-load-management.png)

## Next Steps

- [Local Controller Offline Operation](https://www.evtivity.com/docs/csms/local-controller-offline): what you see while a site is cut off.
- [Local Controller Firmware](https://www.evtivity.com/docs/csms/local-controller-firmware): update the controller and its stations.
- [How a Local Controller Works](https://www.evtivity.com/docs/csms/local-controller-how-it-works): the safety rules the controller follows.
