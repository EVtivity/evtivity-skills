Generated from https://www.evtivity.com/docs/csms/finance. Do not edit.

# Finance

Track invoices and payments in the CSMS, see the financial position on the Dashboard, and give accounting staff the Finance Manager role.

## Overview

This page explains how EVtivity tracks money owed and money received, and where your accounting staff find it. Read it before you use the [Invoices](https://www.evtivity.com/docs/csms/invoices) and [Payments](https://www.evtivity.com/docs/csms/payments) pages.

Finance in the CSMS covers four things:

- **Dashboard** - for a Finance Manager, the finance cards show what you invoiced and received in a period, what is still owed, and what is overdue. See [Finance Cards on the Dashboard](#finance-cards-on-the-dashboard).
- **Invoices** - one list of every driver, fleet and fleet member invoice and every credit note, with its payment state and the amount still owed. See [Invoices](https://www.evtivity.com/docs/csms/invoices).
- **Payments** - every payment in one list: payments you record, credit card payments of sessions and reservations, and refunds. See [Payments](https://www.evtivity.com/docs/csms/payments).
- **Reports** - finance exports as CSV, Excel or a ZIP of invoice PDFs. See [Finance Exports](https://www.evtivity.com/docs/csms/reports#finance-exports).

The finance pages work with or without a payment provider. Money that arrives by bank transfer, cash or direct debit is recorded by hand. Credit card payments a payment provider captured are recorded by EVtivity.

EVtivity does not replace your bookkeeping system. The exports are plain lists that you map into your own accounting software.

![Finance cards on the Dashboard](https://www.evtivity.com/screenshots/csms/dashboard-finance.png)

## Who Uses It

| Reader | Goal | Start here |
|---|---|---|
| Accounting staff | Record incoming money, follow up overdue invoices, export the period | [Payments](https://www.evtivity.com/docs/csms/payments), [Invoices](https://www.evtivity.com/docs/csms/invoices) |
| Operator admin | Give accounting staff access without access to stations or settings | [Finance Manager Role](#finance-manager-role) |
| Manager | See the financial position at a glance | [Finance Cards on the Dashboard](#finance-cards-on-the-dashboard) |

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

The due date is the issue date plus **Payment Terms (days)** under **Settings** > **Payment** > **Invoices** (default 30 days). A fleet invoice uses the payment terms of its fleet when the fleet has its own. See [Invoices settings](https://www.evtivity.com/docs/csms/settings#invoices).

Drivers keep seeing their invoices in the portal and the mobile app as issued or paid.

## How Money Reaches an Invoice

Money reaches an invoice in three ways:

1. **Credit card payment** - when every session on an invoice was already charged to the driver's card or prepaid balance, the invoice is created paid. EVtivity records one payment of method **Payment Provider** for it.
2. **Recorded payment** - you record money that arrived and assign it to one or more invoices. See [Record a Payment](https://www.evtivity.com/docs/csms/payments#record-a-payment).
3. **Mark Paid** - a shortcut on the invoice that records one **Bank Transfer** payment of the outstanding amount. See [Mark an Invoice Paid](https://www.evtivity.com/docs/csms/invoices#mark-an-invoice-paid).

### Worked example

A fleet invoice totals 1,190.00 EUR (1,000.00 net plus 19% tax of 190.00). It is due on March 31.

1. On March 10 a bank transfer of 500.00 arrives. You record it and assign 500.00 to the invoice. Outstanding: 1,190.00 - 500.00 = 690.00. Payment state: **Partially Paid**.
2. On April 2 nothing more has arrived. Payment state: **Overdue**, with 690.00 outstanding.
3. On April 5 a transfer of 800.00 arrives. You assign 690.00 to the invoice. Outstanding: 0.00. Payment state: **Paid**.
4. The payment keeps 800.00 - 690.00 = 110.00 as money to assign. Assign it to the fleet's next invoice, or record a refund when you pay it back.

### Corrections

- An issued invoice never changes. To correct it, issue a credit note. See [Issue a Credit Note](https://www.evtivity.com/docs/csms/invoices#issue-a-credit-note).
- A credit note releases every payment assigned to the invoice. Recorded money becomes money to assign on its payments. Credit card money stays held for the new invoice of the same sessions.
- A payment entered by mistake is reversed with a reason, never deleted. See [Reverse a Payment](https://www.evtivity.com/docs/csms/payments#reverse-a-payment).
- Every finance action is recorded in the audit trail with who did it, when, what was done, the invoice or payment, and the values before and after. See [Audit Logs](https://www.evtivity.com/docs/guides/audit-logs).

## Finance Cards on the Dashboard

The Dashboard shows a **Finance** block in the Live view for the Finance Manager only: users who hold the `invoices:read` permission, have access to every site and have no `dashboard:read` permission. Admins and operators do not see it and cannot add its panels with **Customize**. They use the [Invoices](https://www.evtivity.com/docs/csms/invoices) and [Payments](https://www.evtivity.com/docs/csms/payments) pages. Fleet users do not see it.

A Finance Manager with the `payments:read` permission also sees twelve revenue cards above the **Invoiced** card, in two rows of six (they wrap on smaller screens). They follow the block's **Date Range** and count session revenue: charging sessions and reservation fees, less refunds, by the session start or fee charge. Admins and operators see the financial row of the Dashboard instead (see [Dashboard](https://www.evtivity.com/docs/csms/dashboard#stat-cards)). The other **Finance** cards count invoices and payments, so no figure shows twice.

| Card | Shows |
|---|---|
| Revenue (incl. tax) | Session revenue in the period, tax included |
| Revenue per Day (incl. tax) | That revenue divided by the number of days in the period |
| Revenue/Session | Average revenue of a completed session in the period |
| Transactions | Billed sessions and reservation fee charges in the period |
| Revenue (excl. tax) | Session revenue in the period without tax |
| Revenue per Day (excl. tax) | That revenue divided by the number of days |
| Tax Collected | Tax included in the revenue of the period |
| Tax per Day | That tax divided by the number of days |
| Electricity Cost | Electricity cost of the sessions started in the period, from the site electricity rates |
| Electricity Cost per Day | That cost divided by the number of days |
| Profit | Revenue without tax minus the electricity cost. Sessions without an electricity cost, and unpaid account sessions until their invoice is paid, are left out. |
| Profit per Day | That profit divided by the number of days |

The block has its own **Date Range** (default the last 30 days). All amounts are in the company currency and include tax. Invoices and payments in another currency are left out of the figures.

| Card | Shows | Period |
|---|---|---|
| Invoiced | Invoices minus credit notes issued in the period, with the change against the period of the same length before it | Chosen period |
| Received | Money that arrived in the period, less refunds of money to assign, with the change against the previous period | Chosen period |
| Outstanding | What open invoices still owe now, and how many are open | All periods |
| Overdue | What invoices past their due date still owe now, and how many. A **Needs Action** badge shows while any invoice is overdue. | All periods |
| Invoices Issued | Invoices issued in the period. Credit notes are not counted. | Chosen period |
| Partially Paid | Partly paid invoices not yet past their due date, and what they still owe | All periods |
| Credit Notes | Credit notes issued in the period and their total | Chosen period |
| Refunds | Credit card refunds that went through and refunds recorded on payments. Needs `payments:read`. | Chosen period |
| Revenue by Month | Invoiced and received money in each of the last 12 months | Last 12 months |
| Outstanding by Age | Open amounts by days past the due date: **Not Yet Due**, **1 to 30 Days**, **31 to 60 Days**, **61 to 90 Days**, **Over 90 Days** | All periods |
| Overdue Invoices | The five invoices longest past their due date, with the days overdue and the amount outstanding | All periods |
| Payments to Assign | Recorded payments that still hold money to assign, newest first, with the total. Needs `payments:read`. | All periods |

Each stat card is one link to the matching filtered list on the Invoices or Payments page: click anywhere on the card. A small arrow in its corner marks the link. For example, **Overdue** opens the invoices in payment state **Overdue**, and **Payments to Assign** opens the payments with money to assign. Click a row of **Overdue Invoices** to open the invoice, or a row of **Payments to Assign** to open the payment.

The stat cards keep their fixed place. **Revenue by Month**, **Outstanding by Age**, **Overdue Invoices** and **Payments to Assign** are panels of the Live layout: you can move or hide them with **Customize**, like the other panels. See [Customize the Live Dashboard](https://www.evtivity.com/docs/csms/dashboard#customize-the-live-dashboard).

The Historical and Trend views do not show the finance cards.

## Finance Manager Role

**Finance Manager** is a built-in role for accounting staff. A Finance Manager signs in to the CSMS like every other user and sees only the finance pages and the records an invoice refers to. It has no **Sites** or **Stations** pages and no access to station details or Station Units, starting or stopping sessions, Load Management, tariffs, RFID cards, drivers' saved credit cards, driver or fleet memberships, settings, or user accounts and permissions.

The role always covers every site, because invoices and payments span the whole network. See [Users](https://www.evtivity.com/docs/csms/users#finance-manager) to create a Finance Manager and for its permissions.

A Finance Manager sees these sidebar entries:

| Entry | Access |
|---|---|
| Dashboard | The revenue cards and the finance cards |
| Sessions | Read only, to see the sessions an invoice bills |
| Drivers | Read only, to see who an invoice belongs to |
| Fleets | Read only, the fleet billing details (while fleets are on) |
| Invoices | Every invoice and credit note, with the payment actions |
| Payments | Every payment, with recording, assigning and refunds |
| Reports | The finance exports only |
| Audit | The audit trail, read only |

The sidebar has no **Sites** or **Stations** entry. A Finance Manager can still pick a site or a station in the filters and pickers of these pages, for example the site filter on **Sessions**. The search shows basic information only: for a site, its ID, name, and full address, and for a station, its station ID, model, online status, and site name. The role holds `sites:search` and `stations:search` for this, not `sites:read` or `stations:read`. See [Site and Station Search](https://www.evtivity.com/docs/csms/users#site-and-station-search).

## Notes

- The Invoices and Payments pages, the finance cards and the finance exports need access to every site. A user restricted to some sites does not see them.
- Each invoice and payment shows in its own currency. Totals and the Dashboard count the company currency only, set in **Currency** under [Company Info](https://www.evtivity.com/docs/csms/settings#company-info).
- The AI assistant can read payments but never records, assigns, reverses or refunds money.

## Next Steps

- [Invoices](https://www.evtivity.com/docs/csms/invoices): find an invoice, record a payment and correct an invoice.
- [Payments](https://www.evtivity.com/docs/csms/payments): record and assign incoming money.
- [Users](https://www.evtivity.com/docs/csms/users#finance-manager): create a Finance Manager.
