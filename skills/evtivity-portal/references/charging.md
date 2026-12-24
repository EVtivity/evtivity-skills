Generated from https://www.evtivity.com/docs/portal/charging. Do not edit.

# Start a Charging Session

Find a station, select a connector, choose a payment method, and start charging as an authenticated driver.

On this page you find a station, choose a connector and start charging as a signed-in driver.

## Before You Start

- You are signed in to the Portal. See [Sign In](https://www.evtivity.com/docs/portal/sign-in).
- Your email address is verified. See [Verify Your Email](https://www.evtivity.com/docs/portal/registration#verify-your-email).
- You have a payment method, unless the tariff is free and no paid tariff can apply later in the session. You also need none when your fleet bills on account. See [Payment Methods](https://www.evtivity.com/docs/portal/payment-methods).

## QR Code Flow

Every charging station has a QR code that links to the Portal.

1. Scan the QR code with your phone camera. The URL format is `/charge/:stationId/:evseId` (specific connector) or `/charge/:stationId` (station level).
2. If you are logged in, the Portal redirects you to the authenticated charging page at `/start/:stationId`. If a specific connector was in the QR code, the page shows only that connector, preselected. Tap **Show All 4 Ports** (with the number of ports of the station) to see the others. The mobile app does the same.
3. If you are not logged in, you see the guest landing page. Tap **Sign In** to log in and continue with authenticated charging, or charge as a guest (see [Guest Charging](https://www.evtivity.com/docs/portal/guest-charging)).

## Search for a Station

1. Open the Portal and tap the **Charge** tab in the bottom navigation.
2. The search page detects your location through the browser. Nearby stations within 10 miles are displayed automatically.
3. Use the search bar to find stations by name, ID, or address.
4. Tap a station to open the station detail page.

When the operator has roaming turned on, choose **Our Network** or **Partner Networks** above the results.

![Station search with a list of nearby stations](https://www.evtivity.com/screenshots/portal/charger-search.png)

If location access is denied, a banner prompts you to enable location services. You can still search by name or address.

The Portal remembers your rounded location for 24 hours in the browser, not the results.

The operator can divide a station into units (separate charger boxes of one station). Each unit is then its own result, with the unit name as its title and the station ID under it. Tap a unit to open the station detail page for that unit.

![Search results with units](https://www.evtivity.com/screenshots/portal/portal-search-units.png)

## Select a Connector

1. On the station detail page, tap an available connector tile.
2. Only connectors with a startable status (available, occupied, preparing, ev_connected, or finishing) can be selected. A connector you reserved can also be selected. A connector reserved by another driver cannot. No connector can be selected while the station is unavailable.
3. The selected connector is highlighted with a border.

## Pre-Start Status Check

Before starting, the Portal sends a TriggerMessage to the station to request a fresh StatusNotification.

1. The system triggers a status refresh from the station.
2. If no cable is detected, the **EV Not Detected** dialog asks you to plug in your vehicle. It has only an **OK** button. The Portal sends nothing to the station and places no hold. Plug in your vehicle and tap **Start Charging** again. The dialog shows a short animation of a charging handle plugging into a car, with the inlet of the connector type of the port. With reduced motion turned on in your system settings, it shows the handle plugged in without moving.
3. If the connector is ready (cable connected), the session starts immediately.

This check prevents failed start attempts when the cable is not plugged in.

On an OCPP 2.1 station, you can also start from the Portal when your cable is already plugged in and the station is waiting for authorization.

## Select a Payment Method

1. After selecting a connector, your default payment method is shown.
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

## Active Session

After starting, the Portal shows the session detail page with live charging data:

- **Energy** - kWh delivered so far, updating in real time
- **Estimated cost** - running cost based on the tariff and energy consumed
- **Duration timer** - elapsed time since the session started
- **Stop Charging button** - tap to end the session early

The session detail page updates via polling to show the latest data from the station. The polling interval is a few seconds during active charging.

When the session completes (when you stop it or the station ends it), the page shows the final session summary with total energy, duration, and cost. You can have one active session at a time.

When the station refuses the stop, the page shows "The station rejected the stop request. The session is still charging." When the station is offline, the page reports that too, and the session keeps running until the station ends it.

### Ghost Transaction Recovery

If the station rejects the start command because it already has an active transaction the CSMS does not know about, the system automatically:

1. Stops the unknown transaction on the station.
2. Retries the start command.
3. If the retry succeeds, charging begins normally.

## Notes

- The Portal supports OCPP 1.6, 2.0.1 and 2.1 stations.
- If a session fails to start, the Portal displays an error message with the reason from the station.
- A start request at an unavailable station returns `409 STATION_UNAVAILABLE`.

## Next Steps

- [Station Detail Page](https://www.evtivity.com/docs/portal/station-page): what the price, the ports and the status colors mean.
- [Sessions and Receipts](https://www.evtivity.com/docs/portal/sessions): read the receipt of a session.
- [Support Cases](https://www.evtivity.com/docs/portal/support-cases): report a problem to the operator.
