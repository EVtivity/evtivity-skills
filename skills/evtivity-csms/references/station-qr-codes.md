Generated from https://www.evtivity.com/docs/csms/station-qr-codes. Do not edit.

# Station QR Codes

Print static QR codes for a station, and see how static and dynamic QR codes work side by side.

Generate and download QR codes for each EVSE on the station. QR codes link to the driver portal charging flow at `/charge/:stationId/:evseId`. With guest charging on, each code shows its link with a copy button.

## Static and Dynamic QR Codes Side by Side

A station can use both kinds at the same time. Neither turns the other off.

| | Static QR code | Dynamic QR code |
|---|---|---|
| Where it is | Printed: a sticker or sign you place on the station | On the screen of the station |
| Works at | Every station, with or without a screen | OCPP 2.1 stations with a screen and firmware support |
| Changes | Never | Every validity period, 60 seconds by default |
| A photo of it | Works | Stops working when its password expires |

**Example**: a guest scans the dynamic QR code at 10:00:00. With the hold on and set to 180 seconds, the station keeps the EVSE for that guest until 10:03:00, or until the session starts. Another guest who scans the printed QR code at 10:01 sees "Someone is already starting a session here. Please try again in a few minutes." and no amount is held. After the hold, or while nobody holds the EVSE, the printed QR code starts a session as usual.

## Before You Start

- You have the `stations:read` permission to download codes, and `stations:write` to change the settings on the tab.
- The station has at least one EVSE.
- For dynamic QR codes, the station runs OCPP 2.1 and its firmware supports them. See [Dynamic QR Codes for a Station](https://www.evtivity.com/docs/csms/station-dynamic-qr-codes).

## Print a Static QR Code

1. Open the station's **QR Codes** tab.
2. Click **Download** under a port.
3. Print the code and place it on the station.

To share the link of a code, click the copy button beside it. The link and the button show while guest charging is on.

![QR Codes tab with a Download button under the code of each port](https://www.evtivity.com/screenshots/csms/station-qr-tab.png)

## Hide a Station from the Portal

Turn off **List in the driver portal** in the **Driver Portal** card to hide the station from the portal search, map and location pages. Drivers still open it by its QR code, a link or their favorites. Drivers with an RFID card or the app still start charging there. Roaming partners still see it while its site is published to them. When every station of a site is hidden, the station's portal page shows no site name, address or contact.

## Dynamic QR Codes

To check whether a station supports them and to turn them on, change or turn them off, see [Dynamic QR Codes for a Station](https://www.evtivity.com/docs/csms/station-dynamic-qr-codes). For many stations at once, see [Dynamic QR Codes for a Site](https://www.evtivity.com/docs/csms/site-dynamic-qr-codes).

Dynamic QR codes work only on OCPP 2.1 stations whose firmware implements the `WebPaymentsCtrlr` component and that have a display that can show a changing QR code. Other stations use the static QR code. OCPP 1.6 and 2.0.1 stations show a note instead of the settings.

## Next Steps

- [Dynamic QR Codes for a Station](https://www.evtivity.com/docs/csms/station-dynamic-qr-codes) to turn them on for one station
- [Dynamic QR Codes for a Site](https://www.evtivity.com/docs/csms/site-dynamic-qr-codes) to turn them on or off for many stations
- [Payment Settings](https://www.evtivity.com/docs/csms/settings-payments) for the company defaults and the EVSE hold after a scan
- [Guest Charging](https://www.evtivity.com/docs/portal/guest-charging) for what a driver without an account sees after a scan
