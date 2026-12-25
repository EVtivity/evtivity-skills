Generated from https://www.evtivity.com/docs/csms/session-check-billing. Do not edit.

# Check the Billing of a Session

Find the sessions marked Check Billing, understand the reason, and mark them as checked.

At the end you know that the session was billed correctly, and its **Check Billing** badge is gone.

A session shows **Check Billing** when its station sent a value that does not fit the session. The session is already billed and paid, with the values that fit. The driver sees an ordinary receipt. Nothing waits for you, but you should look at it.

## Before You Start

- You have the `sessions:write` permission.
- For a refund, you also have `payments:write`.

## Check a Session

1. Open **Sessions** and select **Check Billing** in the **Status** filter.
2. Open a session. The **Check Billing** card at the top of the **Details** tab says what the station reported and what was billed.
3. Find the reason in the table below.
4. Compare the values on the **Meter Values** tab when the card asks for it.
5. If the driver paid too much, [refund the difference](https://www.evtivity.com/docs/csms/session-refund).
6. Click **Mark as Checked**.

![Session page with the Check Billing card, the refused reading and Mark as Checked](https://www.evtivity.com/screenshots/csms/session-check-billing.png)

The badge disappears from the list and the session leaves the filter. The card stays with the badge **Checked** and the time. The **History** tab names who checked it. Marking changes neither the cost nor the payment. If a running session gets another wrong value after your check, the badge comes back.

## Reasons

| The card says | What it means | What to do |
|---|---|---|
| A meter reading "does not fit the session" | One reading was wrong and was left out | Nothing for one case. Report a station that does it often to its manufacturer. |
| "more energy than the connector can deliver" | The energy was limited to what the plug can carry | Compare the meter values |
| "The meter values the station sent with the end could not be processed" | The session was billed from its meter readings. Idle time or a tariff change at the end may be missing. | Check the cost, and refund the difference if the driver paid too much. A missing idle fee is not billed later. |
| "The meter counted ... from the start to the end, but its readings between add up to" more | The readings add up to more than the difference between start and end. The larger value was billed. | Compare the first and the last meter value with the billed energy, and refund the difference when the readings were wrong |
| "The clock of the station may have been wrong" | The energy was billed in full, but does not fit the times of the station | Check the clock of the station |
| "The plug type and the maximum power of this connector are not known" | The session has much energy, and nothing says whether the connector can deliver it | Enter the plug type and the maximum power of the connector |
| The station reported a time "which cannot be right" | The session was billed with the times on the card | Check the clock of the station |
| "This connector delivered" more than its maximum power | The session was billed as reported | Click **Open EVSE & Connectors** and correct the maximum power |

The last reason appears once for a connector, until you change its maximum power. A session at twice the maximum power or more is always marked.

## Worked Example

A session shows "The station reported a meter reading of 5,016.0 kWh that does not fit the session. That reading was not used, and 8.0 kWh were billed." The **Meter Values** tab shows 2,500.0, 2,504.0, 5,016.0 and 2,508.0 kWh. The billed energy is 2,508.0 - 2,500.0 = 8.0 kWh, which is right. You click **Mark as Checked**.

## Next Steps

- [How Energy and Time Are Billed](https://www.evtivity.com/docs/csms/session-energy-and-time)
- [Refund a Session Payment](https://www.evtivity.com/docs/csms/session-refund)
- [Session Page](https://www.evtivity.com/docs/csms/session-page)
