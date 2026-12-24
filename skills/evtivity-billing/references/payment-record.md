Generated from https://www.evtivity.com/docs/csms/payment-record. Do not edit.

# Record a Payment

Record money that arrived outside EVtivity and assign it to invoices.

At the end the payment is in the CSMS, and the invoices it pays show it.

Use this when money arrived outside EVtivity, for one or several invoices or for none yet.

## Before You Start

- You have the `payments:write` permission.
- You have access to all sites.
- To assign the payment to invoices, you also have `invoices:read`.

## Record the Payment

1. Click **Record Payment** on the Payments page.
2. In the **Payment** card, enter the **Amount**. The **Currency** shows the company currency. Change it when the money arrived in another currency. The list holds the company currency and the currencies EVtivity supports.
3. Enter the **Payment Date**, pick the **Payment Method** and enter the **Reference**, such as the bank transfer reference. **Note** is optional.
4. Optional: pick the **Payer Type** (**Driver** or **Fleet**) and search for the payer. **Driver** shows only with `drivers:read`, and **Fleet** only with `fleets:read`.
5. Optional: in **Assign to Invoices**, click **Add Invoice**, search for an invoice by number or recipient, and enter the amount for it. Repeat for each invoice the payment pays.
6. Click **Record Payment**.

![Record a payment](https://www.evtivity.com/screenshots/csms/payment-record.png)

The payment page opens. Each invoice you assigned money to moves to **Paid** when its outstanding amount is covered, else to **Partially Paid**.

Rules for the form:

- The invoice search lists only issued invoices in the payment's currency.
- The amount for an invoice cannot be more than the invoice still owes.
- The assigned amounts together cannot be more than the payment.
- The payment date cannot be in the future.
- The currency is the company currency or one EVtivity supports.
- An invoice billed to another driver or fleet than the payer needs your confirmation. See [Assign Money to Another Payer's Invoice](https://www.evtivity.com/docs/csms/payment-assign#assign-money-to-another-payers-invoice).
- The reference holds at most 200 characters and the note at most 500.

Money you do not assign stays on the payment as money to assign. Clicking **Record Payment** twice, or retrying after a lost connection, records the payment once.

Through the API, each request carries a `requestId`. Sending the same `requestId` again with the same data returns the first payment. Sending it with a different amount, currency, date, method, reference, note, payer or allocations is refused with `PAYMENT_REQUEST_ID_REUSED`. Create a new `requestId` for each new payment.

## Worked Example: One Transfer for Two Invoices

A fleet sends one bank transfer of 450.00 EUR for invoice A (300.00 outstanding) and invoice B (200.00 outstanding).

1. Record a payment of 450.00 with method **Bank Transfer** and the bank reference.
2. Add invoice A with 300.00 and invoice B with 150.00. Together: 300.00 + 150.00 = 450.00, the whole payment.
3. Invoice A moves to **Paid**. Invoice B is **Partially Paid** with 200.00 - 150.00 = 50.00 outstanding.

## Next Steps

- [Assign or Release Money](https://www.evtivity.com/docs/csms/payment-assign)
- [Refund or Reverse a Payment](https://www.evtivity.com/docs/csms/payment-refund)
- [Record the Payment of an Invoice](https://www.evtivity.com/docs/csms/invoice-payment)
