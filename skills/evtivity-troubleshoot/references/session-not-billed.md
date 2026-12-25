Generated from https://www.evtivity.com/docs/troubleshooting/session-not-billed. Do not edit.

# A Session Was Not Billed

The CSMS could not end a session, set it to faulted and charged nothing (EndRequestFailed).

## Before You Start

- You have the permissions `sessions:write` and `payments:write`.

## Symptom

- Operators receive the **Session End Failed** alert.
- The session has the status faulted, the stopped reason `EndRequestFailed`, and a cost of 0.
- The pre-authorization hold of the session is cancelled, so the driver was not charged.
- The **Billing** card on the **Details** tab of the session shows the **Not Billed** badge.

## Why It Happens

The CSMS ends some sessions itself, for example when a new transaction starts on the same EVSE or the station no longer knows the transaction. When ending such a session fails 5 times, the CSMS gives up. It faults the session, sets its cost to 0, and cancels any pre-authorization hold, so the driver is not charged for a session the CSMS could not close. The energy the driver received stays unbilled until an operator bills it.

## Fix

Bill the session from the session detail page:

1. Open the session from the Sessions page.
2. On the **Details** tab, click **Bill Session** in the **Billing** card.
3. Check the amount in the **Bill This Session?** dialog and confirm.

![Session with the status Faulted, and the Billing card with the Not Billed badge and Bill Session](https://www.evtivity.com/screenshots/csms/session-rebill-detail.png)

The CSMS recomputes the cost from the tariff up to the last meter value of the session. It then debits the balance of a prepaid token, or charges the driver's default saved credit card without the driver present. The session becomes completed and the driver receives a session receipt. See [Billing a Session the CSMS Could Not End](https://www.evtivity.com/docs/csms/session-manual-billing).

## If It Doesn't Work

- **The credit card cannot be charged.** The CSMS marks the session for manual billing when:
  - The credit card is declined or needs 3D Secure.
  - The driver has no saved credit card.
  - The session is a guest session.
  - The prepaid balance cannot be debited.

  The session becomes completed with its recomputed cost and shows the **Manual Billing** badge. Collect the amount shown in the **Billing** card outside the platform, for example by invoice or bank transfer. Select **Manual Billing** in the status filter of the Sessions page to list these sessions.
- **The session is completed, but its payment failed.** This page does not apply. Open the **Payment** tab and click **Generate Invoice** next to **Still owed**. When the tab says **Waiting for the payment provider**, wait for the answer first. See [Still Owed](https://www.evtivity.com/docs/csms/session-page#still-owed).
- **No Bill Session button.** The button requires both the `sessions:write` and `payments:write` permissions.
- **The button is disabled.** Its tooltip gives the reason, for example a payment the provider has not settled yet or another billing of the session in progress. Roaming sessions, free vend sessions, sessions without a tariff, and sessions already paid cannot be billed.

## Next Steps

- [Payments](https://www.evtivity.com/docs/csms/payments): payment statuses, captures and refunds
- [Sessions](https://www.evtivity.com/docs/csms/sessions): statuses, cost calculation and manual billing
- [A Charging Session Does Not End](https://www.evtivity.com/docs/troubleshooting/session-does-not-end): the station never sent the end event
