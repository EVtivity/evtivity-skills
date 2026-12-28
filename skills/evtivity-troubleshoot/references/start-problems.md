Generated from https://www.evtivity.com/docs/portal/start-problems. Do not edit.

# When Charging Does Not Start

What each message at the start means, for drivers with an account and for guests, and what happens to the hold on your credit card.

Find the message you see, and what to do about it. The page is for drivers with an account and for guests.

## The Station Does Not Detect Your Car

The **EV Not Detected** dialog shows when no cable is plugged in. Nothing is sent to the station and no amount is held. Plug in your car and tap **Start Charging** again.

The dialog shows a short animation of a charging handle plugging into a car, with the inlet of the connector type of the port. With reduced motion turned on in your system settings, the handle does not move.

## Someone Else Is Starting

The first recorded start has the connector, for guests and for drivers with an account. In both cases below, no amount is held on your credit card.

| Message | What it means | What to do |
|---|---|---|
| "This connector is already in use. Please choose another one or try again later." (`EVSE_IN_USE`) | A session runs there, or the start of another guest or driver is open. | Choose another connector. A start that never becomes a session closes when the time to plug in has passed. |
| "Someone is already starting a session here. Please try again in a few minutes." (`QR_SCAN_REQUIRED`) | Another driver scanned a dynamic QR code, and the station holds the connector for that driver. | Wait. The hold ends when that session starts, or after at most 5 minutes. |

A session of your own at the connector is not refused: the page leads you to it.

## The Connection Drops at the Start

When the answer to your start is lost, the page asks the server what became of it. A second start never creates a second session and never holds a second amount.

### With an Account

| What the Portal finds | What you see |
|---|---|
| Charging started | Your session opens. |
| No session of yours runs at the charger | "We could not confirm the start, and no charging session of yours is running at this charger. Tap Start Charging to try again." |
| There is still no connection | **Ask again** and **Open Activity**. **Start Charging** stays disabled. Look at the charger before you start again. |

### As a Guest

Keep the page open. It shows "The connection was interrupted. We are finding out whether charging started." It then opens your session, or gives the reason the start failed.

When the page cannot find out, look at the charger and at your email. The email with the link to your session arrives only when the charger accepted the start.

## Without a Connection

When your device has no connection, the Portal says "You are offline. Nothing was saved. Check your connection and try again." It sends nothing later by itself. Try again when you are online.

## The Bank Refuses the Credit Card

Charging does not start. The page shows the reason, for example "Insufficient funds. Try a different credit card." Use another credit card, or ask your bank.

For a guest, the page also says what happened to the money:

- "This attempt took no money from your credit card."
- "A hold may show on your credit card for a few days. It is not a charge, and your bank removes it."

**Example**: the start would hold $50.00 and your credit card allows $30.00. The bank refuses the hold, the station is never asked to start, and you pay nothing.

## The Station Cannot Charge

- "This station is unavailable right now. Try another station.": the operator disabled the station, a firmware install is running, or the station reports a fault.
- "This station is offline. Charging cannot start until it reconnects.": the station has no connection to the operator.
- **Site Under Maintenance**: the page names the time at which charging is expected to resume, when the operator entered one.

## A Limit of Your Fleet Is Reached

When your fleet pays and too little of its limit is left for this connector, the Portal refuses the start at once. It gives the reason, for example "The credit limit of the fleet your sessions are billed to is reached. Contact your fleet manager." Another connector with a lower price can still work.

## The Station Refuses the Start

The page shows that the station rejected the start. When the station still has a transaction that EVtivity does not know, EVtivity clears it by itself:

1. It stops the unknown transaction on the station.
2. It sends the start again.
3. If the station accepts it, charging begins normally.

## Next Steps

- [Start a Charging Session](https://www.evtivity.com/docs/portal/charging): start with your account.
- [Pay as a Guest](https://www.evtivity.com/docs/portal/guest-checkout): start without an account.
- [Support Cases](https://www.evtivity.com/docs/portal/support-cases): report a problem to the operator.
