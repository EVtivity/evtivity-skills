Generated from https://www.evtivity.com/docs/csms/invoice-payment. Do not edit.

# Record the Payment of an Invoice

Record a full or partial payment on an invoice, or mark the invoice paid.

At the end the invoice shows the payment and what is still owed.

## Before You Start

- You have the `invoices:read` and `payments:write` permissions.
- You have access to all sites.
- The invoice is issued and not fully paid.

## Record a Payment for an Invoice

Use this when money arrived for one invoice, for example a bank transfer that names the invoice number.

1. Open the invoice.
2. Click **Record Payment**.
3. Check **Amount**. The outstanding amount is filled in. Enter a smaller amount for a partial payment.
4. Enter the **Payment Date**, pick the **Payment Method** and enter the **Payment Reference**, such as the bank transfer reference. **Note** is optional.
5. Click **Record Payment**.

![Invoice detail with payments](https://www.evtivity.com/screenshots/csms/invoice-detail-payments.png)

The invoice shows the payment in its **Payments** card. When the payment covers the outstanding amount, the invoice moves to **Paid**. Otherwise it is **Partially Paid** until the rest arrives.

An amount larger than the outstanding amount is an overpayment. The invoice is paid, and the rest stays on the payment as money to assign. Assign it to another invoice later on the [Payments](https://www.evtivity.com/docs/csms/payment-assign#assign-money-to-an-invoice) page.

To split one payment across several invoices, record it on the Payments page instead. See [Record a Payment](https://www.evtivity.com/docs/csms/payment-record).

## Mark an Invoice Paid

**Mark Paid** is a shortcut for a payment that covers the rest of the invoice.

1. Open the invoice.
2. Click **Mark Paid**.
3. Enter the **Payment Date** and, optionally, the **Payment Reference**.
4. Click **Mark Paid**.

EVtivity records one **Bank Transfer** payment of the outstanding amount and assigns it to the invoice. On a partially paid invoice it records only what the invoice still owes. The invoice moves to **Paid**.

The payment date cannot be in the future or before the invoice was issued.

## Next Steps

- [Record a Payment](https://www.evtivity.com/docs/csms/payment-record)
- [Assign or Release Money](https://www.evtivity.com/docs/csms/payment-assign)
- [Issue a Credit Note](https://www.evtivity.com/docs/csms/invoice-credit-note)
