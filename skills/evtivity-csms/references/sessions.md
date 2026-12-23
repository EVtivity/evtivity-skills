Generated from https://www.evtivity.com/docs/csms/sessions. Do not edit.

# Sessions

Monitor charging sessions, review transaction details, and track energy delivery and costs.

## Overview

Sessions represent individual charging transactions between a driver and a station. The CSMS tracks the full lifecycle from start to completion, including real-time meter values, cost calculations, idle detection, and payment processing.

![Sessions list](https://www.evtivity.com/screenshots/csms/sessions-list.png)

## Session List

The sessions list shows all charging sessions with filters for site, station, status, and electricity cost, and a search by session ID, transaction ID, station ID, site name, driver name (first, last or full name) or email, or vehicle ID. Each row displays the charging point on one line (site, station, unit, EVSE, and connector type, such as `Parkhaus Lindenhof / EM4-MASTER-01 / Box 3 / EVSE 5 / CCS2`), driver, status, energy delivered, duration, and cost.

Free vend sessions show a "Free Vend" label in the driver column instead of a driver name.

The search runs as you type, after a short pause, and matches any part of the text, `%` and `_` included. Screen readers announce the number of results. The list keeps its filters and search in the page address, so a copied link, a reload, or the back button opens the same view.

A session belongs to the site where it happened, even after its station moves to another site. Site-restricted users of the new site do not see the sessions from before the move.

Select **Manual Billing** in the status filter to list the sessions that wait for billing outside the platform. See [Billing a Session the CSMS Could Not End](#billing-a-session-the-csms-could-not-end).

Select **Missing** in the electricity cost filter to list the billed sessions that delivered energy but have no electricity cost, so profit leaves them out. A notice above the table reads **These sessions have no electricity cost and are left out of profit.** With a site selected, **Recalculate electricity cost** fills their cost from the site's current rates. See [Recalculate Electricity Cost](https://www.evtivity.com/docs/csms/sites#recalculate-electricity-cost).

## Session Statuses

| Status | Badge | Description |
|--------|-------|-------------|
| active | Success (green) | Charging in progress |
| active (idle) | Warning (yellow) | Transaction active but no energy flowing |
| completed | Secondary (gray) | Session finished normally |
| failed | Destructive (red) | Session ended with an error |
| faulted | Destructive (red) | Session ended by a failure the system detected during charging |
| invalid | - | Session record marked as not valid |

## Session Lifecycle

Sessions follow the OCPP `TransactionEvent` flow:

1. **Started** - The station sends a `TransactionEvent` with `eventType: Started`. The CSMS creates the session record.
2. **Updated** - Periodic `TransactionEvent` messages with `eventType: Updated` deliver meter values (energy, power, SoC). The CSMS updates the session in real time.
3. **Ended** - A final `TransactionEvent` with `eventType: Ended` closes the session. The CSMS calculates the final cost and marks the session complete.

## Session Detail

Click any session to view its full detail page. While the session is active and its station is online, users with `stations:write` and `sessions:write` see a **Stop Session** button. It asks the station to stop the transaction after the **Stop This Session?** confirmation, and the driver is billed for the energy delivered so far. A stop sent to an offline station waits until the station reconnects, and the CSMS says the station is offline. While the station is offline, users with the `sessions:write` permission see an **End Session** button instead. After the **End This Session Without the Station?** confirmation, the CSMS closes the session without the station and bills it at its last metered energy. A stop or end message the station sends after it reconnects does not reopen or bill the session again. The detail page has three tabs, and a guest session also has a **Guest Session** tab. Users with the `audit:read` permission also see a **History** tab that lists the audited changes to the session, such as a billing by an operator. Users with the `aiInsights:read` permission see an **AI Insights** tab while AI Insights are on.

![Session detail](https://www.evtivity.com/screenshots/csms/session-detail.png)

![Active session on an offline station with End Session](https://www.evtivity.com/screenshots/csms/session-end-offline.png)

![End session confirmation](https://www.evtivity.com/screenshots/csms/session-end-offline-confirm.png)

### Details

The overview of the session including its charging point on one line in the **Station** row (site, station, unit, EVSE and connector type, linked to the station), driver, start/end times, energy delivered, duration, when idling started, cost, and CO₂ avoided (when the site has a carbon region configured).

Faulted and failed sessions show their final cost.

Contains a transaction events timeline showing OCPP events (Started, Updated, Ended) with trigger reasons.

The cost includes tax. With the default tax calculation method (net), the calculator adds these net components and then the tariff tax rate. With the gross method, each component is the gross price times the quantity, and the tax is taken out. Each session stores its net amount and tax with its cost.

- Energy cost (kWh delivered multiplied by the per-kWh rate)
- Time cost (session duration multiplied by the per-minute rate)
- Session fee (flat fee per session)
- Idle fee (idle minutes after the idle grace period multiplied by the idle rate. The first idle minutes of the session are free.)
- Tax at the tariff tax rate, computed exactly and rounded half up to the cent once per tax rate

When split billing is enabled and the tariff changed during the session, each tariff segment is costed and taxed at its own rate. The driver's invoice lists the net amount and tax per rate. See [Drivers](https://www.evtivity.com/docs/csms/drivers).

#### Station Cost (OCPP 2.1)

An OCPP 2.1 station that calculates the cost locally reports the tariff ID it applies and its own cost. The CSMS stores both with the session. When the session ends, it stores the difference between the station's total and the bill: the station's amount including tax against the final cost, or its amount excluding tax against the net amount when the station sends no amount including tax. A difference above 2 cents or 1% of the bill, whichever is larger, is logged as a warning. The driver is charged the bill, not the station's cost.

`GET /v1/sessions/:id` returns these values as `stationTariffId`, `stationCostCents`, and `stationCostDifferenceCents`. See [Pricing](https://www.evtivity.com/docs/csms/pricing) for the tariff the station receives.

### Meter Values

A table of meter value readings received during the session. Includes energy (kWh), power (kW), voltage (V), current (A), and state of charge (%) when available from the station.

![Session meter values](https://www.evtivity.com/screenshots/csms/session-meter-values-tab.png)

### Payment

Payment record for the session showing the payment status, source, pre-auth amount, captured amount, refunded amount, and failure reason. Operators can issue refunds (full or partial) from this tab for captured payments.

A session without a payment record shows why: free vend, a roaming session, billed to a fleet account (with a link to the invoice), a guest session (paid on its Guest Session tab), no driver or guest checkout, stopped for a missing payment method or a failed payment check, still running, no cost, no active payment provider (with a link to the payment settings), a prepaid balance not debited, or no card hold placed at the start.

With a provider that confirms operations by webhook (Adyen, or the test provider in async mode), the tab also shows:

- **Provider confirmation** - **Capture awaiting confirmation**, **Cancellation awaiting confirmation**, or **Hold increase awaiting confirmation** until the provider's event arrives.
- **Refunds** - every refund with its state: **Pending confirmation**, **Succeeded**, or **Failed**. A new refund shows "Refund requested. The payment provider confirms it shortly."
- While a capture awaits confirmation, refunds are not possible yet: "Refunds are possible once the provider confirms the capture."

See [Adyen captures and refunds](https://www.evtivity.com/docs/integrations/adyen#captures-and-cancellations).

![Session payment](https://www.evtivity.com/screenshots/csms/session-payment-tab.png)

![Session without a payment record and the reason](https://www.evtivity.com/screenshots/csms/session-payment-no-record.png)

### AI Insights

Lists the [automatic insights](https://www.evtivity.com/docs/csms/ai-insights#ai-insights-tab) about the session, newest first, such as a failed session or a stuck session with a suggested stop. Click a row to open the insight. The light bulb button above the assistant button opens this tab and pulses while an insight is open or its action waits for a decision.

## Cost Calculation

Each session is billed against a tariff with these components:

| Component | Description |
|---|---|
| `sessionFee` | Flat fee charged once per session |
| `pricePerKwh` | Energy cost per kilowatt-hour |
| `pricePerMinute` | Time cost per minute of the session, charging or idle |
| `idleFeePricePerMinute` | Fee per minute while idle (after grace period) |
| `taxRate` | Tax rate as a decimal fraction (`0.19` for 19%). Tariff prices exclude or include tax, as the company tax calculation method sets. |

### Split Billing

Split billing is on by default. When a tariff changes mid-session (e.g., time-of-use pricing), the CSMS tracks costs per segment. A cron job runs every minute to check for tariff transitions and close the current billing segment.

Each segment is taxed at its own tariff tax rate. The driver's invoice shows the net amount and tax per rate, and the total matches the amount charged.

## Sessions Lost When a Station Reboots

A station that reboots can lose a running transaction without reporting its end. The CSMS ends such a session itself:

1. The station boots and then reports the connector of an open session as Available.
2. For 2 minutes after that report, the station sends nothing for the session: no transaction event and no meter value. The CSMS checks every minute, so the end can follow up to 1 minute later.
3. The CSMS ends the session with the stopped reason `PowerLoss` at its last meter reading. The session becomes completed and is billed from its tariff, and the driver receives a session receipt.

The station's own data wins. A stop the station sends during the wait (StopTransaction in OCPP 1.6, a TransactionEvent `Ended` in OCPP 2.1) ends the session the normal way, with the station's final meter reading and reason. A meter value or transaction event during the wait keeps the session open for the station to end, and so does an OCPP 1.6 status of Charging, SuspendedEV or SuspendedEVSE on the connector. A stop that arrives after the CSMS ended the session is recorded but does not bill the session again.

The check starts only after a boot, and only for the connector of the session. A report that another connector of the same EVSE is Available does not end the session.

## Billing a Session the CSMS Could Not End

The CSMS ends some sessions itself, for example when a new transaction starts on the same EVSE or the station no longer knows the transaction. When ending such a session fails 5 times, the CSMS gives up and sends operators a session end failed alert. The session gets the status faulted and the stopped reason `EndRequestFailed`. Its cost is set to 0 and any pre-authorization hold is cancelled, so the driver is not charged. The **Details** tab of the session shows a **Billing** card with the **Not Billed** badge.

![Session not billed](https://www.evtivity.com/screenshots/csms/session-rebill-detail.png)

To bill the session:

1. Open the session from the Sessions page.
2. On the **Details** tab, click **Bill Session** in the **Billing** card.
3. Confirm in the **Bill This Session?** dialog.

The CSMS recomputes the cost from the tariff up to the last meter value of the session. It then debits the balance of a prepaid token, or charges the driver's default saved card without the driver present. The session becomes completed, the card shows **Billed by an operator**, and the driver receives a session receipt.

### Manual Billing

A session that cannot be charged automatically is marked for manual billing. This happens when:

- The card is declined or needs the cardholder to authenticate (3D Secure).
- The driver has no saved card.
- The session is a guest session or has no driver.
- The prepaid balance could not be debited.
- The session uses a prepaid token but already has a payment record, such as the cancelled pre-authorization hold. The card shows **The session already has a payment record, so the prepaid balance was not debited.**

The session becomes completed with its recomputed cost and shows a **Manual Billing** badge on the detail page and in the session list. Collect the amount shown in the **Billing** card outside the platform, for example by invoice or bank transfer. The driver receives no receipt.

![Session marked for manual billing](https://www.evtivity.com/screenshots/csms/session-manual-billing-detail.png)

### Notes

- The **Bill Session** button requires both the `sessions:write` and `payments:write` permissions. Without them the card shows no button.
- Each session is billed once. A billed session or one marked for manual billing cannot be billed again.
- A faulted roaming session that delivered energy can be billed: it is completed without a payment and the roaming partner receives a CDR. A roaming session without energy cannot be billed.
- Free vend sessions, sessions without a tariff, and sessions already paid cannot be billed.
- The button is disabled while the session cannot be billed, and its tooltip gives the reason: a payment the provider has not settled yet, another billing of the session in progress, or one of the cases above. When a billing request stopped before it finished, the button is available again 5 minutes later.
- A billing whose card charge got no answer from the payment provider can be run again. The retry sends the same charge with the same idempotency key, so the driver is charged once, and the session is billed at the amount first charged or requested, not a newly computed one.
- After 23 hours without an answer the CSMS no longer retries the charge, because the provider may no longer recognize its idempotency key (Stripe keeps it 24 hours). **Bill Session** then returns `SESSION_REBILL_PAYMENT_PENDING`, and the daily payment reconciliation lists the payment as a discrepancy of kind `rebill_pending`. Check the payment provider for a payment with the idempotency key `rebill_<sessionId>`.
- Each billing is recorded in the **History** tab of the session.

## Reservation Token Mismatch

When a session was started under a reservation but the OCPP Authorize matched a different token than the one the reservation was bound to, the session detail page shows a yellow **Reservation Token Mismatch** badge next to the status. The check is informational - the session is allowed to proceed, but the badge surfaces a discrepancy worth investigating (e.g., the driver swiped a different card than the one they pre-bound the reservation with, or two cards are sharing the same `idToken`). The expected/actual token ids are stored in `charging_sessions.metadata.reservationTokenMismatch`.

## Idle Detection

Idle time is billed only while the EV pauses charging itself (SuspendedEV). A pause by the station (SuspendedEVSE, for example load management), a fault, or a connected EV that is not charging (OCPP 2.1 Idle or EVConnected, OCPP 1.6 Finishing) is never idle time. The CSMS detects idle state using multiple signals, prioritized by reliability:

1. **chargingState** (OCPP 2.1 only) - TransactionEvent reports the charging state SuspendedEV.
2. **Power reading** (1.6 and 2.1) - Power.Active.Import of 0 in meter values, unless the connector is faulted, paused by the station, or in one of the other states above.
3. **StatusNotification** (1.6 only) - SuspendedEV status.
4. **Flat energy reading** (1.6 and 2.1) - Energy meter value unchanged for at least 30 seconds, with the same exceptions as the power reading. A reading sent moments after another one does not count.

Any other charging state or status (Charging, SuspendedEVSE, Faulted, Finishing) ends an idle period, and so does the end of the session.

Higher-priority signals are never overwritten by lower-priority ones. The idle grace period (Settings > Integrations & Features > Idling) makes the first idle minutes of the session free, across all of its idle periods and wherever its tariff segments split. The grace period is applied during cost calculation, not during detection.

## Real-Time Updates

The CSMS streams session updates to the frontend via Server-Sent Events (SSE). When a `TransactionEvent` arrives from a station, the update propagates to every connected browser session viewing that station or session. No polling required.

## Reporting an Issue

To open a support case about a session, click **Create Case** on the Support Cases page and add the session under **Sessions**. Drivers report an issue from the session in the portal. See [Support Cases](https://www.evtivity.com/docs/csms/support-cases) for details.
