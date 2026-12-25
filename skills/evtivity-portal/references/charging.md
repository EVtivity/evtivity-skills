Generated from https://www.evtivity.com/docs/portal/charging. Do not edit.

# Start a Charging Session

Find a station, select a connector, choose a payment method, and start charging as an authenticated driver.

Find a station, choose a connector and start charging as a signed-in driver.

## Before You Start

- You are signed in to the Portal. See [Sign In](https://www.evtivity.com/docs/portal/sign-in).
- Your email address is verified. See [Verify Your Email](https://www.evtivity.com/docs/portal/registration#verify-your-email).
- You have a payment method, unless the tariff is free and no paid tariff can apply later in the session. You also need none when your fleet bills on account. See [Payment Methods](https://www.evtivity.com/docs/portal/payment-methods).

## QR Code Flow

The QR code of a charger links to the Portal. It is printed on the charger, or shown on its screen when the station has one. Both kinds can be in use at the same station. See [Printed and Dynamic QR Codes](https://www.evtivity.com/docs/portal/guest-charging#printed-and-dynamic-qr-codes).

1. Scan the QR code with your phone camera. The web address of a printed QR code is `/charge/:stationId/:evseId` (specific connector) or `/charge/:stationId` (station level).
2. If you are logged in, the Portal redirects you to the authenticated charging page at `/start/:stationId`. If a specific connector was in the QR code, the page shows only that connector, preselected. Tap **Show All 4 Ports** (with the number of ports of the station) to see the others. The mobile app does the same.
3. If you are not logged in, you see the guest landing page. Tap **Sign In**, or charge as a guest (see [Guest Charging](https://www.evtivity.com/docs/portal/guest-charging)).

### Scan Inside the Portal

On the Home page, tap **Scan QR Code** and point the camera at the QR code. **Scan from a photo** works without camera access. Both read printed and dynamic QR codes, and say when a QR code is not from a charger.

![Scan QR Code page with the camera on the QR code of a charger](https://www.evtivity.com/screenshots/portal/scan-qr.png)

## Search for a Station

1. Open the Portal and tap the **Charge** tab in the bottom navigation.
2. The search page detects your location through the browser. Nearby stations within 10 miles are displayed automatically.
3. Use the search bar to find stations by name, ID, or address.
4. Tap a station to open the station detail page. It shows every part of the price. See [Pricing](https://www.evtivity.com/docs/portal/station-page#pricing).

When the operator has roaming turned on, choose **Our Network** or **Partner Networks** above the results.

![Station search with a list of nearby stations](https://www.evtivity.com/screenshots/portal/charger-search.png)

If location access is denied, a banner prompts you to enable it. You can still search by name or address.

The Portal remembers your rounded location for 24 hours in the browser, not the results.

The operator can divide a station into units (separate charger boxes of one station). Each unit is then its own result, with the unit name as its title and the station ID under it. Tap a unit to open the station detail page for that unit.

![Search results with units](https://www.evtivity.com/screenshots/portal/portal-search-units.png)

## Select a Connector

1. On the station detail page, tap an available connector tile.
2. Only connectors with the status **Available**, **Preparing**, **Plugged In** or **Unplug to Finish** can be selected. A connector you reserved can also be selected. A connector reserved by another driver cannot. No connector can be selected while the station is unavailable.
3. The selected connector gets a border.

When a QR code opens a busy connector, the page gives the reason in place of **Start Charging**, or leads you to your own session there.

## Pre-Start Status Check

Before starting, the Portal asks the station for its status (`TriggerMessage`).

1. The system triggers a status refresh from the station.
2. If no cable is detected, the **EV Not Detected** dialog asks you to plug in your vehicle. Nothing is sent and no amount is held. Plug in your vehicle and tap **Start Charging** again.
3. If the connector is ready (cable connected), the session starts immediately.

On an OCPP 2.1 station, you can also start when your cable is already plugged in and the station waits for authorization.

## Select a Payment Method

1. Your default payment method is shown.
2. To use a different card, select it in the list of your saved cards.
3. If you have no payment method on file and the tariff is not free, you must add one before starting. See [Payment Methods](https://www.evtivity.com/docs/portal/payment-methods). You also need one when the current tariff is free but a paid tariff can apply later in the session.

![Station page with the price, the selected port, a saved credit card as the payment method and Start Charging](https://www.evtivity.com/screenshots/portal/charger-detail-payment.png)

### Charge on Account

If your fleet bills your sessions on account, the station page shows **Billed to** and your fleet in place of the payment methods. You start without a credit card, no amount is held, and your fleet pays the session on its invoice. At a free vend site nothing is billed. See [Fleets](https://www.evtivity.com/docs/csms/fleets). When your fleet invoices each member, the page shows "Billed to you via" and your fleet, and the session goes on your monthly invoice. See [Invoices](https://www.evtivity.com/docs/portal/invoices).

![Station page billed to the fleet](https://www.evtivity.com/screenshots/portal/charger-detail-billed-to.png)

## Start Charging

1. Tap **Start Charging**.
2. The Portal sends a `RequestStartTransaction` / `RemoteStartTransaction` (OCPP 1.6) command to the station.
3. The session detail page opens automatically.

When the session does not start, or the connection drops at the start, see [When Charging Does Not Start](https://www.evtivity.com/docs/portal/start-problems).

## Active Session

After starting, the Portal shows the session detail page with live charging data:

- **Energy** - kWh delivered so far, updating in real time
- **Estimated cost** - running cost based on the tariff and energy consumed
- **Duration timer** - elapsed time since the session started
- **Idle fee note** - when your car stops charging at a price with an idle fee, the time at which the idle fee starts, or since when it counts
- **Paused by the Charger** - charging goes on by itself when the charger gives power again
- **Stop Charging button** - tap to end the session early

The page updates every few seconds while you charge.

When the session completes (when you stop it or the station ends it), the page shows the final session summary with total energy, duration, and cost. You can have one active session at a time.

When the station refuses the stop, the page shows "The station rejected the stop request. The session is still charging." When the station is offline, the page says so. The stop is sent when the station reconnects, and the session keeps running until then.

## Notes

- The Portal supports OCPP 1.6, 2.0.1 and 2.1 stations.
- A start request at an unavailable station returns `409 STATION_UNAVAILABLE`.

## Next Steps

- [When Charging Does Not Start](https://www.evtivity.com/docs/portal/start-problems): see what each message means.
- [Station Detail Page](https://www.evtivity.com/docs/portal/station-page): what the price, the ports and the status colors mean.
- [Sessions and Receipts](https://www.evtivity.com/docs/portal/sessions): read the receipt of a session.
- [Support Cases](https://www.evtivity.com/docs/portal/support-cases): report a problem to the operator.
