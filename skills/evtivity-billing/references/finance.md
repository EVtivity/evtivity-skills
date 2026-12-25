Generated from https://www.evtivity.com/docs/csms/finance. Do not edit.

# Finance

Track invoices and payments in the CSMS, see the financial position on the Dashboard, and give accounting staff the Finance Manager role.

This page explains how EVtivity tracks money owed and money received, and where your accounting staff find it. Read it before you use the [Invoices](https://www.evtivity.com/docs/csms/invoices) and [Payments](https://www.evtivity.com/docs/csms/payments) pages.

Finance in the CSMS covers:

- **Dashboard** - for a Finance Manager, the finance cards show what you invoiced and received in a period, what is still owed, and what is overdue. See [Finance Cards on the Dashboard](https://www.evtivity.com/docs/csms/finance-cards).
- **Invoices** - one list of every driver, fleet and fleet member invoice and every credit note, with its payment state and the amount still owed. See [Invoices](https://www.evtivity.com/docs/csms/invoices).
- **Payments** - every payment in one list: payments you record, credit card payments of sessions and reservations, and refunds. See [Payments](https://www.evtivity.com/docs/csms/payments).
- **Reports** - finance exports as CSV, Excel or a ZIP of invoice PDFs. See [Finance Exports](https://www.evtivity.com/docs/csms/report-finance-exports).

The finance pages work with or without a payment provider. Money that arrives by bank transfer, cash or direct debit is recorded by hand. Credit card payments a payment provider captured are recorded by EVtivity.

EVtivity does not replace your bookkeeping system. The exports are plain lists that you map into your own accounting software.

![Finance cards on the Dashboard](https://www.evtivity.com/screenshots/csms/dashboard-finance.png)

## In This Section

- [Finance Cards on the Dashboard](https://www.evtivity.com/docs/csms/finance-cards): What each finance card and revenue card on the Dashboard counts, and who sees it.

## Who Uses It

| Reader | Goal | Start here |
|---|---|---|
| Accounting staff | Record incoming money, follow up overdue invoices, export the period | [Payments](https://www.evtivity.com/docs/csms/payments), [Invoices](https://www.evtivity.com/docs/csms/invoices) |
| Operator admin | Give accounting staff access without access to stations or settings | [Finance Manager Role](#finance-manager-role) |
| Manager | See the financial position at a glance | [Finance Cards on the Dashboard](https://www.evtivity.com/docs/csms/finance-cards) |

## Terms

| Term | Meaning |
|---|---|
| Invoice | A driver, fleet or fleet member invoice. An issued invoice never changes. |
| Credit note | A document that cancels an invoice in full. It serves as the cancellation invoice. |
| Recorded payment | Money that arrived, with its amount, currency, date, method and reference. |
| Assign | To apply part or all of a recorded payment to an invoice. The CSMS calls one assigned part an allocation. |
| Outstanding | What an issued invoice still owes: its total minus the money assigned to it. |
| Money to assign | The part of a recorded payment not yet assigned to an invoice and not refunded. An overpayment leaves money to assign. |
| Release | To take an allocation back from an invoice. The money returns to its payment, and the invoice owes it again. |
| Reverse | To cancel a payment recorded by mistake. Its allocations are released and the payment no longer counts anywhere. |
| Refund | Money of a payment paid back outside EVtivity, recorded on the payment. |

## Payment States

Every issued invoice has a payment state. EVtivity works it out from the invoice total, the money assigned to it and its due date:

| Payment State | When |
|---|---|
| Unpaid | Nothing is assigned yet and the due date has not passed. |
| Partially Paid | Part of the total is assigned and the due date has not passed. |
| Paid | The assigned money equals the total. The invoice status moves to **Paid**. |
| Overdue | Money is still outstanding after the due date, whether or not part is paid. |

Drafts, void invoices, credited invoices and credit notes have no payment state. An invoice without a due date is never overdue.

The due date is the issue date plus **Payment Terms (days)** under **Settings** > **Payment** > **Invoices** (default 30 days). A fleet invoice uses the payment terms of its fleet when the fleet has its own. See [Invoices settings](https://www.evtivity.com/docs/csms/settings-invoices#invoices).

Drivers keep seeing their invoices in the portal and the mobile app as issued or paid.

## How Money Reaches an Invoice

Money reaches an invoice in three ways:

1. **Credit card payment** - when every session on an invoice was already charged to the driver's credit card or prepaid balance, the invoice is created paid. EVtivity records one payment of method **Payment Provider** for it.
2. **Recorded payment** - you record money that arrived and assign it to one or more invoices. See [Record a Payment](https://www.evtivity.com/docs/csms/payment-record).
3. **Mark Paid** - a shortcut on the invoice that records one **Bank Transfer** payment of the outstanding amount. See [Mark an Invoice Paid](https://www.evtivity.com/docs/csms/invoice-payment#mark-an-invoice-paid).

### Worked Example

A fleet invoice totals 1,190.00 EUR (1,000.00 net plus 19% tax of 190.00). It is due on March 31.

1. On March 10 a bank transfer of 500.00 arrives. You record it and assign 500.00 to the invoice. Outstanding: 1,190.00 - 500.00 = 690.00. Payment state: **Partially Paid**.
2. On April 2 nothing more has arrived. Payment state: **Overdue**, with 690.00 outstanding.
3. On April 5 a transfer of 800.00 arrives. You assign 690.00 to the invoice. Outstanding: 0.00. Payment state: **Paid**.
4. The payment keeps 800.00 - 690.00 = 110.00 as money to assign. Assign it to the fleet's next invoice, or record a refund when you pay it back.

### Corrections

- An issued invoice never changes. To correct it, issue a credit note. See [Issue a Credit Note](https://www.evtivity.com/docs/csms/invoice-credit-note).
- A credit note releases every payment assigned to the invoice. Recorded money becomes money to assign on its payments. Credit card money stays held for the new invoice of the same sessions.
- A payment entered by mistake is reversed with a reason, never deleted. See [Reverse a Payment](https://www.evtivity.com/docs/csms/payment-refund#reverse-a-payment).
- Every finance action is recorded in the audit trail with who did it, when, what was done, the invoice or payment, and the values before and after. See [Audit Logs](https://www.evtivity.com/docs/csms/audit-logs).

## Finance Manager Role

**Finance Manager** is a built-in role for accounting staff. A Finance Manager signs in to the CSMS like every other user and sees only the finance pages and the records an invoice refers to. It has no **Sites** or **Stations** pages and no access to:

- Station details or Station Units.
- Starting or stopping sessions.
- Load Management and tariffs.
- RFID cards and drivers' saved credit cards.
- Driver or fleet memberships.
- Settings, user accounts and permissions.

The role always covers every site, because invoices and payments span the whole network. See [Finance Manager](https://www.evtivity.com/docs/csms/finance-manager) to create a Finance Manager and for its permissions.

A Finance Manager sees these sidebar entries:

| Entry | Access |
|---|---|
| Dashboard | The revenue cards and the finance cards |
| Sessions | Read only, to see the sessions an invoice bills |
| Drivers | Read only, to see who an invoice belongs to |
| Fleets | Read only, the fleet billing details (while fleets are on) |
| Invoices | Every invoice and credit note, with the payment actions |
| Payments | Every payment, with recording, assigning and refunds |
| Reports | The finance exports and the Revenue report |
| Audit | The audit trail, read only |

The sidebar has no **Sites** or **Stations** entry. A Finance Manager can still pick a site or a station in the filters and pickers of these pages, for example the site filter on **Sessions**. The search shows basic information only: for a site, its ID, name, and full address, and for a station, its station ID, model, online status, and site name. The role holds `sites:search` and `stations:search` for this, not `sites:read` or `stations:read`. See [Site and Station Search](https://www.evtivity.com/docs/csms/user-permissions#site-and-station-search).

## Notes

- The Invoices and Payments pages, the finance cards and the finance exports need access to every site. A user restricted to some sites does not see them.
- Each invoice and payment shows in its own currency. Totals and the Dashboard count the company currency only, set in **Currency** under [Company Info](https://www.evtivity.com/docs/csms/settings-company).
- The AI assistant can read payments but never records, assigns, reverses or refunds money.

## Next Steps

- [Invoices](https://www.evtivity.com/docs/csms/invoices): find an invoice, record a payment and correct an invoice.
- [Payments](https://www.evtivity.com/docs/csms/payments): record and assign incoming money.
- [Finance Manager](https://www.evtivity.com/docs/csms/finance-manager): create a Finance Manager.
