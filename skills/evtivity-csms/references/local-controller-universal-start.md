Generated from https://www.evtivity.com/docs/csms/local-controller-universal-start. Do not edit.

# Start the Controller in Universal Mode

Start the EVtivity Local Controller in Universal mode, set up its admin page and connect it to your CSMS.

At the end, the controller runs in Universal mode, its admin page has a password, and the controller knows your CSMS.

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

The controller repository holds [an example file](https://github.com/EVtivity/evtivity-local-controller/blob/main/docker/bootstrap.universal.example.json) and the [reference of every field](https://github.com/EVtivity/evtivity-local-controller#running-the-controller). The example also sets `updates`. Keep that part only when you install the [update helper](https://www.evtivity.com/docs/csms/local-controller-update#install-the-update-helper).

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

A session ends after 15 idle minutes, after 8 hours, at a password change and at a restart. These changes each ask for the password again:

- Changing the CSMS.
- Uploading or changing a certificate.
- Changing the certificate rules or the profile 3 stations.
- Starting an update.
- Switching the mode.
- Deleting exported messages.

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

## Next Steps

- [Panel Layout in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-layout)
- [Connect Stations in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-stations)
- [Certificates in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-certificates)
