Generated from https://www.evtivity.com/docs/csms/finance-cards. Do not edit.

# Finance Cards on the Dashboard

What each finance card and revenue card on the Dashboard counts, and who sees it.

The Dashboard shows a **Finance** block in the Live view for the Finance Manager only: users who hold the `invoices:read` permission, have access to every site and have no `dashboard:read` permission. Admins and operators do not see it and cannot add its panels with **Customize**. They use the [Invoices](https://www.evtivity.com/docs/csms/invoices) and [Payments](https://www.evtivity.com/docs/csms/payments) pages. Fleet users do not see it.

A Finance Manager with the `payments:read` permission also sees revenue cards above the **Invoiced** card, in rows that wrap to the screen. They follow the block's **Date Range** and count session revenue: charging sessions and reservation fees, less refunds, by the session start or fee charge. A session billed to a fleet counts on the day its invoice is paid. A later refund or credit note lowers the day of the session, so the figures of an earlier month can still change. Admins and operators see the financial row of the Dashboard instead (see [Dashboard](https://www.evtivity.com/docs/csms/dashboard-figures#stat-cards)). The other **Finance** cards count invoices and payments, so no figure shows twice.

| Card | Shows |
|---|---|
| Revenue (incl. tax) | What the sessions and reservation fees of the period cost, less refunds, tax included. It includes money a driver still owes, for example after a declined credit card. The card names that part, for example "$24.10 of it still owed (3 sessions)". Amounts without an answer from the payment provider are named apart, for example "$12.40 waiting for the payment provider (1 session)". |
| Revenue/Session | Average revenue of a completed session in the period |
| Transactions | Billed sessions and reservation fee charges in the period |
| Revenue (excl. tax) | Session revenue in the period without tax |
| Tax Collected | Tax included in the revenue of the period |
| Electricity Cost | Electricity cost of the billed sessions in the revenue, from the site electricity rates. A paid account session counts on its invoice payment date, with its revenue. |
| Profit | Revenue without tax minus the electricity cost. Sessions without an electricity cost, and unpaid account sessions until their invoice is paid, are left out. |
| Uncollected | Cost of the ended sessions of the period that nobody can be billed for. It is not part of revenue, tax or profit. See [Uncollected](https://www.evtivity.com/docs/csms/dashboard-figures#uncollected). |

The block has its own **Date Range** (default the last 30 days). **This Month** covers the first of the month up to today, **Last Month** the whole month before. All amounts are in the company currency. They include tax, except **Revenue (excl. tax)**, **Electricity Cost** and **Profit**. Invoices and payments in another currency are left out of the figures. The **Received** card says how many payments that are.

| Card | Shows | Period |
|---|---|---|
| Invoiced | Invoices minus credit notes issued in the period, with the change against the period of the same length before it | Chosen period |
| Received | Money recorded as received in the period, less refunds made in the period, with the change against the previous period. A credit card payment counts on the day an invoice takes it. Credit card money without an invoice is not in this figure. | Chosen period |
| Outstanding | What open invoices still owe now, and how many are open. **Not yet invoiced** names the ended fleet sessions on no invoice and their cost, before a fleet discount. | All periods |
| Overdue | What invoices past their due date still owe now, and how many. A **Needs Action** badge shows while any invoice is overdue. | All periods |
| Invoices Issued | Invoices issued in the period. Credit notes are not counted. | Chosen period |
| Partially Paid | Partly paid invoices not yet past their due date, and what they still owe | All periods |
| Credit Notes | Credit notes issued in the period and their total | Chosen period |
| Refunds | Credit card refunds that went through and refunds recorded on payments. Needs `payments:read`. | Chosen period |
| Invoiced and Received by Month | Invoiced and received money in each of the last 12 months | Last 12 months |
| Outstanding by Age | Open amounts by days past the due date: **Not Yet Due**, **1 to 30 Days**, **31 to 60 Days**, **61 to 90 Days**, **Over 90 Days**. **Owe the Most** lists the customers with the largest open amounts. | All periods |
| Overdue Invoices | The five invoices longest past their due date, with the days overdue and the amount outstanding. An invoice less than one full day late reads "Overdue since today". | All periods |
| Payments to Assign | Recorded payments that still hold money to assign, newest first, with the total. Needs `payments:read`. | All periods |

Each stat card is one link to the matching filtered list on the Invoices or Payments page: click anywhere on the card. A small arrow in its corner marks the link. For example, **Overdue** opens the invoices in payment state **Overdue**, and **Payments to Assign** opens the payments with money to assign. Click a row of **Overdue Invoices** to open the invoice, or a row of **Payments to Assign** to open the payment.

The stat cards keep their fixed place. **Invoiced and Received by Month**, **Outstanding by Age**, **Overdue Invoices** and **Payments to Assign** are panels of the Live layout: you can move or hide them with **Customize**, like the other panels. See [Customize the Live Dashboard](https://www.evtivity.com/docs/csms/dashboard-customize).

The Historical and Trend views do not show the finance cards.

## Example: One Session, Three Figures

A fleet session on March 28 costs 11.90 with 19% tax. You invoice it on April 1, and the fleet pays on April 20.

1. From March 28 it is in **Not yet invoiced** under **Outstanding**.
2. On April 1 it moves to **Invoiced** and **Outstanding**.
3. On April 20 it counts in **Received**. **Revenue (incl. tax)** counts 11.90, **Tax Collected** 1.90 and **Revenue (excl. tax)** 10.00 on that day. Its electricity cost counts on the same day.

The March revenue of the session is 0.00, because the fleet paid in April.
