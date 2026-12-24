Generated from https://www.evtivity.com/docs/csms/payment-refund. Do not edit.

# Refund or Reverse a Payment

Record money you paid back, or cancel a payment recorded by mistake.

At the end EVtivity shows the money you paid back, or the mistaken payment no longer counts.

## Before You Start

- You have the `payments:write` permission.
- You have access to all sites.
- The payment is one you recorded. A payment of a payment provider cannot be refunded or reversed here.

## Record a Refund

Use this when you paid money of a payment back outside EVtivity, for example by bank transfer.

1. Open the payment.
2. Click **Record Refund**.
3. Enter the **Amount**, the **Refund Date** and, optionally, the **Refund Reference**.
4. Click **Record Refund**.

![Payment page with the amounts and the Assign to Invoice, Record Refund and Reverse Payment buttons](https://www.evtivity.com/screenshots/csms/payment-detail.png)

You can refund at most the money the payment still has to assign. To refund money that is assigned to an invoice, release the allocation first. The refund date cannot be in the future or before the payment date.

EVtivity does not send the money. It records that you paid it back. Credit card refunds of sessions go back to the credit card from the session page. See [Sessions](https://www.evtivity.com/docs/csms/sessions).

## Reverse a Payment

Use this for a payment recorded by mistake, for example a transfer entered twice.

> **Warning:**
>
> Reversing cannot be undone. Every allocation of the payment is released, and its invoices owe that money again. Paid invoices move back to **Issued**.

1. Open the payment.
2. Click **Reverse Payment**.
3. Enter the **Reason**.
4. Confirm.

The payment shows **Payment Reversed** with the date and reason, and no longer counts in any list, figure or export total. It is never deleted.

## Next Steps

- [Assign or Release Money](https://www.evtivity.com/docs/csms/payment-assign)
- [Issue a Credit Note](https://www.evtivity.com/docs/csms/invoice-credit-note)
- [Payments](https://www.evtivity.com/docs/csms/payments)
