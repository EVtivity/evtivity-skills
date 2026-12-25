Generated from https://www.evtivity.com/docs/portal/guest-session. Do not edit.

# Guest Session Page

What the tracking page of a guest session shows, when the session expires, and what the receipt contains.

This page lists what a guest sees while charging and after the session.

## Session Tracking

After starting, you are redirected to a session tracking page at `/guest-session/:sessionToken`.

You do not need an account to open this page. Anyone with its web address can see and stop the session, so do not share it.

### Find a Running Session Again

You can close the page and come back:

- **Email**: when the charger accepts the start, the email "Follow or stop your charging session" arrives. Tap **Open My Session**.
- **QR code**: scan the QR code of the charger again on the same device and in the same browser. The portal opens your running session in place of the prices.

## What the Page Shows

- **Session status** - current state of the charging session
- **Live stats** - duration, energy delivered, and estimated cost (updates every 5 seconds). The cost includes tax and reads **Estimated cost (incl. tax)**, then **Total cost (incl. tax)** when the session ends, when the tariff has tax.
- **Charts** - power and energy over time (update every 10 seconds)
- **The money** - one sentence says how much is held on your credit card and, after the end, how much was charged and released
- **Idle fee note** - when the car stops charging at a price with an idle fee, the time at which the fee starts, or since when it counts
- **Stop Charging** - tap to end the session early

![Running guest session with duration, cost, energy and the amount held](https://www.evtivity.com/screenshots/portal/guest-session.png)

Before charging begins, the page says "Plug the cable into your car now." with the time left. When the time runs out, the start ends and the hold is released.

When the page loses its connection, it says "No connection. These are the last values we received." and keeps **Stop Charging**. When the charger is offline, the session goes on. The page then says how to end it: unplug at the car or use the charger.

### What Happens With Your Money

Example with a hold of $50.00 and a session that costs $12.40:

| Moment | The page says |
|---|---|
| While charging | "$50.00 is held on your credit card. You pay the cost of this session, the rest is released." |
| Right after the end | "The session has ended. We are taking the cost from the $50.00 held on your credit card and releasing the rest." |
| When the payment is done | "$50.00 was held, $12.40 charged, the rest is released." |
| Nothing was charged | "Nothing was charged. The $50.00 held on your credit card is released. Your bank may show it for a few more days." |

### Session Statuses

| Status              | Meaning                                                |
|---------------------|--------------------------------------------------------|
| Waiting for payment | Payment not confirmed yet |
| Starting charger... | Command sent to station, waiting for transaction to begin |
| Charging            | Active energy delivery                                 |
| Idle                | EV is connected but not drawing power                  |
| Paused by the Charger | The charger gives no power for a while. Charging goes on as soon as it gives power again. |
| Completed           | Session ended normally                                 |
| Failed              | Session could not start or encountered an error        |
| Expired             | The start ran out before charging began            |

After the end, the page gives the reason in a sentence. Examples are "Your car ended charging." and "The cable was unplugged."

A session that ends with a fault shows as Failed with "This session ended with a fault and was not billed." Its card hold is cancelled.

## When a Start Runs Out

A start ends when you do not plug in before the time left on the page is over. A payment step that is not finished within 15 minutes ends the start too. Any hold on your credit card is cancelled.

## Correct the Email Address

The page shows where the receipt goes, with the name part shortened. To correct a mistyped address:

1. Tap **Correct the email address**.
2. Enter the right address and confirm.

The link sent before stops working, and a new link goes to the new address. You can do this on the device that started the session, while the session waits or charges, up to 3 times.

## Receipt

After a paid session, the page lists each part of the cost: energy, charging time, start fee and idle fee, tax included. A receipt is sent to your email address. The receipt includes:

- Transaction ID
- Energy delivered (Wh)
- Session duration
- Total cost, labeled "incl. tax" when the tariff has tax
- Start and end timestamps

## Next Steps

- [Pay as a Guest](https://www.evtivity.com/docs/portal/guest-checkout): pay by credit card without an account.
- [Registration and Authentication](https://www.evtivity.com/docs/portal/registration): create your driver account.
