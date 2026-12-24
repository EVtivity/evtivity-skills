Generated from https://www.evtivity.com/docs/basics/start-with-rfid-card. Do not edit.

# Start with an RFID Card

How an RFID card starts a session, and whether a prepaid balance, a fleet or a credit card pays for it.

This page shows what happens when a driver taps an RFID card, and what pays for the session.

## RFID Card with a Prepaid Balance

An operator issues the RFID card and sets its balance in the CSMS. See [Prepaid Cards](https://www.evtivity.com/docs/csms/token-prepaid). The RFID card can belong to a driver account, but needs none.

1. The driver plugs in and taps the RFID card on the station's reader.
2. The station asks the CSMS. An RFID card with a prepaid balance never goes on a local authorization list, and its approval expires at once, so the station never keeps it in its cache.
3. The CSMS refuses the RFID card when its balance is 0 or less, with "no credit" on OCPP 2.1 and "blocked" on OCPP 1.6. It also refuses it when the RFID card already has a running session.
4. When the CSMS accepts it, the session starts. Its cost limit is the balance minus the cost of the RFID card's other sessions that are not yet settled.
5. At the cost limit, an OCPP 2.1 station stops charging itself. An OCPP 1.6 or 2.0.1 station is stopped by the CSMS. When the credit runs out, the station display shows a message and the driver gets a notice.
6. When the session ends, the CSMS deducts its cost from the balance.

Notes:

- The station cannot start a session with this RFID card while it is offline, unless the station accepts unknown RFID cards when offline.
- Drivers cannot top up a balance. Operators set and change balances in the CSMS.
- A balance change during a session applies from the next session.
- A session is linked to the driver who owns the RFID card. It shows in that driver's history. An RFID card that belongs to no driver leaves no driver history.

## RFID Card Linked to a Driver

An RFID card without a prepaid balance pays through the driver it belongs to. A fleet RFID card always charges to its fleet, whether a member holds it or not. Drivers add their own RFID cards in the [portal](https://www.evtivity.com/docs/portal/rfid-cards) or the [app](https://www.evtivity.com/docs/mobile-app/guide/rfid-cards), and operators register them in [Tokens](https://www.evtivity.com/docs/csms/tokens). See also [Using RFID Tokens](https://www.evtivity.com/docs/setup/using-rfid-tokens).

1. The driver plugs in and taps the RFID card on the station's reader.
2. The station asks the CSMS, or checks its local authorization list, and starts the session.
3. When the driver's fleet bills on account, the fleet pays and no hold is placed.
4. Otherwise the CSMS places a hold on the driver's default saved credit card right after the session starts. The driver cannot pick another credit card at the station.
5. When the driver has no saved credit card, or the bank declines the hold, the CSMS stops the session at once and bills nothing.

## Fleet Account Billing

A driver whose fleet bills on account charges without a credit card. See [Charge on Account](https://www.evtivity.com/docs/csms/fleet-billing).

- The CSMS places no hold, for portal, app and RFID card starts alike.
- When the fleet has a credit limit and no credit left, the start is refused. A session that reaches its share of the credit stops with the reason "account credit limit".
- The fleet is invoiced, on demand or by the monthly run. When the fleet invoices each member, each driver gets an invoice for their own sessions.
- A member the operator opted out pays by credit card like any other driver.

## Next Steps

- [Using RFID Tokens](https://www.evtivity.com/docs/setup/using-rfid-tokens) to register RFID cards and tap to charge
- [Tokens](https://www.evtivity.com/docs/csms/tokens) to issue prepaid RFID cards and set their limits
