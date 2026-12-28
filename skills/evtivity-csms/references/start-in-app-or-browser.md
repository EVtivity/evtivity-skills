Generated from https://www.evtivity.com/docs/basics/start-in-app-or-browser. Do not edit.

# Start in the App or Browser

How a driver starts and pays in the driver portal, the mobile app or the guest checkout.

This page shows how a session starts in the driver portal or the mobile app with an account, and in the browser without one.

## Portal or Mobile App

The driver picks a station and a connector in the [driver portal](https://www.evtivity.com/docs/portal/charging) or the [mobile app](https://www.evtivity.com/docs/mobile-app/guide/start-and-stop-a-charge).

1. The driver selects a connector and sees every part of the price and the amount of the hold. Selecting a connector reserves nothing.
2. When the session needs payment, the driver's default saved credit card is preselected. The driver can pick another saved credit card. The **Start Charging** button appears only when a saved credit card is selected. A driver whose fleet bills on account sees the fleet in place of the credit card.
3. The driver taps **Start Charging**. The portal and the app check for a plugged-in cable. When the station detects no car, they show a message with only an **OK** button that asks the driver to plug in. They do not start the station or place a hold. The driver plugs in and taps **Start Charging** again.
4. The server checks the connector, and checks that the selected credit card belongs to the driver. When a session runs there, or the start of another driver or a guest is open, the start is refused before a hold is placed.
5. The CSMS places a hold on the credit card. When the bank declines it, the station is never asked to start and nothing is charged.
6. The CSMS asks the station to start. Charging begins when the station detects the car.

The driver needs a saved credit card for a paid session. A driver needs one too when the tariff is free now but a paid tariff can apply later in the session. When the answer to a start is lost, the portal and the app ask the server what became of it. They open the running session, or offer another try when none runs.

Drivers add credit cards on [Payment Methods](https://www.evtivity.com/docs/portal/payment-methods) in the portal or under [Payments](https://www.evtivity.com/docs/mobile-app/guide/payments) in the app.

## Guest QR Checkout

A driver without an account scans the QR code on the station. Every station can have a printed QR code. An OCPP 2.1 station with a screen can also show a dynamic QR code that changes over time. Both work side by side. See [Guest Charging](https://www.evtivity.com/docs/portal/guest-charging).

1. The driver scans the QR code, picks a connector on the page and sees every part of the price and the amount of the hold.
2. On a paid tariff, the driver taps **Pay with credit card** and enters a credit card in the browser. On a free tariff, the driver starts without a credit card.
3. The payment provider places a hold on the credit card before the station is asked to start. On a decline, the session does not start.
4. The session starts. The driver follows it on a session page in the browser. An email with the link to that page arrives, so the driver finds the session again.
5. When the session ends, the actual cost is captured, at most the hold, and the rest is released.

The session is not linked to any account. The driver gets the session page and a receipt by email. A free start asks for no email address, so no email is sent.

## Next Steps

- [Start with an RFID Card](https://www.evtivity.com/docs/basics/start-with-rfid-card) for a start without a phone
- [Guest Charging](https://www.evtivity.com/docs/portal/guest-charging) for the pages a guest sees
