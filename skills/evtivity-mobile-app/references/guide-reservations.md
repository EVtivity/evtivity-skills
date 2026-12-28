Generated from https://www.evtivity.com/docs/mobile-app/guide/reservations. Do not edit.

# Reservations

Reserve a station now or for later, view your reservations, and cancel one.

A reservation holds a connector so it is free when you arrive. The Reserve tab lists your upcoming and past reservations and lets you book a new one. Reservations are available only if your operator has turned them on.

![Reserve tab with two upcoming reservations](https://www.evtivity.com/screenshots/mobile/reservations.png)

## Before You Start

- You are signed in to the app. See [Getting Started](https://www.evtivity.com/docs/mobile-app/guide/getting-started).
- Your operator has turned on reservations.
- You have a default payment method, because a reservation or cancellation fee can apply. See [Payments](https://www.evtivity.com/docs/mobile-app/guide/payments).

## Make a Reservation

![New reservation form](https://www.evtivity.com/screenshots/mobile/reservation-new.png)

1. Tap the **Reserve** tab, then **New Reservation**.
2. Search for a station by name or address and select it.
3. Choose the port you want to reserve.
4. Choose **Now** to start right away, or **Schedule** to pick a date and time within the next seven days. The times are local time at the site.
5. Choose a duration: 30, 60, or 120 minutes.
6. Read **What This Reservation Costs**.
7. Tap **Confirm**.

The reservation appears under **Upcoming**.

A reservation that starts now is sent to the station, and the app waits for the station to confirm the hold. If the station refuses or does not answer, the app shows an error and the reservation is cancelled with no fee. A scheduled reservation is sent to the station at its start time.

### Reserve a Port That Is Busy

A port that is in use or reserved can still be reserved for later. Its tile says "Busy right now, but you can reserve it for the time you chose." or "Busy right now. Choose a later start to reserve it." By default, a port in use can be reserved from 3 hours ahead. The operator can change this time. A port that is reserved but has no car plugged in can be reserved from the end of that reservation.

### What It Costs

The form shows the fees before you confirm. When the operator charges none, it says "Reserving and cancelling is free."

- **Reservation fee**: a price per minute from the start of the reservation until you start charging. It is added to the cost of the session. If you do not come, you pay it up to the end of the reservation.
- **Cancellation fee**: due only when you cancel closer to the start than the time the form names.

The minutes count to the nearest whole minute. The fee you see is the fee you pay.

**Example**: the fee is $0.10 per minute and you reserve 60 minutes. You start charging after 12 minutes: $1.20 is added to the session. You do not come: you pay $6.00.

### When the Fees Change

When the fees change before you tap **Confirm**, no reservation is made. The app shows the new fees and says "The fees changed while you were choosing. Check them and confirm again."

### When the Connection Drops

When the answer to **Confirm** is lost, the app looks up what happened before it says anything. A second try never makes a second reservation. When the app cannot find out, it asks you to look at your reservations once you are online again.

## View Your Reservations

The Reserve tab has two tabs of its own:

- **Upcoming** - reservations that are scheduled, active or in use now.
- **Past** - reservations that expired, were cancelled, or became a session.

Tap any reservation to see its full detail: the station, the start and expiry times, the connector, its status, the fees, what cancelling costs at the moment, and what was charged under **Reservation Charges**. Pull down to refresh the list.

## Start Charging from a Reservation

When your reservation is active, go to the station and start as usual, from the app or with the RFID card you last used. The connector is already held for you. If the reservation converts into a charging session, its detail links to that session.

Another driver cannot use your reservation. If someone else starts on the connector, you get a notification and pay no reservation fee.

If the station goes offline or reports a fault during your reservation, the reservation is cancelled, no fee is charged, and you get a notification.

When a reservation was cancelled for you, its detail gives the reason. For example, a car was already plugged in at your port when the reservation started, or the station did not confirm it. In both cases nothing is charged.

## Cancel a Reservation

1. Find the reservation in the **Upcoming** list, or open it.
2. Tap **Cancel the Reservation**. The app asks the operator what the cancellation costs at this moment. The question names the fee and the credit card that pays it, or says "Cancelling is free."
3. Confirm with **Cancel the Reservation**, or tap **Keep the Reservation**.

You pay only the amount you agreed to. When the amount changes before you confirm, nothing is cancelled or charged. The app says "The amount has changed since." and asks again with the new amount.

The message afterwards says what was charged, for example "Reservation cancelled. $5.00 was charged."

> **Warning:**
>
> Some operators charge a fee if you cancel close to the start time or let a reservation expire unused. You pay the fee of an unused reservation only when the station confirmed the hold and stayed available. It is charged once.

## Next Steps

- [Start and Stop a Charge](https://www.evtivity.com/docs/mobile-app/guide/start-and-stop-a-charge): start, watch and stop a session.
- [Find a Charger](https://www.evtivity.com/docs/mobile-app/guide/find-a-charger): search, look nearby or scan a QR code.
- [Payments](https://www.evtivity.com/docs/mobile-app/guide/payments): save a credit card and see your invoices.
