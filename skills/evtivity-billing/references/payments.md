Generated from https://www.evtivity.com/docs/csms/payments. Do not edit.

# Payments

See every payment in one list, record money that arrived outside EVtivity, assign it to invoices, and handle partial payments, overpayments, refunds and reversals.

The **Payments** page lists every payment in one place: payments you record, credit card payments of sessions and reservations, sessions paid from a prepaid balance, and refunds. Use it to record money that arrived by bank transfer, cash or direct debit, assign it to invoices, and correct mistakes. For the terms used on this page, see [Finance](https://www.evtivity.com/docs/csms/finance#terms).

Open it from **Payments** in the sidebar.

![Payments page with the filters and the payer, amount, method and status of each payment](https://www.evtivity.com/screenshots/csms/payments-list.png)

## In This Section

- [Payments List and Payment Page](https://www.evtivity.com/docs/csms/payment-list): The columns, filters, statuses, methods and error codes of payments.
- [Record a Payment](https://www.evtivity.com/docs/csms/payment-record): Record money that arrived outside EVtivity and assign it to invoices.
- [Assign or Release Money](https://www.evtivity.com/docs/csms/payment-assign): Assign the money of a payment to an invoice, or take it back from one.
- [Refund or Reverse a Payment](https://www.evtivity.com/docs/csms/payment-refund): Record money you paid back, or cancel a payment recorded by mistake.
- [How Session Payments Are Settled](https://www.evtivity.com/docs/csms/payment-outcomes): What happens to the money when a session ends, and when the payment provider does not answer.
- [Payments That Need Attention](https://www.evtivity.com/docs/csms/payments-need-attention): Find the credit card payments that wait for your decision, and settle each one.
- [Say Whether a Payment Was Taken](https://www.evtivity.com/docs/csms/payment-request-answer): Answer for a payment the provider can no longer say anything about.

## Before You Start

- The page needs the `payments:read` permission and access to every site.
- Recording, refunding and reversing a payment need `payments:write`.
- Assigning and releasing money also need `invoices:read`.
- Naming a payer needs `drivers:read` for a driver or `fleets:read` for a fleet.

The [Finance Manager](https://www.evtivity.com/docs/csms/finance#finance-manager-role) role holds all of these.

## Credit Card Payments Cannot Be Changed by Hand

Money a payment provider captured is recorded by EVtivity, never by hand. You cannot assign, release, refund or reverse a payment of method **Payment Provider**. The CSMS hides those actions, and the API refuses them with `PROVIDER_PAYMENT_LOCKED`.

When an invoice paid by credit card is credited, its credit card money shows as **Held for Re-billing**. The new invoice of the same sessions uses that money when it is issued. To pay credit card money back to the driver, [refund the session payment](https://www.evtivity.com/docs/csms/session-refund).

## Next Steps

- [Invoices](https://www.evtivity.com/docs/csms/invoices): find open and overdue invoices.
- [Finance Exports](https://www.evtivity.com/docs/csms/report-finance-exports): export received payments and refunds.
- [Finance](https://www.evtivity.com/docs/csms/finance): how money reaches an invoice.
