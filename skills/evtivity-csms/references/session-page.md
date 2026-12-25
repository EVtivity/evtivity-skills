Generated from https://www.evtivity.com/docs/csms/session-page. Do not edit.

# Session Page

Every tab of the session page, the parts of the cost, and the actions you can take.

## Session Detail

Click any session to view its full detail page. While the session is active and its station is online, users with `stations:write` and `sessions:write` see a **Stop Session** button. It asks the station to stop the transaction after the **Stop This Session?** confirmation, and the driver is billed for the energy delivered so far. A stop sent to an offline station waits until the station reconnects, and the CSMS says the station is offline. While the station is offline, users with the `sessions:write` permission see an **End Session** button instead. After the **End This Session Without the Station?** confirmation, the CSMS closes the session without the station and bills it at its last metered energy. A stop or end message the station sends after it reconnects does not reopen or bill the session again. A guest session also has a **Guest Session** tab. Users with the `audit:read` permission also see a **History** tab that lists the audited changes to the session, such as a billing by an operator. Users with the `aiInsights:read` permission see an **AI Insights** tab while AI Insights are on.

![Session page with the station, driver, times, energy, duration and cost](https://www.evtivity.com/screenshots/csms/session-detail.png)

![Active session on an offline station with End Session](https://www.evtivity.com/screenshots/csms/session-end-offline.png)

![End session confirmation](https://www.evtivity.com/screenshots/csms/session-end-offline-confirm.png)

### Details

The overview of the session. The **Station** row shows its charging point on one line: site, station, unit, EVSE and connector type, linked to the station. The other rows show the driver, start/end times, energy delivered, duration, when idling started, cost, and **Stop Reason** in plain words with its code. CO₂ avoided shows when the site has a carbon region configured.

Faulted and failed sessions show their final cost.

Contains a transaction events timeline showing OCPP events (Started, Updated, Ended) with trigger reasons.

A session whose station sent a value that does not fit shows the **Check Billing** card first. See [Check the Billing of a Session](https://www.evtivity.com/docs/csms/session-check-billing).

#### Cost Card

The **Cost** card shows how the cost was made: the pricing group and tariff, each part with tax, the total, the total without tax, and the tax per rate. The parts are **Energy**, **Charging time**, **Start fee**, **Idle fee** and **Reservation fee**. While the session runs, the card shows **Total so far**. A cost that a limit of the fleet or RFID card held down shows only its total.

Example at 0.40 per kWh and a start fee of 1.00, with 19% tax on top: 20 kWh x 0.40 = 8.00 net is 9.52 with tax, and the start fee is 1.19. The total is 9.52 + 1.19 = 10.71, of which 1.71 is tax.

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

Payment record for the session showing the payment status, source, pre-auth amount, captured amount, refunded amount, and failure reason. Operators can issue refunds (full or partial) from this tab for captured payments. See [Refund a Session Payment](https://www.evtivity.com/docs/csms/session-refund).

A session without a payment record shows why:

- Free vend.
- A roaming session.
- Billed to a fleet account, with a link to the invoice.
- A guest session, paid on its Guest Session tab.
- No driver or guest checkout.
- Stopped for a missing payment method or a failed payment check.
- Still running.
- No cost.
- No active payment provider, with a link to the payment settings.
- A prepaid balance not debited.
- No credit card hold placed at the start.

The tab also shows:

- **Provider confirmation** - **Capture awaiting confirmation**, **Cancellation awaiting confirmation**, or **Hold increase awaiting confirmation** until the provider's event arrives. This happens with a provider that confirms operations by webhook (Adyen, or the test provider in async mode).
- **Refunds** - every refund with its state: **Pending confirmation**, **Succeeded**, or **Failed**. A refund the provider confirms later shows "Refund requested. The payment provider confirms it shortly."
- While a capture awaits confirmation, refunds are not possible yet: "Refunds are possible once the provider confirms the capture."

See [Adyen captures and refunds](https://www.evtivity.com/docs/integrations/adyen-payments#captures-and-cancellations).

#### Still Owed

When a driver paid nothing or less than the cost, the tab shows **Still owed** with the amount. Click **Generate Invoice** to collect it with an invoice. EVtivity asks you to confirm the amount first, and says when the driver has no complete billing address. Once the session is on an invoice, the tab links to it. **Generate Invoice** needs `invoices:write` and access to all sites.

The cost is also **Still owed** after an operator released the hold. Example: the session cost 62.40, the hold of 50.00 was captured and the rest was declined. The tab shows **Still owed** with 12.40.

#### Waiting for the Payment Provider

A part without an answer from the provider shows as **Waiting for the payment provider** with its amount, never as **Still owed**. It may be paid already, so no invoice can be created for the session until the answer is known.

#### This Payment Needs Attention

When a payment needs a person, a notice at the top of the tab gives the reason and the buttons: **Capture Hold**, **Release Hold**, **Try Again**, **It Was Taken** or **It Was Not Taken**. They need `payments:write`. See [Payments That Need Attention](https://www.evtivity.com/docs/csms/payments-need-attention).

![Payment tab of a session with the payment status and amounts](https://www.evtivity.com/screenshots/csms/session-payment-tab.png)

![Session without a payment record and the reason](https://www.evtivity.com/screenshots/csms/session-payment-no-record.png)

### AI Insights

Lists the [automatic insights](https://www.evtivity.com/docs/csms/ai-insights-list#ai-insights-tab) about the session, newest first, such as a failed session or a stuck session with a suggested stop. Click a row to open the insight. The light bulb button above the assistant button opens this tab and pulses while an insight is open or its action waits for a decision.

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

## Reservation Token Mismatch

A session can start under a reservation while the OCPP Authorize matched a different token than the one the reservation was bound to. The session page then shows a yellow **Reservation Token Mismatch** badge next to the status. The check is informational: the session is allowed to proceed. The badge shows a discrepancy worth investigating. For example, the driver tapped a different RFID card than the one bound to the reservation, or two RFID cards share the same `idToken`. The expected/actual token ids are stored in `charging_sessions.metadata.reservationTokenMismatch`.
