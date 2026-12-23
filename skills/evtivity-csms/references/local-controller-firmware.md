Generated from https://www.evtivity.com/docs/csms/local-controller-firmware. Do not edit.

# Local Controller Firmware

Serve station firmware from a Local Controller in a firmware campaign, and update or restart the controller itself.

This page shows you how to let Local Controllers serve firmware to their member stations, and how to update and restart a controller.

## Overview

A Local Controller helps with two kinds of updates:

- **Station firmware**: a firmware campaign can let each controller download the file once and serve it to its members over the site network. This saves uplink data when many stations at a site need the same file.
- **Controller software**: you update the controller itself from its page, with a controller image named by its digest.

Without **Serve From Local Controller**, members get firmware updates like any other station: the controller relays the update command and the status reports unchanged.

## Serve Firmware From the Controller

### Before You Start

- **Enable Local Controllers** is on. The option shows only while it is on.
- You know the MD5 checksum of the whole firmware file, 32 hexadecimal characters.
- The controllers can reach the **Firmware URL** over HTTP or HTTPS.

### Create the Campaign

1. Create a firmware campaign as usual. See [Create a Firmware Campaign](https://www.evtivity.com/docs/csms/firmware-updates#create-a-firmware-campaign).
2. Check **Serve From Local Controller**.
3. Enter the **Firmware MD5 Checksum**.
4. Save and start the campaign.

The CSMS refuses the option without a checksum, and refuses to start such a campaign while **Enable Local Controllers** is off.

### What Happens

1. For each controller with members among the target stations, the CSMS asks the controller to publish the file. An offline controller gets the request when it connects.
2. The controller downloads the file, checks it against the MD5 checksum and serves it over its own TLS address. A controller holds at most 4 published files of up to 1 GB each.
3. When the controller reports the file as published, the CSMS sends each waiting member the update with the controller's download address. A member that is offline gets it when it connects.

Target stations that are not members download from the **Firmware URL** as before.

### What You'll See

The campaign progress page shows a **Local Controllers** card with each **Local Controller**, its status and its **Download Address**. The status moves through **Pending**, **Downloading**, **Downloaded**, **Checksum Verified** and **Published**.

When a controller cannot publish the file, its waiting members fail with the controller's status:

| Status | Cause |
|---|---|
| **Download Failed** | The controller could not download the file |
| **Invalid Checksum** | The file does not match the MD5 checksum |
| **Publish Failed** | The controller could not serve the file |
| **Rejected** | The controller refused the request |
| **Not Sent** | The CSMS could not send the request |

The published files stay on the controller after the campaign. To remove one, send `UnpublishFirmware` from the **OCPP Commands** tab of the controller's own station page. When the controller needs room for a new file, it removes the oldest file no station is downloading.

## Update the Controller

The **Controller Software** card on the **Details** tab shows the **Current Version** and **Update Controller**.

### Before You Start

- You need `stations:write` and `settings.firmware:write`.
- The controller is connected.
- You have the controller image named by its digest. The release notes or `docker buildx imagetools inspect ghcr.io/evtivity/evtivity-local-controller:latest` show it.
- The update helper runs on the gateway. Without it, the CSMS shows **The controller refused the update.**

### Install the Update Helper

The controller cannot replace its own container. A small service on the gateway does it.

1. Install the helper with the steps in the [update helper README](https://github.com/EVtivity/evtivity-local-controller/tree/main/docker/updater#readme). It needs systemd. It runs the controller with its own service, `evtivity-lc`, in place of `docker run`. Write the controller image, named by its digest, to `image.env` as the README shows.
2. Remove the old container with `docker rm -f local-controller`.
3. Copy your `config`, `secrets` and `data` files to the folders the README lists.
4. Add the folder the helper shares with the controller to the copied bootstrap file, for example after the `storeFile` line:

```json
"updates": { "spoolDir": "/updates" },
```

5. Start the controller with its new service, now and at every boot:

```bash
sudo systemctl enable --now evtivity-lc.service
```

### Update by Hand

Without the helper, you update the controller on the gateway. The store in `data` stays, so the controller keeps its setup and its waiting messages.

1. Load the new version and remove the old container:

```bash
docker pull ghcr.io/evtivity/evtivity-local-controller:latest
docker rm -f local-controller
```

2. Run the start command of your mode again. See [EVtivity Mode](https://www.evtivity.com/docs/csms/local-controller-evtivity-mode#step-3-start-the-controller) or [Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-mode#start-the-controller).

### Steps

1. Open the controller page and stay on the **Details** tab.
2. On **Controller Software**, click **Update Controller**.
3. Enter the **Controller Image**: the image repository followed by `@sha256:` and 64 lowercase hexadecimal characters.
4. Leave **Install Even While Sessions Run** unchecked to install once no member charges. Check it to install at once.
5. Click **Update Controller**.

The controller installs only an image from its configured repository, named by its digest. It refuses a request that names any other location.

![The Update Controller dialog with the image and the option to install while sessions run.](https://www.evtivity.com/screenshots/csms/local-controller-update.png)

### What You'll See

The message **The controller accepted the update.** appears. The progress of the controller software update shows on the **Firmware Updates** tab of the controller's own station page. When the new version does not pass its health check within 10 minutes, the controller goes back to the previous version and reports the failure there.

> **Warning:**
>
> With **Install Even While Sessions Run**, the controller restarts while members charge. The restart closes the members' connections to the CSMS for a short time. Their sessions continue under their current limits.

## Restart the Controller

Send **Reset** from the **OCPP Commands** tab of the controller's own station page:

- `OnIdle` restarts at once when no member charges, else after the last session ends.
- `Immediate` restarts at once.

On the gateway, `docker restart local-controller` does the same at once. With the update helper, use `sudo systemctl restart evtivity-lc.service`.

A restart closes the members' CSMS connections for its duration. The stations keep their current limits.

## Next Steps

- [Firmware Updates](https://www.evtivity.com/docs/csms/firmware-updates)
- [Local Controller Offline Operation](https://www.evtivity.com/docs/csms/local-controller-offline)
- [Local Controllers](https://www.evtivity.com/docs/csms/local-controllers)
