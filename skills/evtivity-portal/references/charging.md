Generated from https://www.evtivity.com/docs/portal/charging. Do not edit.

# Start a Charging Session

Find a station, select a connector, choose a payment method, and start charging as an authenticated driver.

## Overview

Authenticated drivers can start charging sessions by scanning a QR code at a station or by searching for stations in the Portal. This guide covers both entry points, the station detail page, and the active session experience.

## QR Code Flow

Every charging station has a QR code that links to the Portal.

1. Scan the QR code with your phone camera. The URL format is `/charge/:stationId/:evseId` (specific connector) or `/charge/:stationId` (station level).
2. If you are logged in, the Portal redirects you to the authenticated charging page at `/start/:stationId`. If a specific connector was in the QR code, the page shows only that connector, preselected. Tap **Show All 4 Ports** (with the number of ports of the station) to see the others. The mobile app does the same.
3. If you are not logged in, you see the guest landing page. Tap **Sign In** to log in and continue with authenticated charging, or charge as a guest (see [Guest Charging](https://www.evtivity.com/docs/portal/guest-charging)).

## Search for a Station

1. Open the Portal and tap the **Charge** tab in the bottom navigation.
2. The search page detects your location via browser geolocation. Nearby stations within 10 miles are displayed automatically.
3. Use the search bar to find stations by name, ID, or address.
4. Tap a station to open the station detail page.

When the operator has roaming turned on, choose **Our Network** or **Partner Networks** above the results.

![Station search](https://www.evtivity.com/screenshots/portal/charger-search.png)

If location access is denied, a banner prompts you to enable location services. You can still search by name or address.

The Portal remembers your rounded location for 24 hours in the browser, not the results.

When the operator has divided a station into units (separate charger boxes of one station), each unit is its own result, with the unit name as its title and the station ID under it. Tap a unit to open the station detail page for that unit.

![Search results with units](https://www.evtivity.com/screenshots/portal/portal-search-units.png)

## Station Detail Page

The station detail page at `/start/:stationId` shows everything you need to start a session.

For a unit, the page opens at `/start/:stationId?unit=<unit id>`. It shows the unit name at the top with the station ID below it, and the EVSE grid shows only the connectors of that unit. The favorites star and **Notify Me When Free** apply to that unit. A QR code of a connector opens the page with that connector's unit named at the top. Starting, the session and billing stay with the station and its connector, as at any other station.

![Station detail page of a unit](https://www.evtivity.com/screenshots/portal/portal-charger-unit.png)

### Station Information

- **Station ID and site name** - displayed at the top of the page
- **Online/offline status** - indicator showing whether the station is communicating with the CSMS
- **Address** - tap to view the [Location Detail](https://www.evtivity.com/docs/portal/location-detail) page with map and popular times
- **Site contact information** - shown when the operator marks the contact as public
- **Favorites star** - shows whether the station is in your [Favorites](https://www.evtivity.com/docs/portal/favorites). Tap **Add to Favorites** or **Remove from Favorites** to change it
- **Report Issue** - link to create a support case about this station, shown while the operator has Support turned on

### Pricing

The pricing section displays the resolved tariff for your account. This is the price the operator has assigned based on your driver group or the default tariff. Pricing components may include per-kWh rates, per-minute rates, flat fees, or a combination.

Prices are shown excluding or including tax, depending on your **Show prices** choice in [Account settings](https://www.evtivity.com/docs/portal/account) or, until you choose, the operator default. When the tariff has tax, a note below the price says which one you see, for example "Prices include 19% tax" or "Prices exclude 19% tax, which is added to the amount charged". Prices show 2 to 4 decimals, so a price such as 0.357 per kWh is not rounded. The pricing section appears once the Portal knows which display applies.

When the resolved tariff has time-of-day or other restrictions, a one-line summary appears below the rate, for example "Mon, Tue, Wed 09:00-17:00" or "Holiday rate". For a time or day restriction, the summary names the timezone of the time window, for example "Times in Europe/Berlin". If the site is in free vend mode, the section shows **Free charging at this site** instead of a rate.

When the price can change during the session, a note says so: "The price can change during the session (time of day, day or energy charged)." This happens when the operator bills each tariff change separately and the station has tariffs for other times or amounts of energy.

A tariff shows as free when all its prices are zero, whatever its tax rate.

When your tariff limits the charging current and the charger is an AC charger the operator manages with load management, the price shows the limit too, for example "Max 16 A per phase". Your session then charges at no more than that current.

When a station has AC and DC EVSEs with different prices, the pricing section shows the AC and DC prices side by side. On a station whose EVSEs are all AC or all DC, it shows that price. Each kind lists its energy, time, session fee and idle fee. The station shows as free only when charging is free at both kinds, and the payment method follows the EVSE you pick.

### EVSE Grid

The EVSE grid shows every port (EVSE) at the station. Each tile displays:

- **Status badge** - color-coded availability status of the port
- **One line per connector** - the connector face, the connector type (J1772, Type 2, CCS1, CCS2, CHAdeMO, NACS and other standards), and that connector's maximum power in kW and current in amps. A port with two connectors, such as CCS1 and CHAdeMO, shows two lines. The port charges one vehicle at a time through any of its connectors.
- **Port number** - the physical port identifier on the station

#### Connector Status Colors

| Status       | Color  | Meaning                                    |
|--------------|--------|--------------------------------------------|
| Available    | Green  | Ready for use, no cable detected           |
| Charging | Blue | Active charging session in progress |
| Occupied | Blue | In use, or a cable is plugged in |
| Finishing | Violet | Session ended, cable still connected |
| Preparing    | Cyan   | Cable connected, waiting for authorization |
| EV Connected | Cyan   | Cable connected to the vehicle             |
| Reserved     | Orange | Held by a reservation until the time shown |
| Suspended EV, Suspended EVSE | Yellow | Session paused by the vehicle or the station |
| Faulted      | Red    | Hardware or communication error            |
| Unavailable  | Red    | Taken out of service by operator           |

#### Station Unavailable

When the whole station is unavailable, the page shows "This station is unavailable right now. Try another station." and no connector tile can be selected. This happens when the operator disabled the station, a firmware install is running or failed, or the station reports a fault. A single faulted connector blocks only that connector.

## Select a Connector

1. On the station detail page, tap an available connector tile.
2. Only connectors with a startable status (available, occupied, preparing, ev_connected, or finishing) can be selected. A connector you reserved can also be selected. A connector reserved by another driver cannot. No connector can be selected while the station is unavailable.
3. The selected connector is highlighted with a border.
4. After a QR scan, only the scanned connector is shown. Tap **Show All 4 Ports** (with the number of ports of the station) to pick another one.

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

### Charge on Account

If your fleet bills your sessions on account, the station page shows **Billed to** and your fleet in place of the payment methods. You start without a card, no amount is held, and your fleet pays the session on its invoice. At a free vend site nothing is billed. See [Fleets](https://www.evtivity.com/docs/csms/fleets). When your fleet invoices each member, the page shows "Billed to you via" and your fleet, and the session goes on your monthly invoice. See [Invoices](https://www.evtivity.com/docs/portal/invoices).

![Station page billed to the fleet](https://www.evtivity.com/screenshots/portal/charger-detail-billed-to.png)

## Start Charging

1. Tap **Start Charging**.
2. The Portal sends a `RequestStartTransaction` / `RemoteStartTransaction` (OCPP 1.6) command to the station.
3. The session detail page opens automatically.

### Start on Your Reservation

When you hold a reservation on the station, start as usual on the reserved connector. The session is linked to your reservation, so no no-show fee applies. Starting with the RFID card you last used works the same way. Another driver cannot use your reservation: if someone else starts on the connector, you are notified and no no-show fee applies.

## Reserve a Connector

When the operator has turned on reservations, you can hold a connector before you arrive.

You need a default payment method to reserve, because a no-show or cancellation fee can apply. See [Payment Methods](https://www.evtivity.com/docs/portal/payment-methods).

1. Tap the **Reserve** tab, then **New reservation**.
2. Search for the station and select it.
3. Optionally select a connector, then set **Starts at** and **Expires at**.
4. Tap **Reserve Port**.

A reservation that starts now is sent to the station, and the Portal waits for the station to confirm the hold. If the station refuses or does not answer, the Portal shows an error and the reservation is cancelled with no fee. A reservation that starts later is sent to the station at its start time.

A no-show fee applies only when the station confirmed the hold, you did not charge, and the station stayed available. If the station goes offline or reports a fault during your reservation, the reservation is cancelled, no fee is charged, and you get a notification. A cancellation fee applies only when you cancel inside the operator's cancellation window. The Portal shows the no-show fee before you reserve, and the cancellation policy on the reservation.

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

- Charging sessions require a verified email and a valid payment method, unless the tariff is free and no paid tariff can apply later in the session.
- A driver whose fleet bills on account needs no payment method.
- The Portal supports OCPP 1.6, 2.0.1 and 2.1 stations.
- Live session data (energy, cost, duration) updates in real time via polling.
- If a session fails to start, the Portal displays an error message with the reason from the station.
- A start request at an unavailable station returns `409 STATION_UNAVAILABLE`.
