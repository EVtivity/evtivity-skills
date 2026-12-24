Generated from https://www.evtivity.com/docs/basics/start-at-payment-terminal. Do not edit.

# Start at a Payment Terminal

How a driver pays with a credit card at the station, without an account or an app.

A payment terminal is a credit card reader at the station. The driver pays without an account or an app. See [Payment Terminals](https://www.evtivity.com/docs/integrations/payment-terminals).

The pairing of the terminal in the CSMS decides the connector:

- A terminal paired to a connector starts on that connector.
- A station-wide terminal starts on the connector the driver picks on the terminal, when that connector belongs to the paired station.
- A station with a single connector starts on that connector.
- Otherwise the session starts on the connector of the paired station that the driver plugs in.

A terminal that is not paired cannot start a session.

1. The driver presents a credit card at the terminal. The terminal, or the station display for a terminal without a screen, shows the hold amount.
2. The bank places the hold. No session exists yet. On a decline, nothing is charged and charging does not start.
3. The CSMS starts charging on the paired station. The station display or the terminal screen says the payment is approved and asks the driver to plug in.
4. The driver plugs in and charging begins.
5. The cost of the session is capped at the hold. An OCPP 2.1 station gets the hold as its maximum cost. On every OCPP version, the CSMS stops the session at the hold.
6. When the session ends, the CSMS captures the actual cost and releases the rest of the hold. A session that cost nothing voids the hold.
7. The driver gets a receipt link as a QR code on the station display or the terminal screen, and by email when they gave an email address.

## Next Steps

- [Payment Terminals](https://www.evtivity.com/docs/integrations/payment-terminals) to pair a terminal with a station
- [How Drivers Start and Pay](https://www.evtivity.com/docs/basics/how-drivers-start-and-pay) to compare it with the other ways to start
