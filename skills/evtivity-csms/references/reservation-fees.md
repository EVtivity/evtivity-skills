Generated from https://www.evtivity.com/docs/csms/reservation-fees. Do not edit.

# Reservation Fees

Charge drivers for late cancellations, no-shows and holding a connector.

Three independent fee paths apply to reservations. Each can be enabled or disabled by an operator.

## Payment Method Required

A driver default payment method is required to create a reservation. The portal blocks reserve creation when the holder has no credit card on file. The operator route returns `400 PAYMENT_METHOD_REQUIRED` when a driver-attached reservation has no default credit card. This is the safety net for the holding and cancellation fees below.

Operator-comp reservations created without a `driverId` skip this check and incur no fee.

## In This Section

- [No-Show Fee](https://www.evtivity.com/docs/csms/reservation-no-show-fee): How a driver pays for the time a reservation held a connector, with or without charging.

## Cancellation Fee

A flat per-cancel charge applied to the driver's default payment method when the holder cancels close to the start time.

Settings (Settings > Integrations & Features > Reservation):

- `reservation.cancellationFeeCents` - flat fee in cents, in the company tax basis (excluding or including tax). Default `0` (off). The fee is taxed at the tax rate of the station's tariff for the driver.
- `reservation.cancellationWindowMinutes` - window before `startsAt` during which the fee applies. Default `0` (off).

The fee is charged when all of these hold:

- The system fee is greater than zero.
- The system window is greater than zero.
- The reservation has a `driverId`.
- The cancel happens with `minutesUntilStart` less than `cancellationWindowMinutes`.
- The driver has a default credit card.

It is charged as a one-shot payment with idempotency key `cancellation-fee-{reservationId}`. The amount charged includes tax and is stored on the reservation. The fee amount, tax rate, and tax basis are the ones in effect when the reservation was created. The window is the current setting.

### Who Pays

The actor that triggered the cancel decides whether the fee is even considered:

| Actor | Behaviour |
|-------|-----------|
| `driver` | Always evaluates the window check above. Pays the fee when inside the window. |
| `operator` | **Opt-in.** The operator must tick **Charge cancellation fee** in the cancel dialog. Defaults to off so a typical operator-side cancel does not surprise-bill the driver. The window check still applies on top of the opt-in. |
| `system` | **Never charges.** System paths (station rejected or did not answer ReserveNow, station offline at activation time, station outage during the reservation, station-side `ReservationStatusUpdate(Removed)`) always waive the fee. |

### Charge Attempt Failures

The audit row writes `cancellation_fee_cents = 0` first; only after Stripe confirms is it updated to the actual amount. If the Stripe charge throws (declined or expired credit card, network error), the row stays at `0`. The API response then includes `feeChargeFailed: true` so the caller knows to reconcile against Stripe. The cancellation itself still succeeds - the reservation is gone whether or not the fee was collected.

Both the CSMS detail tab and the portal detail page render a "Cancellation policy" card when the policy is active. Both show the fee as it is charged, tax included, with a tax label, for example "€5.95 incl. 19% tax". In the CSMS cancel dialog the **Charge cancellation fee** option shows the same amount. In the portal the cancel-confirm dialog adds a fee warning when the cancel will fall inside the window, for example "A cancellation fee of €5.95 incl. 19% tax will be charged to your default payment method."

## Tax, Payment Records, and Revenue

Both fees are entered in the company tax basis (Settings > Company Info > **Tariff prices are entered**) and taxed once at the tax rate of the station's tariff for the driver. On the net basis the tax is added. On the gross basis the amount includes it. The fee terms are the holding fee per minute, cancellation fee, tax rate, and tax basis. They are fixed when the reservation is created, so a later tariff or settings change does not change them. Each charge:

- Creates a payment record (`reservation_cancellation` or `reservation_no_show`) with the tax rate, before the charge. A retry or a concurrent call for the same reservation and fee type charges nothing.
- Goes through the site's Stripe connected account with the platform fee of its net amount.
- Counts in revenue (split into net and tax at its own rate) and appears as a line on the driver's aggregated invoice.

## Free Vend Sites

A reservation at a site with [free vend](https://www.evtivity.com/docs/csms/free-vend) turned on costs nothing. The fee terms recorded when the reservation is made have no holding fee and no cancellation fee. So the reservation is never charged a no-show fee or a cancellation fee, and no credit card hold or charge is made. The portal and the mobile app show no fee for these stations.

The terms recorded at creation decide. A site that turns free vend on after a reservation was made keeps the fees of that reservation. A site that turns it off keeps a reservation made during free vend free.

## Next Steps

- [No-Show Fee](https://www.evtivity.com/docs/csms/reservation-no-show-fee)
- [Reservation Settings](https://www.evtivity.com/docs/csms/reservation-settings)
- [Create Pricing Groups and Tariffs](https://www.evtivity.com/docs/csms/pricing-create)
