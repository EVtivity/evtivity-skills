Generated from https://www.evtivity.com/docs/csms/local-controller-update. Do not edit.

# Update or Restart a Local Controller

Update the software of a Local Controller from the CSMS or by hand, and restart the controller.

This page shows you how to install a new version of the controller software, from the CSMS or by hand, and how to restart a controller.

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

2. Run the start command of your mode again. See [EVtivity Mode](https://www.evtivity.com/docs/csms/local-controller-evtivity-mode#step-3-start-the-controller) or [Start the Controller in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-start#start-the-controller).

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

- [Local Controller Firmware](https://www.evtivity.com/docs/csms/local-controller-firmware)
- [Local Controller Offline Operation](https://www.evtivity.com/docs/csms/local-controller-offline)
- [The Local Controller Page](https://www.evtivity.com/docs/csms/local-controller-page)
