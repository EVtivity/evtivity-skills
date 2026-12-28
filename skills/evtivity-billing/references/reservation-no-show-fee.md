Generated from https://www.evtivity.com/docs/csms/reservation-no-show-fee. Do not edit.

# No-Show Fee

How a driver pays for the time a reservation held a connector, with or without charging.

This page explains how a driver pays for the time a reservation holds a connector.

## No-Show Holding Fee

Per-minute charge for the time the connector was held when the holder reserved but never plugged in.

Per-tariff field: `tariffs.reservation_fee_per_minute` (per minute in the company currency, configured in the tariff editor). It applies to both OCPP 1.6 and 2.1 stations. The rate of the station's tariff for the driver is recorded when the reservation is created. It is multiplied by the held minutes, whatever protocol the station speaks.

The reaper job `reservation-expiry-check` runs every minute. A reservation that expires is charged a no-show fee only when all of these hold:

- It was `active` and the station confirmed the hold (accepted ReserveNow). A hold the station never confirmed is never charged.
- No start with the reservation became a charging session. A start the charger refused, a start without a car plugged in and a start with a declined credit card do not count as coming.
- No start failed with a car plugged in or through a fault on your side. No fee is charged when a car was plugged in at the EVSE at the start or later during the reservation. No fee is charged either when the charger did not answer or was out of service, or when the payment could not be recorded.
- No other driver took the held EVSE.
- The station had no outage during the hold. An outage cancels the reservation instead (see [Station Outage During a Reservation](https://www.evtivity.com/docs/csms/reservation-page#station-outage-during-a-reservation)).
- It has a driver, the recorded rate is not zero, and the driver has a default credit card.

Example: a driver starts from home in the portal. The charger refuses the start, and no car is plugged in until the reservation expires. The fee is due.

While an accepted start still waits for the car, the reservation does not expire. It expires once that start is closed.

The fee is charged once. The expiry marks the fee as due in the same database write that expires the reservation, and the next run settles a fee that a crash left unsettled. A charge the payment provider has not answered stays due until the answer is known, so the driver never pays twice. A fee whose charge was never sent within 24 hours is marked failed and recorded as **Fee charge failed** in the **History** tab. The driver gets one notice that the reservation expired, once the fee is settled. It names the fee that was charged. A station that reports the reservation expired gets the same check.

The amount:

```
holdingMinutes  = max(1, round((expiresAt - startsAt) / 60_000))
amountCents     = round(holdingMinutes * ratePerMinute * 100)
```

The minutes count to the nearest whole minute, at least one. The portal, the app and the charge use the same count, so the fee shown is the fee charged. Example: a hold of 60 minutes and 15 seconds counts as 60 minutes.

The rate is in the company tax basis. On the net basis the tax rate is added, on the gross basis the amount includes the tax. The gross is charged to the driver's saved credit card through its payment provider with idempotency key `no-show-fee-{reservationId}`. When the holder actually charged, the rate already feeds into the session cost via the tariff resolver.

## Session Link

A session starts the reservation (`active → in_use`) when the station echoes the reservation ID, or when the reservation holder starts at the reserved connector. The holder can start inside the window or within the [Buffer Time](https://www.evtivity.com/docs/csms/reservation-settings) before it. An early start uses the reservation up: no fee is charged for it, and it is over when the session ends. The holder is the reservation's driver or token, so a portal start or an RFID start both count. A portal start by the holder links the session directly.

A start by another driver never uses the holder's reservation. The CSMS records **Taken by another driver**, notifies the holder, and waives the no-show fee for that reservation.

The portal shows every charge under **What This Reservation Costs** before the driver reserves:

- The reservation fee per minute. It is also due when the driver comes, as part of the session cost.
- The most the driver pays when nobody comes: the fee per minute times the minutes from the start to the expiry, to the nearest whole minute. For an instant reservation the minutes count from its creation.
- The cancellation fee with its time window.

Example: a fee of 0.10 per minute without tax, 19% tax and a window of 30 minutes. The most is 30 x 0.10 = 3.00, plus 0.57 tax = 3.57. The amounts are shown with a tax label, for example "€3.57 incl. 19% tax". The detail page of an open reservation shows the amount under **Reservation Fee**. The terms are the ones fixed when the reservation was made.

## In-Session Holding Fee

When the holder does plug in, the fee per minute is part of the session cost. It counts the minutes from the start of the reservation to the start of the session, to the nearest whole minute and at least one. It is captured with the session.

The rate, tax rate and tax basis are the ones stored when the reservation was made, even when the tariff changed since. When that tax rate differs from the tax rate of the session, the fee has its own tax line. A reservation without stored terms uses the rate of the session's tariff.

Example: the driver books at 0.10 per minute from 14:00. You raise the tariff to 0.20 at 14:05. The driver starts at 14:10 and pays 10 x 0.10 = 1.00 without tax for the reservation.

The same rate applies whether or not the holder charges. The session page and the receipt name it as **Reservation fee**.

A session keeps its first reservation. When a driver goes on charging into the next reservation, they pay the reservation fee of the first one only. The next reservation is used at once and costs nothing.

## Next Steps

- [Reservation Fees](https://www.evtivity.com/docs/csms/reservation-fees)
- [Create Pricing Groups and Tariffs](https://www.evtivity.com/docs/csms/pricing-create)
- [Reservation Page, Statuses and Errors](https://www.evtivity.com/docs/csms/reservation-page)
