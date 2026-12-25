Generated from https://www.evtivity.com/docs/csms/station-dynamic-qr-codes. Do not edit.

# Dynamic QR Codes for a Station

Check whether a station supports dynamic QR codes, turn them on, change their settings and turn them off.

On this page you turn on dynamic QR codes for one station. For many stations at once, see [Dynamic QR Codes for a Site](https://www.evtivity.com/docs/csms/site-dynamic-qr-codes).

## Before You Start

- You have the `stations:write` permission.
- The station runs OCPP 2.1, its firmware implements `WebPaymentsCtrlr`, and it has a screen that can show a changing QR code. Every other station uses printed QR codes.

## How a Dynamic QR Code Works

A dynamic QR code is shown on the station's display and changes over time. Its URL holds a time-based one-time password (TOTP). The station makes a new password every validity period, and the portal checks the password when a driver scans the code. A photo or copy of the code stops working once its password expires. Printed static QR codes keep working next to it.

## Check the Station Support

The **Dynamic QR Codes** card on the **QR Codes** tab shows the station support:

- **Supported**: the station reports `WebPaymentsCtrlr`.
- **Not supported**: the station does not know `WebPaymentsCtrlr`, lacks a setting the feature needs, or reports it as not available. **Enable** is disabled.
- **Unknown**: the station is offline, did not answer, or was not checked yet.

The card also shows what the station reports:

- **Supported URL Parameters** - the limits the station can add to the code URL (`maxcost`, `maxenergy`, `maxtime`), or **None**.
- **QR Code Quality Setting** - **Available** when the station has a QR code quality setting, else **Not available**. **Not reported** means the station has not said.

When the card opens, it uses the station's last device model report from the past 24 hours, if there is one. Select **Check support** to ask the online station now. The CSMS sends GetVariables for `WebPaymentsCtrlr` and shows the answer with the time of the check. **Check support** sends a command to the station, so it needs the `stations:write` permission.

![Dynamic QR codes card after a support check](https://www.evtivity.com/screenshots/csms/station-qr-dynamic.png)

## Turn Dynamic QR Codes On

1. Make sure the station is online.
2. Enter **Code Validity (seconds)**, from 6 to 3600. The station shows each code for this long.
3. Enter **Code Length**, from 6 to 32 characters.
4. Optionally, pick a **QR Code Quality**. It is sent only when you pick one. The field is disabled when the station reports no QR code quality setting.
5. Select **Enable**.

The fields start with the company defaults of Settings > Payment > Dynamic QR Codes (see [Dynamic QR Codes](https://www.evtivity.com/docs/csms/settings-payments#dynamic-qr-codes)).

The CSMS sends the station its `WebPaymentsCtrlr` settings: a URL template that points to the portal, the TOTP version, the validity, the length, a new random shared secret and, when you picked one, the QR code quality. The card turns **On** only when the station accepts every required setting. The QR code quality is optional: when the station does not take it, the card says so and the station keeps its own quality. Each code then opens `/qr/:stationId/:evseId/:password/v1` on the portal.

The card shows **Link template on the station**, the URL template the station holds, with a copy button. The template uses the **Driver Portal URL** of Settings > Company Info, else the `PORTAL_URL` of the deployment. The station keeps it until the next **Enable** or **Update and rotate secret**. When the portal address has changed since, a note asks you to select **Update and rotate secret** to send the new template. When the portal address is `localhost`, `127.0.0.1` or `::1`, a warning says that phones cannot open it: set the **Driver Portal URL** to an address phones can reach first.

You can select **Enable** before a support check. The CSMS stores nothing when the station answers that it does not know `WebPaymentsCtrlr`, or when its last report shows the component as not available. It then shows that the station does not support dynamic QR codes.

## Change, Rotate or Turn Off

**Update and rotate secret** sends the entered validity, length and QR code quality and the current portal address with a new shared secret. Codes made with the old secret stop working. Use it to change the settings or when the secret may have leaked.

**Disable** asks for confirmation, then turns dynamic QR codes off on the station and removes the stored secret. The portal refuses every code the station showed before. When the station is offline, the CSMS removes the secret at once, so its codes are refused. Printed QR codes keep working.

One change of a station runs at a time. A second one is refused with "Another change of this station is in progress. Try again in a moment." When a change ends without a clear answer from the station, the card says that the last change did not finish. Click **Update and rotate secret**, so that the station and the portal hold the same secret.

## What Drivers Can Do

A station can let the driver enter a maximum cost, energy, or time before it shows the code. The station adds them to the code URL as `maxcost`, `maxenergy` (Wh), and `maxtime` (seconds). The session uses them as limits, the same as with a static QR code.

After a valid scan, the CSMS can ask the station to hold the EVSE for the driver for a short time. See **Hold EVSE After QR Scan** in [Dynamic QR Codes](https://www.evtivity.com/docs/csms/settings-payments#dynamic-qr-codes).

## Next Steps

- [Dynamic QR Codes for a Site](https://www.evtivity.com/docs/csms/site-dynamic-qr-codes) to turn them on or off for many stations
- [Payment Settings](https://www.evtivity.com/docs/csms/settings-payments) for the company defaults and the EVSE hold after a scan
- [Guest Charging](https://www.evtivity.com/docs/portal/guest-charging) for what a driver without an account sees after a scan
