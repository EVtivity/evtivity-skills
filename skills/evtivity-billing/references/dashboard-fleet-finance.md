Generated from https://www.evtivity.com/docs/csms/dashboard-fleet-finance. Do not edit.

# Fleet and Finance Dashboards

What a fleet user and a Finance Manager see on the Live dashboard.

A fleet user and a Finance Manager get their own cards and charts in Live mode. Other users do not see them.

## Fleets

While **Enable Fleet** is on (see [Fleet](https://www.evtivity.com/docs/csms/settings-integrations#fleet)), a [fleet user](https://www.evtivity.com/docs/csms/fleet-users) sees the fleet cards on its Live dashboard. The fleet search in the **Fleets** section header picks one of its fleets. Clear it to see all of them. The date range next to it applies to every fleet card and chart. On a phone, the search and the date range stack under the heading.

| Card | Shows |
| --- | --- |
| Fleet Sessions | Sessions billed to the fleets that started in the date range. The invoice and the monthly limits go by the month a session ends in. |
| Fleet Energy | Energy delivered by those sessions. |
| Fleet Cost | Cost of those sessions in the company currency. Needs `payments:read`. |
| Credit Limit Used | For all fleets, the fleet closest to its credit limit: what it owes now (unbilled, invoiced and running sessions) as a share of its limit, with the fleet named under the value. With one fleet picked, that fleet's own share. Needs `payments:read`. |

A fleet user sees the sessions billed to its fleets, at every site.

Other users get no fleet cards, no fleet search and no fleet charts, even with the `fleets:read` permission. This includes admins, operators and the Finance Manager. They use the [Fleets](https://www.evtivity.com/docs/csms/fleets) pages, and a fleet chart in a layout saved earlier does not show. A fleet user sees four fleet charts by default, for the fleet and date range picked above the cards: **Fleet Energy per Day**, **Fleet Sessions per Day**, **Fleet Cost per Day** (with `payments:read`) and **Latest Fleet Invoices** (the newest fleet invoices and credit notes, with `payments:read` and `invoices:read`). Like the other panels, they can be moved or hidden in [customize mode](https://www.evtivity.com/docs/csms/dashboard-customize). While **Enable Fleet** is off, no fleet card or chart shows.

A fleet user with `sessions:read` also sees the **Charging Sessions** card: the newest sessions billed to its fleets, 20 a page, for the fleet picked above the cards. Costs show only with `payments:read`. Click a session to see its details.

## Finance

The **Finance** block shows in Live mode to a [Finance Manager](https://www.evtivity.com/docs/csms/finance-manager): a user with the `invoices:read` permission and access to all sites who has no `dashboard:read` permission. Admins and operators do not see it and cannot add its panels with **Customize**. They use the [Invoices](https://www.evtivity.com/docs/csms/invoices) and [Payments](https://www.evtivity.com/docs/csms/payments) pages. Fleet users do not see it.

- The **Finance** section header holds its own date range for the stat cards.
- With `payments:read`, eight revenue cards sit above the **Invoiced** card, in rows that wrap to the screen: revenue with and without tax, revenue per session, transactions, tax collected, electricity cost, profit and uncollected, all totals for the date range.
- The stat cards show invoiced and received money for the date range, and the outstanding and overdue amounts. Each card is one link: click anywhere on it to open the matching filtered list of invoices or payments. A small arrow in its corner marks the link.
- The **Invoiced and Received by Month**, **Outstanding by Age**, **Overdue Invoices** and **Payments to Assign** panels show by default. Like the other panels, you can move or hide them in [customize mode](https://www.evtivity.com/docs/csms/dashboard-customize).

A Finance Manager sees this block and no charging cards or charts. It never sees the financial row of admins and operators. No figure shows twice: the revenue cards count session revenue, and the other **Finance** cards count invoices and payments. See [Finance Cards on the Dashboard](https://www.evtivity.com/docs/csms/finance-cards) for each card.
