Generated from https://www.evtivity.com/docs/csms/finance-cards. Do not edit.

# Finance Cards on the Dashboard

What each finance card and revenue card on the Dashboard counts, and who sees it.

The Dashboard shows a **Finance** block in the Live view for the Finance Manager only: users who hold the `invoices:read` permission, have access to every site and have no `dashboard:read` permission. Admins and operators do not see it and cannot add its panels with **Customize**. They use the [Invoices](https://www.evtivity.com/docs/csms/invoices) and [Payments](https://www.evtivity.com/docs/csms/payments) pages. Fleet users do not see it.

A Finance Manager with the `payments:read` permission also sees revenue cards above the **Invoiced** card, in rows that wrap to the screen. They follow the block's **Date Range** and count session revenue: charging sessions and reservation fees, less refunds, by the session start or fee charge. Admins and operators see the financial row of the Dashboard instead (see [Dashboard](https://www.evtivity.com/docs/csms/dashboard-figures#stat-cards)). The other **Finance** cards count invoices and payments, so no figure shows twice.

| Card | Shows |
|---|---|
| Revenue (incl. tax) | Session revenue in the period, tax included |
| Revenue/Session | Average revenue of a completed session in the period |
| Transactions | Billed sessions and reservation fee charges in the period |
| Revenue (excl. tax) | Session revenue in the period without tax |
| Tax Collected | Tax included in the revenue of the period |
| Electricity Cost | Electricity cost of the billed sessions in the revenue, from the site electricity rates. A paid account session counts on its invoice payment date, with its revenue. |
| Profit | Revenue without tax minus the electricity cost. Sessions without an electricity cost, and unpaid account sessions until their invoice is paid, are left out. |

The block has its own **Date Range** (default the last 30 days). All amounts are in the company currency. They include tax, except **Revenue (excl. tax)**, **Electricity Cost** and **Profit**. Invoices and payments in another currency are left out of the figures.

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

The stat cards keep their fixed place. **Revenue by Month**, **Outstanding by Age**, **Overdue Invoices** and **Payments to Assign** are panels of the Live layout: you can move or hide them with **Customize**, like the other panels. See [Customize the Live Dashboard](https://www.evtivity.com/docs/csms/dashboard-customize).

The Historical and Trend views do not show the finance cards.
