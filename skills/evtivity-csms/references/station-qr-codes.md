Generated from https://www.evtivity.com/docs/csms/station-qr-codes. Do not edit.

# Station QR Codes

Print static QR codes and set up dynamic QR codes for a station.

Generate and download QR codes for each EVSE on the station. QR codes link to the driver portal charging flow at `/charge/:stationId/:evseId`. With guest charging on, each code shows its link with a copy button.

## Before You Start

- You have the `stations:read` permission to download codes, and `stations:write` to change the settings on the tab.
- The station has at least one EVSE.
- For dynamic QR codes, the station runs OCPP 2.1 and its firmware supports them. See **Dynamic QR Codes** below.

## Print a Static QR Code

1. Open the station's **QR Codes** tab.
2. Click **Download** under a port.
3. Print the code and place it on the station.

![QR Codes tab with a Download button under the code of each port](https://www.evtivity.com/screenshots/csms/station-qr-tab.png)

## Hide a Station from the Portal

Turn off **List in the driver portal** in the **Driver Portal** card to hide the station from the portal search, map and location pages. Drivers still open it by its QR code, a link or their favorites. Drivers with an RFID card or the app still start charging there. Roaming partners still see it while its site is published to them. When every station of a site is hidden, the station's portal page shows no site name, address or contact.

## Dynamic QR Codes

A static QR code is printed once and never changes. A dynamic QR code is shown on the station's display and changes over time. Its URL holds a time-based one-time password (TOTP). The station makes a new password every validity period, and the portal checks the password when a driver scans the code. A photo or copy of the code stops working once its password expires.

Dynamic QR codes work only on OCPP 2.1 stations whose firmware implements the `WebPaymentsCtrlr` component and that have a display that can show a changing QR code. Other stations use the static QR code. OCPP 1.6 and 2.0.1 stations show a note instead of the settings.

### Check the Station Support

The **Dynamic QR Codes** card on the **QR Codes** tab shows the station support:

- **Supported**: the station reports `WebPaymentsCtrlr`.
- **Not supported**: the station does not know `WebPaymentsCtrlr`, lacks a setting the feature needs, or reports it as not available. **Enable** is disabled.
- **Unknown**: the station is offline, did not answer, or was not checked yet.

The card also shows what the station reports:

- **Supported URL Parameters** - the limits the station can add to the code URL (`maxcost`, `maxenergy`, `maxtime`), or **None**.
- **QR Code Quality Setting** - **Available** when the station has a QR code quality setting, else **Not available**. **Not reported** means the station has not said.

When the card opens, it uses the station's last device model report from the past 24 hours, if there is one. Select **Check support** to ask the online station now. The CSMS sends GetVariables for `WebPaymentsCtrlr` and shows the answer with the time of the check. **Check support** sends a command to the station, so it needs the `stations:write` permission.

![Dynamic QR codes card after a support check](https://www.evtivity.com/screenshots/csms/station-qr-dynamic.png)

### Turn Dynamic QR Codes On

1. Make sure the station is online.
2. Enter **Password validity (seconds)**, from 6 to 3600. The station shows each code for this long.
3. Enter **Password length**, from 6 to 32 characters.
4. Optionally, pick a **QR Code Quality**. It is sent only when you pick one. The field is disabled when the station reports no QR code quality setting.
5. Select **Enable**.

The fields start with the company defaults of Settings > Payment > Dynamic QR Codes (see [Dynamic QR Codes](https://www.evtivity.com/docs/csms/settings-payments#dynamic-qr-codes)).

The CSMS sends the station its `WebPaymentsCtrlr` settings: a URL template that points to the portal, the TOTP version, the validity, the length, a new random shared secret and, when you picked one, the QR code quality. The card turns **On** only when the station accepts every required setting. The QR code quality is optional: when the station does not take it, the card says so and the station keeps its own quality. Each code then opens `/qr/:stationId/:evseId/:password/v1` on the portal.

The card shows **Link template on the station**, the URL template the station holds, with a copy button. The template uses the **Driver Portal URL** of Settings > Company Info, else the `PORTAL_URL` of the deployment. The station keeps it until the next **Enable** or **Update and rotate secret**. When the portal address has changed since, a note asks you to select **Update and rotate secret** to send the new template. When the portal address is `localhost`, `127.0.0.1` or `::1`, a warning says that phones cannot open it: set the **Driver Portal URL** to an address phones can reach first.

You can select **Enable** before a support check. The CSMS stores nothing when the station answers that it does not know `WebPaymentsCtrlr`, or when its last report shows the component as not available. It then shows that the station does not support dynamic QR codes.

### Change, Rotate or Turn Off

**Update and rotate secret** sends the entered validity, length and QR code quality and the current portal address with a new shared secret. Codes made with the old secret stop working. Use it to change the settings or when the secret may have leaked.

**Disable** asks for confirmation, then turns dynamic QR codes off on the station and removes the stored secret. The portal refuses every code the station showed before. When the station is offline, the CSMS removes the secret at once, so its codes are refused.

### What Drivers Can Do

A station can let the driver enter a maximum cost, energy, or time before it shows the code. The station adds them to the code URL as `maxcost`, `maxenergy` (Wh), and `maxtime` (seconds). The session uses them as limits, the same as with a static QR code.

After a valid scan, the CSMS can ask the station to hold the EVSE for the driver for a short time. See **EVSE Hold After QR Scan** in [Dynamic QR Codes](https://www.evtivity.com/docs/csms/settings-payments#dynamic-qr-codes).

## Next Steps

- [Payment Settings](https://www.evtivity.com/docs/csms/settings-payments) for the company defaults and the EVSE hold after a scan
- [Guest Charging](https://www.evtivity.com/docs/portal/guest-charging) for what a driver without an account sees after a scan
