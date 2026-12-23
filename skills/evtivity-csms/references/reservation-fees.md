Generated from https://www.evtivity.com/docs/csms/reservation-fees. Do not edit.

# Reservation Fees

Charge drivers for late cancellations, no-shows and holding a connector.

Three independent fee paths apply to reservations. Each can be enabled or disabled by an operator.

## Payment Method Required

A driver default payment method is required to create a reservation. The portal blocks reserve creation when the holder has no card on file. The operator route returns `400 PAYMENT_METHOD_REQUIRED` when a driver-attached reservation has no default card. This is the safety net for the holding and cancellation fees below.

Operator-comp reservations created without a `driverId` skip this check and incur no fee.

## Cancellation Fee

A flat per-cancel charge applied to the driver's default payment method when the holder cancels close to the start time.

Settings (Settings > Integrations & Features > Reservation):

- `reservation.cancellationFeeCents` - flat fee in cents, in the company tax basis (excluding or including tax). Default `0` (off). The fee is taxed at the tax rate of the station's tariff for the driver.
- `reservation.cancellationWindowMinutes` - window before `startsAt` during which the fee applies. Default `0` (off).

The fee fires when all of the following hold: the system fee is greater than zero, the system window is greater than zero, the reservation has a `driverId`, the cancel happens with `minutesUntilStart` less than `cancellationWindowMinutes`, and the driver has a default card. Charged as a one-shot payment with idempotency key `cancellation-fee-{reservationId}`. The amount charged includes tax and is stored on the reservation. The fee amount, tax rate, and tax basis are the ones in effect when the reservation was created. The window is the current setting.

### Who pays

The actor that triggered the cancel decides whether the fee is even considered:

| Actor | Behaviour |
|-------|-----------|
| `driver` | Always evaluates the window check above. Pays the fee when inside the window. |
| `operator` | **Opt-in.** The operator must tick **Charge cancellation fee** in the cancel dialog. Defaults to off so a typical operator-side cancel does not surprise-bill the driver. The window check still applies on top of the opt-in. |
| `system` | **Never charges.** System paths (station rejected or did not answer ReserveNow, station offline at activation time, station outage during the reservation, station-side `ReservationStatusUpdate(Removed)`) always waive the fee. |

### Charge attempt failures

The audit row writes `cancellation_fee_cents = 0` first; only after Stripe confirms is it updated to the actual amount. If the Stripe charge throws (declined card, expired card, network error), the row stays at `0` and the API response includes `feeChargeFailed: true` so the caller knows to reconcile against Stripe. The cancellation itself still succeeds - the reservation is gone whether or not the fee was collected.

Both the CSMS detail tab and the portal detail page render a "Cancellation policy" card when the policy is active. Both show the fee as it is charged, tax included, with a tax label, for example "€5.95 incl. 19% tax". In the CSMS cancel dialog the **Charge cancellation fee** option shows the same amount. In the portal the cancel-confirm dialog adds a fee warning when the cancel will fall inside the window, for example "A cancellation fee of €5.95 incl. 19% tax will be charged to your default payment method."

## Tax, payment records, and revenue

Both fees are entered in the company tax basis (Settings > Company Info > **Tariff prices are entered**) and taxed once at the tax rate of the station's tariff for the driver. On the net basis the tax is added. On the gross basis the amount includes it. The fee terms (holding fee per minute, cancellation fee, tax rate, and tax basis) are fixed when the reservation is created, so a later tariff or settings change does not change them. Each charge:

- Creates a payment record (`reservation_cancellation` or `reservation_no_show`) with the tax rate, before the charge. A retry or a concurrent call for the same reservation and fee type charges nothing.
- Goes through the site's Stripe connected account with the platform fee of its net amount.
- Counts in revenue (split into net and tax at its own rate) and appears as a line on the driver's aggregated invoice.

## No-Show Holding Fee

Per-minute charge for the time the connector was held when the holder reserved but never plugged in.

Per-tariff field: `tariffs.reservation_fee_per_minute` (per minute in the company currency, configured in the tariff editor). Applies to both OCPP 1.6 and 2.1 stations - the rate of the station's tariff for the driver is recorded when the reservation is created and multiplied by the held minutes regardless of which protocol the station speaks.

The reaper job `reservation-expiry-check` runs every minute. A reservation that expires is charged a no-show fee only when all of these hold:

- It was `active` and the station confirmed the hold (accepted ReserveNow). A hold the station never confirmed is never charged.
- No charging session is linked to it.
- No other driver took the held EVSE.
- The station had no outage during the hold. An outage cancels the reservation instead (see [Station Outage During a Reservation](https://www.evtivity.com/docs/csms/reservations#station-outage-during-a-reservation)).
- It has a driver, the recorded rate is not zero, and the driver has a default card.

The fee is charged once. The expiry marks the fee as due in the same database write that expires the reservation, and the next run settles a fee that a crash left unsettled. Reconciliation resumes a charge that was started but not sent to the payment provider. A fee that stays unsettled for 24 hours is marked failed and recorded as **Fee charge failed** in the **History** tab. A station that reports the reservation expired gets the same check.

The amount:

```
holdingMinutes  = ceil((expiresAt - startsAt) / 60_000)
amountCents     = round(holdingMinutes * ratePerMinute * 100)
```

The rate is in the company tax basis. On the net basis the tax rate is added, on the gross basis the amount includes the tax. The gross is charged to the driver's saved card through its payment provider with idempotency key `no-show-fee-{reservationId}`. When the holder actually charged, the rate already feeds into the session cost via the tariff resolver.

## Session Link

A session starts the reservation (`active &rarr; in_use`) when the station echoes the reservation ID, or when the reservation holder starts on the station inside the window without one. The holder is the reservation's driver or token, so a portal start or an RFID start both count. A portal start by the holder links the session directly.

A start by another driver never uses the holder's reservation. The CSMS records **Taken by another driver**, notifies the holder, and waives the no-show fee for that reservation.

The portal shows the no-show fee before the driver reserves and on the detail page of an open reservation, under a **No-Show Fee** card. The amount is the holding fee per minute times the minutes from the reservation start (or its creation for an instant reservation) to its expiry, rounded up, on the terms fixed when the reservation was made. It is shown as charged, tax included, with a tax label, for example "If you do not start charging before the reservation expires, a no-show fee of €3.57 incl. 19% tax is charged to your default payment method."

## Free Vend Sites

A reservation at a site with [free vend](https://www.evtivity.com/docs/csms/free-vend) turned on costs nothing. The fee terms recorded when the reservation is made have no holding fee and no cancellation fee, so the reservation is never charged a no-show fee or a cancellation fee, and no card hold or charge is made. The portal and the mobile app show no fee for these stations.

The terms recorded at creation decide. A site that turns free vend on after a reservation was made keeps the fees of that reservation, and a site that turns it off keeps a reservation made during free vend free.

## In-Session Holding Fee

When the holder DOES plug in, the same per-tariff `reservation_fee_per_minute` is rolled into the session cost. Computed in the `TransactionEvent.Started` projection as `holdingMinutes * tariff.reservationFeePerMinute`, taxed normally, and captured via the standard pre-auth / capture flow.

This is the in-band path of the no-show fee - the same rate applies whether or not the holder actually charges.
