Generated from https://www.evtivity.com/docs/csms/session-manual-billing. Do not edit.

# Bill a Session the CSMS Could Not End

Bill a faulted session by hand, and know when to collect the money outside the platform.

At the end the session is billed, or it is marked for manual billing and you collect the money outside the platform.

The CSMS ends some sessions itself, for example when a new transaction starts on the same EVSE or the station no longer knows the transaction. When ending such a session fails 5 times, the CSMS gives up and sends operators a session end failed alert. The session gets the status faulted and the stopped reason `EndRequestFailed`. Its cost is set to 0 and any pre-authorization hold is released, so the driver is not charged. The **Details** tab of the session shows a **Billing** card with the **Not Billed** badge.

![Session not billed](https://www.evtivity.com/screenshots/csms/session-rebill-detail.png)

## Before You Start

- You have the `sessions:write` and `payments:write` permissions.
- The session is faulted, delivered energy and is not paid.

## Bill the Session

1. Open the session from the Sessions page.
2. On the **Details** tab, click **Bill Session** in the **Billing** card.
3. Check the amount in the **Bill This Session?** dialog and confirm. The dialog says when the amount is more than the limit of the fleet or RFID card leaves. The full amount is billed anyway.

The CSMS recomputes the cost from the tariff up to the last meter value of the session. It then debits the balance of a prepaid token, or charges the driver's default saved credit card without the driver present. The session becomes completed, the card shows **Billed by an operator**, and the driver receives a session receipt.

## Manual Billing

A session that cannot be charged automatically is marked for manual billing. This happens when:

- The credit card is declined or needs the cardholder to authenticate (3D Secure).
- The driver has no saved credit card.
- The session is a guest session or has no driver.
- The prepaid balance could not be debited.
- The session uses a prepaid token but already has a payment record, such as the cancelled pre-authorization hold. The card shows **The session already has a payment record, so the prepaid balance was not debited.**

The session becomes completed with its recomputed cost and shows a **Manual Billing** badge on the detail page and in the session list. Collect the amount shown in the **Billing** card outside the platform, for example by invoice or bank transfer. The badge disappears once the session is on an invoice. The driver receives no receipt.

![Session marked for manual billing](https://www.evtivity.com/screenshots/csms/session-manual-billing-detail.png)

## Notes

- The **Bill Session** button requires both the `sessions:write` and `payments:write` permissions. Without them the card shows no button.
- Each session is billed once. A billed session or one marked for manual billing cannot be billed again.
- A faulted roaming session that delivered energy can be billed: it is completed without a payment and the roaming partner receives a CDR. A roaming session without energy cannot be billed.
- Free vend sessions, sessions without a tariff, and sessions already paid cannot be billed.
- The button is disabled while the session cannot be billed, and its tooltip gives the reason: a payment the provider has not settled yet, another billing of the session in progress, or one of the cases above. When a billing request stopped before it finished, the button is available again 5 minutes later.
- A billing whose credit card charge got no answer from the payment provider can be run again. The retry sends the same charge with the same idempotency key, so the driver is charged once. The session is billed at the amount first charged or requested, not a newly computed one.
- After 23 hours without an answer the CSMS no longer retries the charge, because the provider may no longer recognize its idempotency key (Stripe keeps it 24 hours). **Bill Session** then returns `SESSION_REBILL_PAYMENT_PENDING`, and the daily payment reconciliation lists the payment as a discrepancy of kind `rebill_pending`. See [Payments That Need Attention](https://www.evtivity.com/docs/csms/payments-need-attention#the-daily-check). Check the payment provider for a payment with the idempotency key `rebill_<sessionId>`.
- Each billing is recorded in the **History** tab of the session.

## Next Steps

- [Sessions Lost When a Station Reboots](https://www.evtivity.com/docs/csms/session-station-reboot)
- [A Session Was Not Billed](https://www.evtivity.com/docs/troubleshooting/session-not-billed)
- [Driver Invoices](https://www.evtivity.com/docs/csms/driver-invoices)
