Generated from https://www.evtivity.com/docs/csms/report-finance-exports. Do not edit.

# Finance Exports

The invoice, tax, payment and refund exports for your accounting software, with their permissions and filters.

The finance exports give your accounting staff the invoice and payment data of a period as plain lists to load into their accounting software. They follow the [Finance](https://www.evtivity.com/docs/csms/finance) pages. Pick them on the **Generate** tab like any other report type.

| Report Type | Contents | Needs | Formats | Filters |
|---|---|---|---|---|
| Invoices | Every invoice and credit note with its payment state, paid and outstanding amounts, and payment method | `invoices:read` | CSV, XLSX | Period Applies To, Invoice Status, Recipient Type, Payment Method |
| Outstanding Invoices | Invoices with money outstanding now, by due date, with the days past due | `invoices:read` | CSV, XLSX | Period Applies To, Recipient Type, Payment Method |
| Invoice Revenue | Net, tax, and gross invoiced, credited, and received per month or billing period, with a total row | `invoices:read` | CSV, XLSX | Group By |
| Invoice Tax | Net, tax, and gross per tax rate, credit notes subtracted, with a total row | `invoices:read` | CSV, XLSX | Period Applies To, Recipient Type |
| Invoice PDFs | A ZIP of the PDFs of the issued invoices and credit notes the filters select | `invoices:read` | ZIP | Period Applies To, Invoice Status, Recipient Type, Payment Method |
| Received Payments | Every recorded payment of the period with its assigned, unassigned, and refunded amounts and the invoices it pays | `payments:read` | CSV, XLSX | Payment Method |
| Refunds | Credit card refunds and refunds recorded on payments, oldest first | `payments:read` | CSV, XLSX | Refund Source |

Filters:

- **Period Applies To** - **Issue Date** (default) matches invoices issued in the report period. **Billing Period** matches fleet and fleet member invoices whose billing period overlaps it.
- **Group By** - **Month** or **Billing Period**. Without dates, Invoice Revenue covers the 12 months up to this month, and at most 60 months.
- **Payment Method** - invoices with an assigned payment of that method, or payments of that method.
- **Refund Source** - **Payment Provider** or **Recorded**.

Rules:

- Finance exports need access to every site. A user restricted to some sites does not see them.
- The lists show each row in its own currency without totals. Invoice Revenue and Invoice Tax count the company currency only.
- Invoice PDFs holds at most 2000 invoices and 100 MB of PDF data. Choose a shorter period when the filters select more. It cannot be scheduled, because the file is too large for email.
- A [Finance Manager](https://www.evtivity.com/docs/csms/finance#finance-manager-role) sees only the finance exports and the [Revenue report](https://www.evtivity.com/docs/csms/report-columns#revenue-report). Station and session reports and NEVI Compliance are not offered to it.
- The Invoices page **Export CSV** button queues an Invoices report with the page filters. See [Export the list](https://www.evtivity.com/docs/csms/invoices#export-the-list).
