Generated from https://www.evtivity.com/docs/csms/invoice-credit-note. Do not edit.

# Issue a Credit Note

Cancel an issued invoice with a credit note, and see what happens to its payments.

At the end the invoice is cancelled, and its sessions can be invoiced again.

An issued invoice never changes. To correct it, cancel it with a credit note and invoice the sessions again.

## Before You Start

- You have the `invoices:read` and `creditNotes:write` permissions.
- You have access to all sites.
- The invoice is issued or paid, and no credit note exists for it.

## Issue the Credit Note

> **Warning:**
>
> A credit note cancels the whole invoice and cannot be undone. When the invoice was paid, pay the money back outside EVtivity, then record the refund on the payment.

1. Open the invoice.
2. Click **Issue Credit Note**.
3. Enter the **Reason**.
4. Click **Issue Credit Note**.

![Invoice page with the recipient, the dates, the outstanding amount and the actions](https://www.evtivity.com/screenshots/csms/invoice-detail.png)

The credit note gets its own number, lists every line with negative amounts and names the invoice it credits. The invoice moves to **Credited**, and its sessions can be invoiced again.

Every payment assigned to the invoice is released:

- Money of a recorded payment becomes money to assign on that payment. Assign it to the new invoice or record a refund.
- Credit card money a payment provider captured is held for the new invoice of the same sessions. When those sessions are invoiced again, the new invoice uses that money first, so the credit card payment counts once.

An invoice can be credited once. Partial credit notes are not available. See [Drivers](https://www.evtivity.com/docs/csms/driver-invoices#mark-paid-and-credit-notes) for credit note numbers and the driver notification.

## Next Steps

- [Refund or Reverse a Payment](https://www.evtivity.com/docs/csms/payment-refund)
- [Record the Payment of an Invoice](https://www.evtivity.com/docs/csms/invoice-payment)
- [Driver Invoices](https://www.evtivity.com/docs/csms/driver-invoices)
