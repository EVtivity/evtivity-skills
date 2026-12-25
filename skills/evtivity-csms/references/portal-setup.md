Generated from https://www.evtivity.com/docs/setup/portal-setup. Do not edit.

# Driver Portal Overview

What drivers see in the portal: charging, QR codes, guest checkout and their account.

The EVtivity Portal is a mobile-friendly web application for EV drivers. Drivers use it to find stations, start charging sessions, manage payments, and view their charging history.

![Portal home page with shortcut cards, the active session and recent sessions](https://www.evtivity.com/screenshots/portal/home.png)

## Navigation

The portal uses a bottom navigation bar with four tabs, and a **Reserve** tab while reservations are on:

| Tab | Purpose |
|---|---|
| Home | Shortcut cards, active session, recent sessions |
| Charge | Station search and start of a session |
| Activity | Monthly dashboard, session history, statements |
| Reserve | Reservations, while reservations are on |
| Account | Profile, security, payments, preferences |

## QR Code Charging

Each EVSE has a unique static QR code to print. It links to:

```bash
/charge/:stationId/:evseId
```

Scanning the QR code routes drivers based on their authentication state:

- **Logged-in drivers** redirect to the authenticated charging flow with payment method selection.
- **Guests** stay on the public page and can charge without an account.

### Dynamic QR Codes

OCPP 2.1 stations whose firmware implements `WebPaymentsCtrlr` and that have a display can also show a dynamic QR code. Printed QR codes keep working at these stations. The dynamic code links to:

```bash
/qr/:stationId/:evseId/:password/v1
```

The password is a time-based one-time password that the station renews every validity period. The portal checks it and then opens the same `/charge/:stationId/:evseId` page. An expired or copied code shows **QR Code Not Valid**. Check support, then enable, rotate, or disable dynamic QR codes on the station QR Codes tab (see [Dynamic QR Codes for a Station](https://www.evtivity.com/docs/csms/station-dynamic-qr-codes)). For many stations at once, use the QR Codes tab of the site (see [Dynamic QR Codes for a Site](https://www.evtivity.com/docs/csms/site-dynamic-qr-codes)).

Both QR code types accept the limits a station adds to the URL: `maxcost`, `maxenergy` (Wh), and `maxtime` (seconds).

## Guest Charging

Guests can start a session without creating an account. Two modes:

- **Free** - If the site has free vend enabled or the tariff is free, the guest plugs in and taps **Start Charging**, with no payment.
- **Paid** - The active payment provider (Stripe or Adyen) handles payment. The guest sees every part of the price and the amount held, enters a credit card and an email address, and the session starts after the bank placed the hold.

A guest who closes the page finds the session again with the link in the email, or by scanning the QR code again on the same phone.

## Authenticated Charging

Logged-in drivers follow this flow:

1. Search for a station or select from favorites.
2. Select an available EVSE and connector.
3. Choose a saved payment method or add a new one.
4. Start the session.
5. Monitor progress on the session page with real-time energy, power, and cost updates.
6. Stop the session from the portal or unplug.

## Account Management

The Account tab contains these sections:

| Section | Features |
|---|---|
| Profile | Name and phone number. The email address is shown and cannot be changed. |
| Security | Password change, two-factor authentication (email, SMS or authenticator app), passkeys |
| Notifications | Email and SMS checkbox per event type |
| Payment Methods | Add, remove, set default card through the active payment provider (Stripe or Adyen) |
| RFID Cards | Register and manage RFID tags for tap-to-charge |
| Vehicles | Add vehicles with make, model, year, color, and body type |
| Support Cases | Submit and track support requests |

## Activity Page

The Activity tab shows:

- **Monthly dashboard** - Bar chart of six months with cost, energy, or distance.
- **Session list** - All sessions for the month with status, location, distance, duration, and cost.
- **Monthly statements** - An itemized page of the sessions of one month.

## Favorites

Drivers can star stations from the station detail page. The star icon in the header opens the list of favorited stations.

## Notifications

A notification bell in the header shows an unread badge count. Tapping it opens the notification list. Each entry shows its text and a link to the session, reservation, support case or invoice it is about.

## Customization

Operators brand the portal from the CSMS Settings page:

- **Company name** - Displayed in the portal header and email templates.
- **Logo** - Shown in the portal header and login page.

The portal inherits the organization's branding automatically.

## Next Steps

- [Brand Your Network](https://www.evtivity.com/docs/setup/white-labeling) to put your logo, name and domain on the portal.
- [How Drivers Start and Pay](https://www.evtivity.com/docs/basics/how-drivers-start-and-pay) for each way a driver starts and pays for a session.
