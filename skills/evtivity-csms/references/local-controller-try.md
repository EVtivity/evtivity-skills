Generated from https://www.evtivity.com/docs/csms/local-controller-try. Do not edit.

# Try It Without a Charger

Test the EVtivity Local Controller in both modes on one machine, with the CSMS from the Quick Start and simulated stations.

This page shows you how to test a Local Controller on one machine, with the EVtivity CSMS and its simulated stations. Use it to learn the feature, not for a real site.

## Overview

The CSMS, the controller and the simulated stations all run as Docker containers on the same machine. They share the Docker network of the CSMS, `evtivity_default`. Three things differ from a real site:

- **No DNS entry.** The option `--network-alias` gives the controller its DNS name inside this network.
- **No published station port.** The stations reach the controller inside the network. The host port 8443 stays with the CSMS, which uses it too.
- **A fixed CSMS address.** The controller reaches the CSMS as `wss://ocpp:8443`.

Each mode has its own section. You need only one of them. To test both, start with EVtivity mode.

## Before You Start

1. Start the CSMS with the [Quick Start](https://www.evtivity.com/docs/getting-started/quick-start). You need no demo data.
2. Give its OCPP server a certificate. Follow [OCPP TLS Certificate](https://www.evtivity.com/docs/deployment/ocpp-tls-certificate) and keep the name `ocpp` in it.
3. Create the files of the controller on the same machine with steps 1 to 4 of [Prepare the Gateway](https://www.evtivity.com/docs/csms/local-controller-gateway). Copy the CA certificate of the CSMS with this command. It expects the `evtivity-csms` folder in your home folder:

```bash
cp ~/csms-tls/csms-ca.crt ~/local-controller/config/csms-root-ca.crt
```

## EVtivity Mode

### Start the Controller

1. Do steps 1 and 2 of [EVtivity Mode](https://www.evtivity.com/docs/csms/local-controller-evtivity-mode). Use the suffix `lc.example.com`, the identity `LC-DEPOT-01`, the site **Main Office** and the DNS name `lc01.lc.example.com`.
2. Write the bootstrap file of [step 3](https://www.evtivity.com/docs/csms/local-controller-evtivity-mode#step-3-start-the-controller) with one change, the CSMS address:

```json
"csmsUrl": "wss://ocpp:8443",
```

3. Start the controller in the `local-controller` folder:

```bash
sudo chown -R 1000:1000 config secrets data
docker run -d --name local-controller --restart unless-stopped \
  --network evtivity_default --network-alias lc01.lc.example.com \
  -v "$PWD/config:/config:ro" -v "$PWD/data:/data" -v "$PWD/secrets:/run/secrets:ro" \
  -e LC_BOOTSTRAP_FILE=/config/bootstrap.json \
  ghcr.io/evtivity/evtivity-local-controller:latest
```

With Docker Desktop on macOS or Windows, leave out the `chown` line. Docker Desktop reads the folders as your own user.

The controller page shows **Online** after a few seconds.

### Connect a Simulated Station

The stack starts with the simulated station `CS-0002` (OCPP 2.1). It has no password and no TLS yet, and a member needs both.

1. Open **Stations** and click `CS-0002`. Click **Approve** when the page shows the button.
2. On the **Certificates** tab, click **Install Certificate**. Select **CSMS Root Certificate**, paste the text of `csms-ca.crt` and click **Install Certificate**.
3. Do the same with the Local Controller CA. You copy it under **Settings > Integrations & Features > Station** with **Copy** on the **Local Controller CA** card.
4. On the **Security** tab, set **Change profile** to **TLS + Basic Auth**. Enter a password of 16 to 40 characters twice and click **Save Password**. Confirm with **Change profile**. The station restarts and shows **Online** again.
5. Open the controller under **Local Controllers** and click the **Members** tab. Select `CS-0002` and click **Add Member**.

When you skip the certificates, step 4 fails with **Security change failed**.

### What You'll See

The station restarts and shows **Online**. Its page says **This station connects through local controller LC-DEPOT-01**.

![The Members tab with the stations that connect through the controller.](https://www.evtivity.com/screenshots/csms/local-controller-members.png)

### Simulate an Outage

1. Create an RFID card under **Tokens** with **Create Token**. Enter the token `CAFE0001` and select the **Demo Driver**.
2. On the **Simulate** tab of `CS-0002`, enter `CAFE0001` as the **ID Token**. Click **Plug In** and then **Authorize**. Charging starts.
3. Stop the OCPP server in the `evtivity-csms` folder:

```bash
docker compose stop ocpp
```

4. After about a minute, the controller shows **Offline** and the station **Offline (via local controller)**. The station keeps charging. The buttons on the **Simulate** tab are off during the outage.
5. Start the OCPP server again with `docker compose start ocpp`. The controller comes back within a few minutes. The session then shows the energy charged during the outage.

## Universal Mode

### Start the Controller

1. Use the DNS name `lc01.depot.example.com` in [Prepare the Gateway](https://www.evtivity.com/docs/csms/local-controller-gateway). When you already have a controller from the EVtivity mode test, write `local-controller-2` in place of `local-controller` in step 1 of that page. The new controller then has its own folder.
2. Write the bootstrap file of [Start the Controller in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-start#start-the-controller). Nothing in it changes.
3. Start the controller in its folder:

```bash
sudo chown -R 1000:1000 config secrets data
docker run -d --name local-controller-2 --restart unless-stopped \
  --network evtivity_default --network-alias lc01.depot.example.com \
  -p 127.0.0.1:9443:9443 \
  -v "$PWD/config:/config:ro" -v "$PWD/data:/data" -v "$PWD/secrets:/run/secrets:ro" \
  -e LC_BOOTSTRAP_FILE=/config/bootstrap.json \
  ghcr.io/evtivity/evtivity-local-controller:latest
```

With Docker Desktop on macOS or Windows, leave out the `chown` line. Docker Desktop reads the folders as your own user.

4. Read the first-run code. Then open `https://localhost:9443/` and follow [Set Up the Admin Page](https://www.evtivity.com/docs/csms/local-controller-universal-start#set-up-the-admin-page):

```bash
sudo cat data/admin-first-run-code
```

5. Follow [Set the CSMS](https://www.evtivity.com/docs/csms/local-controller-universal-start#set-the-csms). Enter `wss://ocpp:8443` as the **CSMS URL** and paste the text of `csms-ca.crt`. Restart the controller afterwards and sign in again:

```bash
docker restart local-controller-2
```

6. Click **Members**, enter `CS-0003` under **Station identities** and click **Save**. You create this station next. To test power sharing too, enter a [panel layout](https://www.evtivity.com/docs/csms/local-controller-universal-layout#enter-the-panel-layout) with this station instead.

### Connect a Simulated Station

A simulated station connects only to addresses the CSMS is set up with. So you name the controller as the TLS address that the CSMS gives to its stations.

1. Add this line to `.env` in the `evtivity-csms` folder:

```bash
OCPP_STATION_TLS_URL=wss://lc01.depot.example.com:8443/ocpp
```

2. Run `docker compose up -d` in that folder.
3. In the dashboard, open **Stations** and click **Create Station**. Enter the **Station Name** `CS-0003`, any **Model**, the site **Main Office**, **OCPP 2.1** and **No Auth**. Check **Simulator station** and click **Create**.
4. Click **Approve** on the station page.
5. On the **Certificates** tab, click **Install Certificate**. Select **CSMS Root Certificate**, paste the text of `site-ca.crt` from the folder of the controller and click **Install Certificate**.
6. On the **Security** tab, set **Change profile** to **TLS + Basic Auth**. Enter a password of 16 to 40 characters twice and click **Save Password**. Confirm with **Change profile**.

The CSMS now gives the station the address of the controller, and the station restarts there.

### What You'll See

The **Status** page of the controller shows the CSMS **Online** and **1 of 1 connected**. In the dashboard, the station is **Online** under its own name. The **Security Event Log** on its **Security** tab shows the address of the controller as the **Remote Address**.

## Clean Up

1. Remove the line `OCPP_STATION_TLS_URL` from `.env` and run `docker compose up -d` in the `evtivity-csms` folder. Do this first. Otherwise the CSMS sends every station that changes to TLS to the test controller.
2. Wait until `CS-0002` shows **Online** again. This can take up to 5 minutes. Then open it and click **Connect Directly**. The station then connects to the CSMS without a controller.
3. Remove the controllers:

```bash
docker rm -f local-controller local-controller-2
```

The station `CS-0003` stays offline afterwards. Click **Delete** on its page. To start over with an empty CSMS instead, run `docker compose down --volumes`. It deletes all data of the CSMS.

## Next Steps

- [EVtivity Mode](https://www.evtivity.com/docs/csms/local-controller-evtivity-mode): set up a controller for a real site.
- [Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-mode): set up a controller for any OCPP CSMS.
- [Local Power Sharing](https://www.evtivity.com/docs/csms/local-controller-power-sharing): hand a panel to the controller.
