Generated from https://www.evtivity.com/docs/csms/local-controller-setup-code. Do not edit.

# Set Up a Local Controller With a Setup Code

Create a one-time setup code in the CSMS and enter it on the admin page of the Local Controller.

At the end the EVtivity Local Controller runs in EVtivity mode and is connected to your CSMS. Nobody had to copy the CSMS address, the CA certificate or the password into a file.

## Before You Start

- The controller runs version 0.1.57 or newer. Its version is the image tag, or the **Version** on its page in the CSMS. For an earlier version, use the bootstrap file of [EVtivity Mode](https://www.evtivity.com/docs/csms/local-controller-evtivity-mode).
- The controller is [registered](https://www.evtivity.com/docs/csms/local-controller-register) with **Profile 2: TLS with a password**. A controller with profile 3 has no setup code: set it up with its bootstrap file.
- The deployment sets `OCPP_STATION_TLS_URL`, the public `wss://` address of the OCPP server.
- The CSMS root CA is saved. See the next section.
- You need `stations:write` and `settings.stationConfig:write`.
- The controller reaches the CSMS over `https://`.

## Save the CSMS Root CA

You do this once for all controllers. It needs `settings.system:write` and access to every site.

1. Open **Settings** > **Integrations & Features** > **Station**.
2. In the **CSMS Root CA** card, paste the **CA Certificates (PEM)**: the root CA that issued the certificate of your public OCPP address. The card takes one to four certificates.
3. Save, and confirm it is you.

> **Warning:**
>
> Paste certificates only, never a private key. A private key gives anyone who reads it the identity of your CSMS.

## Start the Controller Without a CSMS

1. Create the files with [Prepare the Gateway](https://www.evtivity.com/docs/csms/local-controller-gateway).
2. Write a bootstrap file that names neither a CSMS nor a mode. Take the one of [Universal mode](https://www.evtivity.com/docs/csms/local-controller-universal-start#start-the-controller) and remove the `mode` line.
3. Start the controller with the port of its admin page open (`-p 9443:9443`), as in Universal mode.
4. Open `https://<gateway>:9443/`, enter the first-run code and choose the admin password. See [Set Up the Admin Page](https://www.evtivity.com/docs/csms/local-controller-universal-start#set-up-the-admin-page).

## Create the Setup Code

1. Open the controller page in the CSMS and stay on the **Details** tab.
2. In the **Installation** card, click **Create Setup Code** and confirm.
3. Copy the **CSMS Address** and the **Setup Code**. The code is shown only this once.

![Setup Code dialog with the CSMS Address and the code](https://www.evtivity.com/screenshots/csms/local-controller-setup-code.png)

When **Create Setup Code** is disabled, the card says what is missing: the security profile, the public OCPP address or the CSMS root CA.

The code works once and stops working after 24 hours. Example: a code you create on Monday at 09:00 works until Tuesday at 09:00. A new code ends the earlier code of the same controller. **Revoke Setup Code** ends it at once.

> **Warning:**
>
> When the code is used, the controller gets a new password. A controller that still runs with the current password is disconnected.

## Enter the Code on the Controller

1. On the admin page of the controller, click **EVtivity CSMS**.
2. Enter the **CSMS address** and the **Setup code**.
3. Click **Connect**.
4. When the page says that it does not know the CA of your CSMS, choose the CA file under **CA of the CSMS** and enter the code again. The first try did not use the code.

## What You'll See

The admin page shows **The controller is connected**. In the CSMS, the controller page changes to **Online**, and the **Installation** card shows **None** under **Setup Code**.

When the admin page says that the code was used or has expired, create a new code in the CSMS.

## The Installation Card

| Field | Meaning |
|---|---|
| **Installed As** | **Container**, **Package on the Host**, or **Not Reported Yet** until the controller connected |
| **Platform** | The system the controller reports |
| **Setup Code** | **Valid until** with the time while a code is open, else **None** |

Links to installer packages and a **Command for Linux** show only when the controller release that fits your CSMS has packages for a platform. Without them, run the controller as a container.

## Next Steps

- [Local Controller Members](https://www.evtivity.com/docs/csms/local-controller-members)
- [The Local Controller Page](https://www.evtivity.com/docs/csms/local-controller-page)
- [Local Power Sharing](https://www.evtivity.com/docs/csms/local-controller-power-sharing)
