Generated from https://www.evtivity.com/docs/basics/how-drivers-start-and-pay. Do not edit.

# How Drivers Start and Pay

The five ways a driver starts a charging session and how each one is paid, from the portal and app to RFID cards, guest QR checkout and payment terminals.

A driver can start a charging session in several ways. This page compares five of them. Each way has its own rules for who picks the connector, what pays for the session, and when a credit card is checked:

1. From the driver portal or the mobile app.
2. With an RFID card that holds a prepaid balance.
3. With an RFID card without a prepaid balance, linked to a driver account.
4. With guest QR checkout in a browser, without an account.
5. With a credit card on a payment terminal at the station.

This page compares the five ways. The pages under [In This Section](#in-this-section) walk through each one and link to its setup. A car can also start a session by itself, with [Autocharge](https://www.evtivity.com/docs/csms/autocharge) or [Plug and Charge](https://www.evtivity.com/docs/csms/certificates).

## Comparison

| Way to start | Account needed | Who picks the connector | What pays | When the credit card is checked | Car plugged in first | Shows in driver history |
|---|---|---|---|---|---|---|
| Portal or mobile app | Yes | The driver, in the portal or the app | Free vend, the fleet account, or the selected saved credit card. Nothing on a free tariff. | A hold is placed before the station starts. A decline means charging never begins. | Yes. At Start, the portal and the app check the cable. Without a detected car, they ask the driver to plug in, start nothing and place no hold. | Yes |
| RFID card with a prepaid balance | No. The operator issues the RFID card. It can belong to a driver. | The driver plugs in and taps the RFID card | The prepaid balance only | Never. No credit card is used. | Yes. The driver plugs in, then taps the RFID card. | Only when the RFID card belongs to a driver |
| RFID card without a prepaid balance | Yes. The RFID card is linked to a driver. A fleet RFID card needs none. | The driver plugs in and taps the RFID card | The fleet account, else the driver's default saved credit card | A hold is placed right after the session starts. Without a saved credit card, or on a decline, the session stops at once and nothing is billed. | Yes. The driver plugs in, then taps the RFID card. | Yes |
| Guest QR checkout (browser) | No | The driver, on the QR code page | The credit card entered in the browser | A hold is placed before the station starts | The page checks the cable like the portal. After the start, the page shows the time left to plug in. | No. The driver gets a session page, its link by email and an email receipt. |
| Payment terminal | No | The pairing of the terminal in the CSMS | The credit card presented at the terminal only | The bank places a hold at the terminal before any session exists | No. The driver pays first, then plugs in. | No. The driver gets a receipt link. |

## In This Section

- [Start in the App or Browser](https://www.evtivity.com/docs/basics/start-in-app-or-browser): How a driver starts and pays in the driver portal, the mobile app or the guest checkout.
- [Start with an RFID Card](https://www.evtivity.com/docs/basics/start-with-rfid-card): How an RFID card starts a session, and whether a prepaid balance, a fleet or a credit card pays for it.
- [Start at a Payment Terminal](https://www.evtivity.com/docs/basics/start-at-payment-terminal): How a driver pays with a credit card at the station, without an account or an app.

## Payment Order

When a session starts, the CSMS decides what pays for it, in this order:

1. **Free vend site**: nothing is billed. See [Free Vend Mode](https://www.evtivity.com/docs/csms/free-vend).
2. **Prepaid balance**: the session is paid from the balance. This applies to an RFID card with a prepaid balance only.
3. **Fleet account billing**: the driver's fleet pays. When the driver belongs to several fleets, the oldest membership in a fleet that bills on account wins. A fleet RFID card always uses its own fleet. An operator can opt a member out, and that member pays by credit card. See [Fleets](https://www.evtivity.com/docs/csms/fleets).
4. **Credit card hold**: a hold is placed on the driver's credit card.

A free tariff needs no payment. A start from the portal or the app never uses a prepaid balance, even when the driver owns an RFID card with one. Sessions of roaming partners are billed by the partner.

The session keeps this decision. A later change, for example to the fleet, does not change a running session.

## Common Questions

**Can two drivers start on one connector at once?**
No. One connector runs one session at a time, and the first start wins. This is the same for guests and for drivers with an account. The other start is refused before a credit card is held. A payment terminal shows "Another session is already active on this connector".

**Does selecting a connector in the app hold it for me?**
No. Selecting a connector reserves nothing. Another driver can start there first. To hold a connector, make a [reservation](https://www.evtivity.com/docs/basics/reservations).

**Can a payment terminal take over a session started in the app?**
No. A terminal cannot take over a session started in the app or the portal, and the app cannot take over a session started at a terminal.

**I saved the same credit card in the app. Why is my terminal session not in my history?**
Terminal and guest QR sessions are not linked to driver accounts, even when the same credit card is saved in the app. Use the receipt link instead.

**I have an RFID card with a prepaid balance and one without. Which one pays?**
The RFID card you tap decides. The RFID card with the prepaid balance pays from its balance. The other one pays through your fleet account or your default saved credit card.

## Next Steps

- [Start in the App or Browser](https://www.evtivity.com/docs/basics/start-in-app-or-browser) to follow a start in the portal, the app and the guest checkout
- [Pricing](https://www.evtivity.com/docs/csms/pricing) to set what a session costs
- [Payment Providers](https://www.evtivity.com/docs/integrations/payment-providers) to accept credit cards
