Generated from https://www.evtivity.com/docs/csms/payment-list. Do not edit.

# Payments List and Payment Page

The columns, filters, statuses, methods and error codes of payments.

## The Payments List

Each row is one payment or refund, in its own currency. The list shows no totals, because rows can be in different currencies.

| Column | Shows |
|---|---|
| Date | When the money arrived or was paid back. The day of a recorded payment or refund is a day of the company time zone. |
| Source | **Recorded**, **Credit Card**, **Prepaid** or **Refund** |
| Payer | The driver or fleet that paid, when known |
| Amount | The amount. A refund shows as a negative amount. |
| Method | The payment method, or the payment provider of a credit card payment |
| Status | The state of the payment (see below). **Still owed** and an amount show when a driver has not paid the whole session. **Waiting for the payment provider** and an amount show while the provider has not answered. A payment that needs a person shows the reason below its status. |
| Reference | The bank or provider reference |

Click a row to open it. A recorded payment opens its own page. A credit card or prepaid balance payment opens its session or reservation. One that needs attention opens the **Payment** tab of its session. A refund opens its payment, session or invoice. A row stays plain text when you lack the permission to open its target.

A credit card payment that paid an invoice shows once. Check **Show credit card payments assigned to invoices** to also see the entry **Assigned to Invoice** that assigns it to its invoice.

### Search and Filters

The search field matches the payer name or the reference.

| Filter | Finds |
|---|---|
| Source | **Recorded**, **Credit Card Payments**, **Prepaid Balance Payments** or **Refunds** |
| Method | Payments of that method |
| Status | Payments in that status. The choices follow the chosen source. |
| From, To | Payments in these days, in the company time zone |
| Only Money to Assign | Recorded payments that still hold money to assign to invoices |
| Only Payments That Need Attention | Credit card payments that wait for your decision, such as an open hold or a refused payment. See [Payments That Need Attention](https://www.evtivity.com/docs/csms/payments-need-attention). |
| Show credit card payments assigned to invoices | Also the entries that assign a credit card payment to its invoice |

The filters stay in the page address. The **Received**, **Refunds** and **Payments to Assign** cards on the [Dashboard](https://www.evtivity.com/docs/csms/finance-cards) open this page with their filters set.

### Statuses of a Recorded Payment

| Status | Meaning |
|---|---|
| Unassigned | No money of the payment is assigned yet |
| Partly Assigned | Part of the payment is assigned and money to assign is left |
| Assigned | The whole payment is assigned to invoices |
| Refunded | The money left was paid back, and nothing is left to assign |
| Reversed | The payment was reversed and no longer counts |
| Held for Re-billing | Credit card money whose invoice was credited, held for the new invoice of the same sessions |

Credit card payments show their provider status: **Pending**, **Pre-authorized**, **Captured**, **Partially Refunded**, **Refunded**, **Failed** or **Cancelled**. Refunds show **Pending**, **Succeeded** or **Failed**.

### Payment Methods

| Method | Use for |
|---|---|
| Bank Transfer | A transfer to your bank account |
| Cash | Cash paid at your office |
| Direct Debit | Money you collected by direct debit |
| Credit Card (Outside EVtivity) | A credit card payment taken on a terminal or service outside EVtivity |
| Other | Anything else |
| Prepaid Balance | Set by EVtivity for a session paid from the balance of a prepaid RFID card. You cannot pick it. |
| Payment Provider | Set by EVtivity for a credit card payment that paid an invoice. You cannot pick it. |

## Payment Detail

The payment page shows the payment amount in its title and these tabs:

- **Details** - **Amount**, **Assigned**, **Refunded**, **To Assign**, **Payment Date**, **Payment Method**, **Reference**, **Payer**, **Note** and **Recorded At**.
- **Allocations** - the invoices the payment is assigned to, active and released, with the date, status, release reason and amount. Click a row to open the invoice.
- **Refunds** - every refund of the payment, each with its **Refund Date**, **Refund Reference**, **Recorded By** and amount. The tab shows once a refund is recorded.
- **History** - every change to the payment, with who made it and when, and the amounts before and after. It needs `audit:read`.

![Payment page with the amounts and the Assign to Invoice, Record Refund and Reverse Payment buttons](https://www.evtivity.com/screenshots/csms/payment-detail.png)

The header holds **Assign to Invoice**, **Record Refund** and **Reverse Payment**. They show only for recorded payments you may change. Use the arrows next to the title to move to the previous or next payment.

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
