Generated from https://www.evtivity.com/docs/csms/payment-assign. Do not edit.

# Assign or Release Money

Assign the money of a payment to an invoice, or take it back from one.

At the end the money of the payment is on the right invoice.

## Before You Start

- You have the `payments:write` and `invoices:read` permissions.
- You have access to all sites.
- The payment is one you recorded. Money of a payment provider cannot be assigned or released by hand.

## Assign Money to an Invoice

Use this for money to assign, for example an overpayment or a payment recorded before its invoice was issued.

1. Open the payment.
2. Click **Assign to Invoice**.
3. Search for an open invoice in the payment's currency and enter the amount. The dialog names how much the payment still has to assign.
4. Click **Assign to Invoice**.

![Payment page with the amounts and the Assign to Invoice, Record Refund and Reverse Payment buttons](https://www.evtivity.com/screenshots/csms/payment-detail.png)

The amount cannot be more than the invoice still owes or more than the payment has left. A payment can hold one active allocation per invoice.

## Assign Money to Another Payer's Invoice

When a payment names a payer, its money normally goes to that payer's invoices. The CSMS asks you to confirm before it assigns the money to an invoice billed to another driver or fleet. This keeps one payer's money off another payer's invoice by mistake.

1. On the **Record Payment** page, check **Also offer invoices of other customers**, then pick the invoice and enter the amount. In the **Assign to Invoice** dialog, pick the invoice and enter the amount.
2. Click **Record Payment** or **Assign to Invoice**. The CSMS shows "The invoice is billed to another payer than the payment. Confirm the allocation to another payer".
3. Check that the invoice is the right one.
4. Select **Assign to an invoice of another payer**.
5. Click **Record Payment** or **Assign to Invoice** again.

The money is assigned. The audit log records that you confirmed another payer.

The CSMS does not ask when the payment names no payer, or when the invoice is billed to neither a driver nor a fleet. Through the API, send `confirmOtherPayer: true` with the request. Without it, the API refuses the allocation with `PAYMENT_PAYER_MISMATCH`.

### Worked Example: a Driver Pays the Fleet Invoice

A driver of a fleet sends 120.00 EUR by bank transfer to pay the fleet's invoice C.

1. Record a payment of 120.00 with payer type **Driver** and that driver.
2. Check **Also offer invoices of other customers**, add invoice C with 120.00 and click **Record Payment**. Invoice C is billed to the fleet, not the driver, so the CSMS asks for the confirmation.
3. Select **Assign to an invoice of another payer** and click **Record Payment** again. Invoice C moves to **Paid**.

## Release an Allocation

Use this when money was assigned to the wrong invoice.

1. Open the payment and the **Allocations** tab.
2. Click **Release Allocation**.
3. Pick the **Allocation** and enter the **Reason**.
4. Click **Release Allocation**.

The released amount goes back to the payment as money to assign, and the invoice owes it again. A paid invoice moves back to **Issued**. The allocation stays in the list as **Released** with its reason. Assign the money to the right invoice next.

## Next Steps

- [Refund or Reverse a Payment](https://www.evtivity.com/docs/csms/payment-refund)
- [Record the Payment of an Invoice](https://www.evtivity.com/docs/csms/invoice-payment)
- [Payments List and Payment Page](https://www.evtivity.com/docs/csms/payment-list)
