Generated from https://www.evtivity.com/docs/csms/reservation-no-show-fee. Do not edit.

# No-Show Fee

How a driver pays for the time a reservation held a connector, with or without charging.

This page explains how a driver pays for the time a reservation holds a connector.

## No-Show Holding Fee

Per-minute charge for the time the connector was held when the holder reserved but never plugged in.

Per-tariff field: `tariffs.reservation_fee_per_minute` (per minute in the company currency, configured in the tariff editor). It applies to both OCPP 1.6 and 2.1 stations. The rate of the station's tariff for the driver is recorded when the reservation is created. It is multiplied by the held minutes, whatever protocol the station speaks.

The reaper job `reservation-expiry-check` runs every minute. A reservation that expires is charged a no-show fee only when all of these hold:

- It was `active` and the station confirmed the hold (accepted ReserveNow). A hold the station never confirmed is never charged.
- No charging session is linked to it.
- No other driver took the held EVSE.
- The station had no outage during the hold. An outage cancels the reservation instead (see [Station Outage During a Reservation](https://www.evtivity.com/docs/csms/reservation-page#station-outage-during-a-reservation)).
- It has a driver, the recorded rate is not zero, and the driver has a default credit card.

The fee is charged once. The expiry marks the fee as due in the same database write that expires the reservation, and the next run settles a fee that a crash left unsettled. Reconciliation resumes a charge that was started but not sent to the payment provider. A fee that stays unsettled for 24 hours is marked failed and recorded as **Fee charge failed** in the **History** tab. A station that reports the reservation expired gets the same check.

The amount:

```
holdingMinutes  = ceil((expiresAt - startsAt) / 60_000)
amountCents     = round(holdingMinutes * ratePerMinute * 100)
```

The rate is in the company tax basis. On the net basis the tax rate is added, on the gross basis the amount includes the tax. The gross is charged to the driver's saved credit card through its payment provider with idempotency key `no-show-fee-{reservationId}`. When the holder actually charged, the rate already feeds into the session cost via the tariff resolver.

## Session Link

A session starts the reservation (`active → in_use`) when the station echoes the reservation ID, or when the reservation holder starts on the station inside the window without one. The holder is the reservation's driver or token, so a portal start or an RFID start both count. A portal start by the holder links the session directly.

A start by another driver never uses the holder's reservation. The CSMS records **Taken by another driver**, notifies the holder, and waives the no-show fee for that reservation.

The portal shows the no-show fee before the driver reserves and on the detail page of an open reservation, under a **No-Show Fee** card. The amount is the holding fee per minute times the minutes from the reservation start to its expiry, rounded up. For an instant reservation the minutes count from its creation. The terms are the ones fixed when the reservation was made. It is shown as charged, tax included, with a tax label, for example "If you do not start charging before the reservation expires, a no-show fee of €3.57 incl. 19% tax is charged to your default payment method."

## In-Session Holding Fee

When the holder DOES plug in, the same per-tariff `reservation_fee_per_minute` is rolled into the session cost. Computed in the `TransactionEvent.Started` projection as `holdingMinutes * tariff.reservationFeePerMinute`, taxed normally, and captured via the standard pre-auth / capture flow.

This is the in-band path of the no-show fee - the same rate applies whether or not the holder actually charges.

## Next Steps

- [Reservation Fees](https://www.evtivity.com/docs/csms/reservation-fees)
- [Create Pricing Groups and Tariffs](https://www.evtivity.com/docs/csms/pricing-create)
- [Reservation Page, Statuses and Errors](https://www.evtivity.com/docs/csms/reservation-page)
