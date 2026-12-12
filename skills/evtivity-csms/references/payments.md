Generated from https://www.evtivity.com/docs/csms/payments. Do not edit.

# Payments

See every payment in one list, record money that arrived outside EVtivity, assign it to invoices, and handle partial payments, overpayments, refunds and reversals.

## Overview

The **Payments** page lists every payment in one place: payments you record, credit card payments of sessions and reservations, and refunds. Use it to record money that arrived by bank transfer, cash or direct debit, assign it to invoices, and correct mistakes. For the terms used on this page, see [Finance](https://www.evtivity.com/docs/csms/finance#terms).

Open it from **Payments** in the sidebar.

![Payments page](https://www.evtivity.com/screenshots/csms/payments-list.png)

## Before You Start

- The page needs the `payments:read` permission and access to every site.
- Recording, refunding and reversing a payment need `payments:write`.
- Assigning and releasing money also need `invoices:read`.
- Naming a payer needs `drivers:read` for a driver or `fleets:read` for a fleet.

The [Finance Manager](https://www.evtivity.com/docs/csms/finance#finance-manager-role) role holds all of these.

## The Payments List

Each row is one payment or refund, in its own currency. The list shows no totals, because rows can be in different currencies.

| Column | Shows |
|---|---|
| Date | When the money arrived or was paid back |
| Source | **Recorded**, **Credit Card** or **Refund** |
| Payer | The driver or fleet that paid, when known |
| Amount | The amount. A refund shows as a negative amount. |
| Method | The payment method, or the payment provider of a credit card payment |
| Status | The state of the payment (see below) |
| Reference | The bank or provider reference |

Click a row to open it. A recorded payment opens its own page. A credit card payment opens its session or reservation. A refund opens its payment, session or invoice. A row stays plain text when you lack the permission to open its target.

A credit card payment that paid an invoice shows twice: as a credit card payment, and as a recorded payment of method **Payment Provider**. Filter by **Source** to see one of them.

### Search and filters

The search field matches the payer name or the reference.

| Filter | Finds |
|---|---|
| Source | **Recorded**, **Credit Card Payments** or **Refunds** |
| Method | Payments of that method |
| Status | Payments in that status. The choices follow the chosen source. |
| From, To | Payments in these days |
| Only Money to Assign | Recorded payments that still hold money to assign to invoices |

The filters stay in the page address. The **Received**, **Refunds** and **Payments to Assign** cards on the [Dashboard](https://www.evtivity.com/docs/csms/finance#finance-cards-on-the-dashboard) open this page with their filters set.

### Statuses of a recorded payment

| Status | Meaning |
|---|---|
| Unassigned | No money of the payment is assigned yet |
| Partly Assigned | Part of the payment is assigned and money to assign is left |
| Assigned | The whole payment is assigned to invoices |
| Refunded | The money left was paid back, and nothing is left to assign |
| Reversed | The payment was reversed and no longer counts |
| Held for Re-billing | Credit card money whose invoice was credited, held for the new invoice of the same sessions |

Credit card payments show their provider status: **Pending**, **Pre-authorized**, **Captured**, **Partially Refunded**, **Refunded**, **Failed** or **Cancelled**. Refunds show **Pending**, **Succeeded** or **Failed**.

### Payment methods

| Method | Use for |
|---|---|
| Bank Transfer | A transfer to your bank account |
| Cash | Cash paid at your office |
| Direct Debit | Money you collected by direct debit |
| Credit Card (Outside EVtivity) | A card payment taken on a terminal or service outside EVtivity |
| Other | Anything else |
| Payment Provider | Set by EVtivity for a credit card payment that paid an invoice. You cannot pick it. |

## Record a Payment

Use this when money arrived outside EVtivity, for one or several invoices or for none yet.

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
- An invoice billed to another driver or fleet than the payer needs your confirmation. See [Assign Money to Another Payer's Invoice](#assign-money-to-another-payers-invoice).
- The reference holds at most 200 characters and the note at most 500.

Money you do not assign stays on the payment as money to assign. Clicking **Record Payment** twice, or retrying after a lost connection, records the payment once.

Through the API, each request carries a `requestId`. Sending the same `requestId` again with the same data returns the first payment. Sending it with a different amount, currency, date, method, reference, note, payer or allocations is refused with `PAYMENT_REQUEST_ID_REUSED`. Create a new `requestId` for each new payment.

### Worked example: one transfer for two invoices

A fleet sends one bank transfer of 450.00 EUR for invoice A (300.00 outstanding) and invoice B (200.00 outstanding).

1. Record a payment of 450.00 with method **Bank Transfer** and the bank reference.
2. Add invoice A with 300.00 and invoice B with 150.00. Together: 300.00 + 150.00 = 450.00, the whole payment.
3. Invoice A moves to **Paid**. Invoice B is **Partially Paid** with 200.00 - 150.00 = 50.00 outstanding.

## Payment Detail

The payment page shows the payment amount in its title and these tabs:

- **Details** - **Amount**, **Assigned**, **Refunded**, **To Assign**, **Payment Date**, **Payment Method**, **Reference**, **Payer**, **Note**, the refund date and reference, and **Recorded At**.
- **Allocations** - the invoices the payment is assigned to, active and released, with the date, status, release reason and amount. Click a row to open the invoice.
- **History** - every change to the payment, with who made it and when, and the amounts before and after. It needs `audit:read`.

![Payment detail](https://www.evtivity.com/screenshots/csms/payment-detail.png)

The header holds **Assign to Invoice**, **Record Refund** and **Reverse Payment**. They show only for recorded payments you may change. Use the arrows next to the title to move to the previous or next payment.

## Assign Money to an Invoice

Use this for money to assign, for example an overpayment or a payment recorded before its invoice was issued.

1. Open the payment.
2. Click **Assign to Invoice**.
3. Search for an open invoice in the payment's currency and enter the amount. The dialog names how much the payment still has to assign.
4. Click **Assign to Invoice**.

The amount cannot be more than the invoice still owes or more than the payment has left. A payment can hold one active allocation per invoice.

## Assign Money to Another Payer's Invoice

When a payment names a payer, its money normally goes to that payer's invoices. The CSMS asks you to confirm before it assigns the money to an invoice billed to another driver or fleet. This keeps one payer's money off another payer's invoice by mistake.

1. On the **Record Payment** page or in the **Assign to Invoice** dialog, pick the invoice and enter the amount.
2. Click **Record Payment** or **Assign to Invoice**. The CSMS shows "The invoice is billed to another payer than the payment. Confirm the allocation to another payer".
3. Check that the invoice is the right one.
4. Select **Assign to an invoice of another payer**.
5. Click **Record Payment** or **Assign to Invoice** again.

The money is assigned. The audit log records that you confirmed another payer.

The CSMS does not ask when the payment names no payer, or when the invoice is billed to neither a driver nor a fleet. Through the API, send `confirmOtherPayer: true` with the request. Without it, the API refuses the allocation with `PAYMENT_PAYER_MISMATCH`.

### Worked example: a driver pays the fleet invoice

A driver of a fleet sends 120.00 EUR by bank transfer to pay the fleet's invoice C.

1. Record a payment of 120.00 with payer type **Driver** and that driver.
2. Add invoice C with 120.00 and click **Record Payment**. Invoice C is billed to the fleet, not the driver, so the CSMS asks for the confirmation.
3. Select **Assign to an invoice of another payer** and click **Record Payment** again. Invoice C moves to **Paid**.

## Release an Allocation

Use this when money was assigned to the wrong invoice.

1. Open the payment and the **Allocations** tab.
2. Click **Release Allocation**.
3. Pick the **Allocation** and enter the **Reason**.
4. Click **Release Allocation**.

The released amount goes back to the payment as money to assign, and the invoice owes it again. A paid invoice moves back to **Issued**. The allocation stays in the list as **Released** with its reason. Assign the money to the right invoice next.

## Record a Refund

Use this when you paid money of a payment back outside EVtivity, for example by bank transfer.

1. Open the payment.
2. Click **Record Refund**.
3. Enter the **Amount**, the **Refund Date** and, optionally, the **Refund Reference**.
4. Click **Record Refund**.

You can refund at most the money the payment still has to assign. To refund money that is assigned to an invoice, release the allocation first. The refund date cannot be in the future or before the payment date.

EVtivity does not send the money. It records that you paid it back. Credit card refunds of sessions go back to the card from the session page. See [Sessions](https://www.evtivity.com/docs/csms/sessions).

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

## Credit Card Payments Cannot Be Changed by Hand

Money a payment provider captured is recorded by EVtivity, never by hand. You cannot assign, release, refund or reverse a payment of method **Payment Provider**. The CSMS hides those actions, and the API refuses them with `PROVIDER_PAYMENT_LOCKED`.

When an invoice paid by card is credited, its card money shows as **Held for Re-billing**. The new invoice of the same sessions uses that money when it is issued. To pay card money back to the driver, refund the session payment. See [Sessions](https://www.evtivity.com/docs/csms/sessions).

## Error Codes

| Code | Cause | Fix |
|---|---|---|
| `INVOICE_PAYMENT_EXCEEDS_OUTSTANDING` | The amount is more than the invoice still owes | Lower the amount. Someone else may have recorded a payment meanwhile. |
| `PAYMENT_ALLOCATION_EXCEEDS_REMAINDER` | The amounts are more than the payment has left | Lower the amounts, or release an allocation first |
| `PAYMENT_REFUND_EXCEEDS_REMAINDER` | The refund is more than the payment has left to assign | Release an allocation first, or refund less |
| `INVOICE_NOT_PAYABLE` | The invoice is a draft, void, credited or a credit note | Pick an issued invoice |
| `PAYMENT_CURRENCY_MISMATCH` | The payment and the invoice are in different currencies | Record the payment in the invoice currency |
| `PAYMENT_CURRENCY_UNSUPPORTED` | The currency is neither the company currency nor a supported currency | Pick the company currency or a supported currency |
| `PAYMENT_PAYER_MISMATCH` | The invoice is billed to another driver or fleet than the payer of the payment | Check the invoice, then confirm the other payer (`confirmOtherPayer: true` through the API) |
| `PAYMENT_REQUEST_ID_REUSED` | The `requestId` was already used for a payment with different data | Create a new `requestId` for the new payment |
| `PAYMENT_ALLOCATION_EXISTS` | The payment is already assigned to this invoice | Release the allocation first, then assign the new amount |
| `PAYMENT_ALLOCATION_ALREADY_RELEASED` | The allocation was already released | Reload the payment |
| `PAYMENT_ALREADY_REVERSED` | The payment was already reversed | Reload the payment |
| `PROVIDER_PAYMENT_LOCKED` | The payment was captured by a payment provider | Refund the session payment instead |
| `RECEIVED_PAYMENT_NOT_FOUND` | The payment does not exist, or you lack access to every site | Check the link and your site access |

See the [error code catalog](https://www.evtivity.com/api-reference/error-codes) for every code.

## Next Steps

- [Invoices](https://www.evtivity.com/docs/csms/invoices): find open and overdue invoices.
- [Finance Exports](https://www.evtivity.com/docs/csms/reports#finance-exports): export received payments and refunds.
- [Finance](https://www.evtivity.com/docs/csms/finance): how money reaches an invoice.
