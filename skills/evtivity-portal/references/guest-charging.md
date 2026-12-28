Generated from https://www.evtivity.com/docs/portal/guest-charging. Do not edit.

# Guest Charging

Charge without an account using a QR code, pay with a credit card through the operator's payment provider, and track your session.

## Overview

Guest charging lets drivers use a charging station without creating a Portal account. Drivers scan a QR code, see every part of the price, pay with a credit card (if required), and follow the session on its own page.

## In This Section

- [Pay as a Guest](https://www.evtivity.com/docs/portal/guest-checkout): Pay with a credit card or a wallet at a charger, without an account.
- [Guest Session Page](https://www.evtivity.com/docs/portal/guest-session): What the tracking page of a guest session shows, when the session expires, and what the receipt contains.

## How It Works

1. A driver scans the QR code on a charging station.
2. The Portal opens the guest landing page showing station info, connector details, and pricing.
3. If the tariff is free, the driver taps **Start Charging** directly.
4. If the tariff requires payment, the driver taps **Pay with credit card** to proceed to checkout.
5. The session starts, and the driver follows it on the session page. An email with the link to that page goes to the address the driver entered.

## Guest Landing Page

The QR code URL follows the format `/charge/:stationId/:evseId` (specific connector) or `/charge/:stationId` (station level).

### Printed and Dynamic QR Codes

A station can have both kinds of QR code at the same time:

| | Printed QR code | Dynamic QR code |
|---|---|---|
| Where it is | A sticker or sign at the charger | The screen of an OCPP 2.1 station that has one |
| What it holds | The web address `/charge/...`, always the same | A one-time password that changes after a short time |
| A photo of it | Works | Stops working when the password expires |

Both lead to the same charger page and the same prices. A printed QR code starts a guest at every station, with dynamic QR codes on or off. The operator turns dynamic QR codes on per station (see [Station QR Codes](https://www.evtivity.com/docs/csms/station-qr-codes#dynamic-qr-codes)).

### Dynamic QR Codes

When a driver scans a dynamic QR code, the portal opens `/qr/...` and checks the password:

- **Valid code**: the portal continues to the landing page of that connector, the same page a printed QR code opens. With **Hold EVSE After QR Scan** on (the default), the station also shows that the scan worked. It keeps local users off that EVSE for the hold time (default 180 seconds) or until the session starts. See [Dynamic QR Codes](https://www.evtivity.com/docs/csms/settings-payments#dynamic-qr-codes).
- **Expired or invalid code**: the portal shows **QR Code Not Valid** and does not start a session. Scan the QR code shown on the station again.

![QR code not valid page](https://www.evtivity.com/screenshots/portal/qr-invalid.png)

Only one driver starts at a connector at a time. For what a second guest sees, see [Someone Else Is Starting](https://www.evtivity.com/docs/portal/start-problems#someone-else-is-starting).

### Single Connector Landing (`/charge/:stationId/:evseId`)

This page shows the details for a specific connector:

- **Station name** - the operator-assigned station identifier
- **Connector type** - one line per connector of the port: CCS2, CHAdeMO, Type 2, J1772 or another standard
- **Power rating** - maximum output in kW
- **Status badge** - current connector availability
- **Hours of Operation** - the opening hours of the site, with the time at the site beside them
- **Prices** - each part by name: **Energy**, **Charging time**, **Start fee** and **Idle fee**, then the amount held on the credit card. Guests see prices excluding or including tax as the operator's price display setting sets, with a note naming the tax rate. See [Pricing](https://www.evtivity.com/docs/portal/station-page#pricing) for how to read them.

Two buttons appear at the bottom:

- **Pay with credit card** - proceed to the card checkout for guest charging
- **Sign In** - redirect to the login page for authenticated charging with an account

If the driver is already logged in, the page redirects automatically to the authenticated charging flow at `/start/:stationId`.

On a station divided into units, the page names the unit charger as the signed-in page does: the unit name as the title, then the station ID and the site name, and the connector shows its port number.

When the charger does not take guest payment, the page shows **Sign In** and **Register** in place of **Pay with credit card**, so the guest charges with an account. **Register** appears only while drivers may create their own account. After sign-in the driver returns to the same charger.

![Guest landing page](https://www.evtivity.com/screenshots/portal/guest-charging.png)

![Guest page of a unit charger](https://www.evtivity.com/screenshots/portal/portal-guest-unit.png)

### Station Landing (`/charge/:stationId`)

This page shows all EVSEs at the station in a grid layout. Each tile displays the connector type, power rating, and current status. Tap an available connector to navigate to the single connector landing page.

For a unit, the page opens at `/charge/:stationId?unit=<unit id>` and shows only the connectors of that unit. The unit name is the title, with the station ID and site name below it.

Each port uses the same card as the signed-in charger page: status, one line per connector with its type and power, and the port number.

![Guest page of a unit's ports](https://www.evtivity.com/screenshots/portal/portal-guest-unit-ports.png)

Connectors that are faulted or unavailable are shown but cannot be selected.

The whole station can be unavailable: disabled by the operator, installing firmware, after a failed firmware install, or with a station-level fault. Both landing pages then show "This station is unavailable right now. Try another station." and no connector can be selected. A guest start request at that station returns `409 STATION_UNAVAILABLE`.

## Free Stations

Some stations are configured for free charging. On these stations:

1. The guest landing page shows **Free** pricing with no cost components.
2. No credit card is required.
3. The **Pay with credit card** button is replaced with **Start Charging**.
4. Tap **Start Charging** to begin the session immediately without entering payment details.

## Notes

- Guest sessions do not appear in the Activity tab or monthly statements. Those features require a driver account.
- The guest checkout page is not protected by CSRF tokens since no session cookies are involved.
- Idling notifications are sent to the guest email if one was provided.
- The receipt, idling and payment failure notices go out in the language the guest used at checkout, else in the company language.
- Expired guest sessions with pending card holds are cleaned up automatically every 5 minutes.
- No account creation is required at any point in the guest flow.
- When the operator turns guest charging off, sessions that run go on. The guest still follows and stops them.

## Next Steps

- [Pay as a Guest](https://www.evtivity.com/docs/portal/guest-checkout): pay by credit card without an account.
- [Guest Session Page](https://www.evtivity.com/docs/portal/guest-session): follow your session and get the receipt.
- [Registration and Authentication](https://www.evtivity.com/docs/portal/registration): create your driver account.
