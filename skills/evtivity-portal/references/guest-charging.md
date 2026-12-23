Generated from https://www.evtivity.com/docs/portal/guest-charging. Do not edit.

# Guest Charging

Charge without an account using a QR code, pay with a credit card through the operator's payment provider, and track your session.

## Overview

Guest charging lets drivers use a charging station without creating a Portal account. Drivers scan a QR code, see pricing, pay with a credit card (if required), and monitor the session on a temporary tracking page.

## How It Works

1. A driver scans the QR code on a charging station.
2. The Portal opens the guest landing page showing station info, connector details, and pricing.
3. If the tariff is free, the driver taps **Start Charging** directly.
4. If the tariff requires payment, the driver taps **Pay with card** to proceed to checkout.
5. The session starts and the driver monitors progress on a temporary session page.

## Guest Landing Page

The QR code URL follows the format `/charge/:stationId/:evseId` (specific connector) or `/charge/:stationId` (station level).

### Dynamic QR Codes

Some OCPP 2.1 stations show a QR code on their display that changes over time instead of a printed one. The code holds a one-time password that is valid only for a short period, so a photo or copy of the code expires. The operator turns this on per station (see [Stations](https://www.evtivity.com/docs/csms/stations)).

When a driver scans a dynamic QR code, the portal opens `/qr/...` and checks the password:

- **Valid code**: the portal continues to the landing page of that connector, the same page a static QR code opens. With **Hold EVSE After QR Scan** on (the default), the station also shows that the scan worked and keeps local users off that EVSE for the hold time (default 180 seconds) or until the session starts. See [Dynamic QR Codes](https://www.evtivity.com/docs/csms/settings-payments#dynamic-qr-codes).
- **Expired or invalid code**: the portal shows **QR Code Not Valid** and does not start a session. Scan the QR code shown on the station again.

A valid scan gives the browser a scan token for that connector, valid for 10 minutes. At a station with dynamic QR codes, a guest start needs it: a printed or bookmarked `/charge/...` link, or a start more than 10 minutes after the scan, is refused with "Scan the QR code shown on the charger to start charging." (`QR_SCAN_REQUIRED`). Scan the code on the charger again.

![QR code not valid page](https://www.evtivity.com/screenshots/portal/qr-invalid.png)

If the station let the driver enter a maximum cost, energy, or time before it showed the code, the code URL carries them as `maxcost`, `maxenergy` (Wh), and `maxtime` (seconds). They limit the session the same way for static and dynamic QR codes.

### Single Connector Landing (`/charge/:stationId/:evseId`)

This page shows the details for a specific connector:

![Guest landing page](https://www.evtivity.com/screenshots/portal/guest-charging.png)

- **Station name** - the operator-assigned station identifier
- **Connector type** - one line per connector of the port: CCS2, CHAdeMO, Type 2, J1772 or another standard
- **Power rating** - maximum output in kW
- **Status badge** - current connector availability
- **Pricing breakdown** - tariff components (per-kWh, per-minute, flat fee, etc.). Guests see prices excluding or including tax as the operator's price display setting sets, with a note naming the tax rate.

Two buttons appear at the bottom:

- **Pay with card** - proceed to the card checkout for guest charging
- **Sign In** - redirect to the login page for authenticated charging with an account

If the driver is already logged in, the page redirects automatically to the authenticated charging flow at `/start/:stationId`.

On a station divided into units, the page names the unit charger as the signed-in page does: the unit name as the title, then the station ID and the site name, and the connector shows its port number.

When the charger does not take guest payment, the page shows **Sign In** and **Register** in place of **Pay with card**, so the guest charges with an account. **Register** appears only while drivers may create their own account. After sign-in the driver returns to the same charger.

![Guest page of a unit charger](https://www.evtivity.com/screenshots/portal/portal-guest-unit.png)

### Station Landing (`/charge/:stationId`)

This page shows all EVSEs at the station in a grid layout. Each tile displays the connector type, power rating, and current status. Tap an available connector to navigate to the single connector landing page.

For a unit, the page opens at `/charge/:stationId?unit=<unit id>` and shows only the connectors of that unit, with the unit name as the title and the station ID and site name below it.

Each port uses the same card as the signed-in charger page: status, one line per connector with its type and power, and the port number.

![Guest page of a unit's ports](https://www.evtivity.com/screenshots/portal/portal-guest-unit-ports.png)

Connectors that are faulted or unavailable are shown but cannot be selected.

When the whole station is unavailable (disabled by the operator, installing firmware, failed firmware install, or a station-level fault), both landing pages show "This station is unavailable right now. Try another station." and no connector can be selected. A guest start request at that station returns `409 STATION_UNAVAILABLE`.

## Free Stations

Some stations are configured for free charging. On these stations:

1. The guest landing page shows **Free** pricing with no cost components.
2. No credit card is required.
3. The **Pay with card** button is replaced with **Start Charging**.
4. Tap **Start Charging** to begin the session immediately without entering payment details.

## Card Checkout

When the tariff requires payment:

1. Tap **Pay with card** on the guest landing page.
2. The **Guest Checkout** page opens with the card form of the operator's payment provider (Stripe or Adyen). Card data goes straight to the provider.
3. Enter your credit or debit card number, expiration date, and CVC.
4. Enter your email address in **Email (for receipt)**. It is required.
5. The pre-authorization amount is displayed above the button: "A hold of ... will be placed on your card. You will only be charged for the energy used."
6. Tap **Start Charging** to authorize the hold and begin the session.

The system places a pre-authorization hold on your card. The final charge is captured when the session ends based on actual energy consumed and time elapsed. If the final amount is less than the hold, the difference is released. A guest has no saved card, so a cost above the hold is not charged. When the station's QR code sets a maximum cost below the hold, that maximum is the limit instead: the session stops there and you are charged no more than it.

If the card is refused, the session does not start and the page shows the reason, for example "Your card was declined. Try a different card." Try another card.

### Apple Pay and Google Pay

With Stripe, the checkout shows Apple Pay and Google Pay buttons above the card form when your device and browser offer them and the operator registered the portal domain with Stripe (see [Stripe](https://www.evtivity.com/docs/integrations/stripe)). Enter your email first, then tap the button and confirm in the wallet sheet. The wallet places the same hold as a card.

If the operator changed the payout setup of the site while the page was open, the page shows "The payment setup of this charger changed. The payment form was reloaded. Please pay again." No money is held. Pay again in the new form.

### Start Protection

Every guest start, free or paid, is checked before the station is asked to start:

- **reCAPTCHA**: when the operator turns reCAPTCHA on, the guest start needs a passing reCAPTCHA score, as the sign-in pages do.
- **Starts per address**: one client IP address can start at most **Guest Starts per IP per Hour** guest sessions in an hour (default 30).
- **Declined cards per address**: after **Declined Cards per IP per Hour** declined cards from one IP address in an hour (default 5), that address can place no new payment hold.

Over a limit, the start returns `RATE_LIMITED`. The operator sets both limits under Settings > Integrations & Features > Guest Charging, where 0 means no limit. They apply only when the server knows the guest's real IP address: behind a load balancer or ingress, set `TRUST_PROXY` (see [Environment Variables](https://www.evtivity.com/docs/configuration/environment-variables)). When the API is reached directly on a public address, they apply as is.

### Card Verification (3D Secure)

With Adyen, your bank can ask you to confirm the payment. The page shows "Complete the verification from your bank to continue." and opens your bank's page. After you confirm, the browser returns to the Card Verification page (`/payments/return`), which finishes the verification, starts the session, and opens the session tracking page. If the card is refused or the verification fails, the session does not start, no money stays held, and the page shows the reason with **View charging session**.

With Stripe, guest checkout has no verification step: a card that requires 3D Secure is declined, so use another card.

### Test Mode

When the operator runs the test payment provider, the checkout shows "Test mode, no real money. Pick a test card." and a **Test card** list instead of card fields. See [Test Payment Provider](https://www.evtivity.com/docs/integrations/test-payment-provider).

## Legal Documents

When your charging provider asks drivers to accept or acknowledge legal documents, the guest start shows one unchecked checkbox that covers every document you must answer. The checkbox shows on the **Guest Checkout** page before you pay, and on the charger page before a free start. Its text depends on the documents:

- Only documents to accept: "I accept the legal documents linked below."
- Only documents to read: "I have read the legal documents linked below."
- Both: "I accept the documents to accept and have read the documents to read, linked below." The links are listed under **To Accept:** and **To Read:**.

Each link opens the document. Check the box before you tap **Start Charging**. Without it, the page says "Accept the legal documents to start charging." The versions you accepted are recorded with the guest session. When the provider publishes a new version while the page is open, the checkbox clears and shows the new version.

## Session Tracking

After starting, you are redirected to a session tracking page at `/guest-session/:sessionToken`.

The session token is stored in the URL. You do not need an account to access this page - anyone with the URL can view the session status. Bookmark the page or keep the browser tab open to monitor your session.

The page shows:

- **Session status** - current state of the charging session
- **Live stats** - duration, energy delivered, and estimated cost (updates every 5 seconds). The cost includes tax and reads **Estimated cost (incl. tax)**, then **Total cost (incl. tax)** when the session ends, when the tariff has tax.
- **Power chart** - real-time power output graph (updates every 10 seconds)
- **Stop Charging** - tap to end the session early

### Session Statuses

| Status              | Meaning                                                |
|---------------------|--------------------------------------------------------|
| Waiting for payment | Payment not confirmed yet |
| Starting charger... | Command sent to station, waiting for transaction to begin |
| Charging            | Active energy delivery                                 |
| Idle                | EV is connected but not drawing power                  |
| Completed           | Session ended normally                                 |
| Failed              | Session could not start or encountered an error        |
| Expired             | Session token expired before charging began            |

A session that ends with a fault shows as Failed with "This session ended with a fault and was not billed." Its card hold is cancelled.

## Session Token Expiry

Each guest session has a 15-minute token that starts when you initiate the session. If the charging station does not begin the transaction within 15 minutes, the session expires automatically. Any pre-authorization hold on your card is cancelled.

## Receipt

After a paid session, a receipt is sent to the email address you entered at checkout. The receipt includes:

- Transaction ID
- Energy delivered (Wh)
- Session duration
- Total cost, labeled "incl. tax" when the tariff has tax
- Start and end timestamps

## Notes

- Guest sessions do not appear in the Activity tab or monthly statements. Those features require a driver account.
- The guest checkout page is not protected by CSRF tokens since no session cookies are involved.
- Idling notifications are sent to the guest email if one was provided.
- The receipt, idling and payment failure notices go out in the language the guest used at checkout, else in the company language.
- Expired guest sessions with pending card holds are cleaned up automatically every 5 minutes.
- No account creation is required at any point in the guest flow.
