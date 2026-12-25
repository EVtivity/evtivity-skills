Generated from https://www.evtivity.com/docs/csms/site-dynamic-qr-codes. Do not edit.

# Dynamic QR Codes for a Site

Turn dynamic QR codes on or off for one or many stations of a site, and read the result of each station.

On this page you turn dynamic QR codes on or off for the stations of a site. Printed static QR codes keep working at every station, whatever you choose here. For how both kinds work side by side, see [Station QR Codes](https://www.evtivity.com/docs/csms/station-qr-codes#static-and-dynamic-qr-codes-side-by-side).

## Before You Start

- You have the `stations:write` permission. With `stations:read` you see the list.
- The stations run OCPP 2.1, have a screen that can show a changing QR code, and their firmware supports dynamic QR codes. Other stations use printed QR codes.
- The stations are online. An offline station cannot be enabled.
- The **Driver Portal URL** of [Company Info](https://www.evtivity.com/docs/csms/settings-company) is a web address that phones can reach.

## Find the Stations

1. Open the site and select the **QR Codes** tab.
2. Select **Dynamic**. The **Static** tab beside it holds the printable QR codes of all stations.

The list shows each station with its status:

| Status | Meaning |
|---|---|
| **On** | The station shows dynamic QR codes. The row says since when. |
| **Off** | The station can show them, and they are off. |
| **Not supported** | The station does not use OCPP 2.1, or its firmware does not support dynamic QR codes. |
| **Unknown** | Not checked yet. The station answers when you enable it. |

Search by station, or filter by status and connectivity. **Last Change** shows the newest change and its result.

## Turn Them On or Off

1. Select the stations. The checkbox in the header selects the stations on the page. A selection stays when you change the page or a filter.
2. Click **Enable** or **Disable**. The button shows how many of the selected stations it applies to, for example **Enable (12)**.
3. Read the question and confirm.

![Dynamic QR codes of a site with two stations selected and Enable (2)](https://www.evtivity.com/screenshots/csms/site-dynamic-qr-codes.png)

For one station, use the button in its row.

**Enable** gives each station a new secret and uses the company defaults for validity, length and quality. To change them, see [Dynamic QR Codes](https://www.evtivity.com/docs/csms/settings-payments#dynamic-qr-codes) in the payment settings. A station that is on already is skipped and keeps its secret.

**Disable** ends the dynamic QR codes of the station, and the portal refuses the codes it showed before. An offline station can still show its last QR codes. The portal refuses them too.

**Example**: a site has 40 stations. You select all 40. 25 can be enabled, 10 are on already and 5 do not support dynamic QR codes. The button reads **Enable (25)**, and the question says that 15 other selected stations stay as they are.

You can change at most 500 stations at a time.

## What You'll See

A line above the list counts the finished stations, for example "Enabling: 8 of 25 stations finished". The work continues on the server when you leave the page. At the end it reads, for example, "Last enable: 24 enabled, 1 failed, 0 skipped".

## When a Station Fails

The row gives the reason. Click **Try Failed Stations Again** to repeat the change for these stations only.

| Reason | What to do |
|---|---|
| The station was offline. | Try again when it is online. |
| The station did not accept the settings. | Open the station and click **Check support** on its **QR Codes** tab. |
| The station did not answer. It may show QR codes that the portal refuses. Try again. | Try again. Printed QR codes still work. |
| The server stopped during the change. | Try again. EVtivity does not resume the change by itself. |

A yellow **On** badge means that the QR codes on the screen may not work. The row says which case applies:

- The last change did not finish. Click **Update and rotate secret** on the station page, or disable and enable the station.
- The station reports that its dynamic QR codes are off. Disable and enable it.

## Next Steps

- [Station QR Codes](https://www.evtivity.com/docs/csms/station-qr-codes): print QR codes and set up one station.
- [Payment Settings](https://www.evtivity.com/docs/csms/settings-payments#dynamic-qr-codes): set the defaults and the hold after a scan.
- [Guest Charging](https://www.evtivity.com/docs/portal/guest-charging): see what a driver without an account sees after a scan.
