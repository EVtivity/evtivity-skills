Generated from https://www.evtivity.com/docs/mobile-app/guide/start-and-stop-a-charge. Do not edit.

# Start and Stop a Charge

Pick a connector, start a session, watch it live, and stop when you are done.

Once you have opened a station, you choose a connector and start charging. While the session runs, the app shows live power, energy, and cost. You stop from the same screen when you are finished.

![Station detail with connectors](https://www.evtivity.com/screenshots/mobile/station-detail.png)

## Before You Start

- You are signed in to the app. See [Getting Started](https://www.evtivity.com/docs/mobile-app/guide/getting-started).
- You have a saved payment method, unless your operator runs a free network or your fleet bills on account. See [Payments](https://www.evtivity.com/docs/mobile-app/guide/payments).

## Start a Session

1. Open the station from search, nearby, or a QR scan. Scan the station's QR code with the app's scanner or with the phone camera. Some stations show a QR code that changes every few seconds. The app checks it first and opens the scanned connector, with **QR code checked** and any limits you set on the station. A printed QR code works at every station.
2. Plug the cable into your vehicle.
3. Select the connector you plugged in. After you plug in, its tile can show Plugged In or Preparing instead of Available. Connectors you cannot use are greyed out.
4. Read the prices and the amount held on your credit card.
5. Check that a credit card is shown. Tap **Change** to pick a different one if needed.
6. Tap **Start Charging**.

The app checks that the cable is detected. If it is not, a message asks you to plug in and try again. When the station accepts the start, the app opens the live session screen.

> **Note:**
>
> You need a saved payment method before you can start, unless your operator runs a free network. Add one under [Payments](https://www.evtivity.com/docs/mobile-app/guide/payments).

When you cannot start at a connector, the app gives the reason in place of the button. While another driver charges or starts there, it says "This connector is already in use. Please choose another one or try again later." No amount is held on your credit card.

### When the Connection Drops at the Start

When the answer to your start is lost, the app says "The connection was interrupted. The app is finding out whether charging started." Then one of these happens:

| What the app finds | What you see |
|---|---|
| Charging started | Your running session opens |
| No session of yours runs at the charger | "We could not confirm the start, and no charging session of yours is running at this charger. Tap Start Charging to try again." |
| There is still no connection | **Ask Again** and **Open Activity**. Look at the charger before you start again. |

A second start never creates a second session.

### Fleet Billing

If your fleet bills your sessions on account, the station shows **Billed to** and your fleet in place of the credit card. You start without a credit card and your fleet pays the session.

## When You Already Have a Session

You can run only one charging session at a time. If a session is already in progress, opening another station replaces the connector list and Start Charging button with a notice.

![Station detail while a session is in progress](https://www.evtivity.com/screenshots/mobile/station-detail-busy.png)

Tap **View Active Session** to jump to the running session, where you can monitor or stop it. Once that session ends, the station detail shows the connectors and the Start Charging button again.

## Watch a Session Live

![Live charging session](https://www.evtivity.com/screenshots/mobile/session-detail.png)

The session screen updates while you charge. It shows:

- Current power in kilowatts and energy delivered in kilowatt-hours.
- Time elapsed and the running cost.
- **Current price**: the prices the session is charged with at this moment. They can change during a session, for example at 5:00 PM.
- When the car stops charging: **Not charging since**, and at a price with an idle fee, the time at which the fee starts. Unplug before then to avoid it.
- When the charger pauses: **Paused by the Charger** and "The charger has paused charging. It goes on as soon as the charger gives power again." You do not need to do anything.
- The estimated range added, in your distance unit, and the CO₂ you have avoided. The battery level shows when the station reports it.
- Charts of power and energy over time.

The connector status animates while the session is active. You can assign a vehicle to the session to improve the range estimate, or open a support case if something looks wrong.

> **Note:**
>
> The live charts and the **Stop Charging** button appear only while a session is charging. After a session ends, the same screen shows the final totals and the payment.

Without a connection, the app keeps the last values and the **Stop Charging** button on the screen. A line at the top says "Offline. Last connected at" and the time. The app connects again by itself.

## Stop a Session

1. Open the active session from the home screen or the Activity tab.
2. Tap **Stop Charging**.
3. Confirm with **Stop Charging** in the dialog.

The station ends the session and the screen switches to the final summary: total energy, duration, cost, and CO₂ avoided.

## After Charging

A completed session stays in your history. Open it any time from [Activity](https://www.evtivity.com/docs/mobile-app/guide/activity-and-statements) to see the site and address, the vehicle used, the payment status, and **Refunded** with the amount when money was paid back. The cost lists its parts: energy, charging time, start fee, idle fee and reservation fee. **Stop reason** says why the session ended, for example "The cable was unplugged." or "The battery reached its charge limit." A session a fault ended shows **Ended by a Fault**. When a limit of your fleet ended the session, the reason says so and names your fleet manager as the contact.

Costs include tax. With **Show prices** set to excluding tax, the breakdown shows the net amount, the tax, and the total. Set to including tax, it shows the total and the tax it contains. If you left the car plugged in after charging finished, an idle warning reminds you to unplug so others can use the connector.

For a session billed to your fleet, the detail shows **Fleet billing** with the fleet and the state: Not invoiced yet, Invoiced to the fleet, or Paid by the fleet. The fleet invoice goes to the fleet, not to you.

## Next Steps

- [Activity and Statements](https://www.evtivity.com/docs/mobile-app/guide/activity-and-statements): see past sessions and monthly statements.
- [Payments](https://www.evtivity.com/docs/mobile-app/guide/payments): save a credit card and see your invoices.
- [Support](https://www.evtivity.com/docs/mobile-app/guide/support): chat with the operator.
