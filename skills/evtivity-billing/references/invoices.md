Generated from https://www.evtivity.com/docs/csms/invoices. Do not edit.

# Invoices

Find every invoice and credit note, see what each still owes, record payments, and correct invoices with credit notes.

The **Invoices** page lists every driver, fleet and fleet member invoice and every credit note in one place. Use it to find an invoice, see its payment state and outstanding amount, record a payment, and correct it with a credit note. For the terms used on this page, see [Finance](https://www.evtivity.com/docs/csms/finance#terms).

Open it from **Invoices** in the sidebar.

![Invoices page with the filters and the recipient, dates and amounts of each invoice](https://www.evtivity.com/screenshots/csms/invoices-list.png)

## In This Section

- [Record the Payment of an Invoice](https://www.evtivity.com/docs/csms/invoice-payment): Record a full or partial payment on an invoice, or mark the invoice paid.
- [Issue a Credit Note](https://www.evtivity.com/docs/csms/invoice-credit-note): Cancel an issued invoice with a credit note, and see what happens to its payments.

## Before You Start

- The page needs the `invoices:read` permission and access to every site.
- Recording a payment and **Mark Paid** also need `payments:write`.
- **Issue Credit Note** needs `creditNotes:write`.
- **Send**, **Resend** and **Void Invoice** need `invoices:write`.
- **Export CSV** needs `reports:write`.

The [Finance Manager](https://www.evtivity.com/docs/csms/finance#finance-manager-role) role holds all of these.

## Find an Invoice

### Columns

| Column | Shows |
|---|---|
| Invoice # | The invoice or credit note number. Click a row to open the invoice. |
| Issued | The issue date |
| Recipient | The name on the invoice: the bill-to name, else the fleet or driver name. The driver or fleet shows under it when it has another name. |
| Gross | The total with tax |
| Outstanding | What the invoice still owes |
| Payment State | **Unpaid**, **Partially Paid**, **Paid** or **Overdue**. See [Payment States](https://www.evtivity.com/docs/csms/finance#payment-states). |
| Due | The due date |
| Billing Period | The period a fleet or fleet member invoice bills. Driver invoices have none. |
| Net | The total before tax |
| Tax | The tax total |
| Payment Method | The method of the payments assigned to it, or **Mixed** when they differ |
| Status | **Draft**, **Issued**, **Paid**, **Void** or **Credited** |

Click a column header to sort by it. Click it again to reverse the order.

### Search and Filters

The search field matches the start of an invoice number or part of the recipient, driver or fleet name.

| Filter | Finds |
|---|---|
| Payment State | Invoices in that payment state |
| Recipient | **Driver**, **Fleet** or **Fleet Member** invoices |
| Payment Method | Invoices with an assigned payment of that method |
| Status | Invoices of that status |
| Type | Invoices or credit notes |
| Issued From, Issued To | Invoices issued in these days |
| Due From, Due To | Invoices due in these days |
| Billing Period From, Billing Period To | Fleet and fleet member invoices whose billing period overlaps these days |

The filters and the search stay in the page address, so a reload, the browser Back button and a shared link keep them. The finance cards on the [Dashboard](https://www.evtivity.com/docs/csms/finance-cards) open this page with their filters set.

### Export the List

1. Set the filters you need.
2. Click **Export CSV**.
3. Click **Open Reports** in the message, or open **Reports** > **Generated Reports**, and download the file when it is ready.

The export is an Invoices report. It applies the issue dates or billing period, the status, the recipient and the payment method. It does not apply the search, payment state, type or due date filters, and the message says so when one of them is set. For more export types, see [Finance Exports](https://www.evtivity.com/docs/csms/report-finance-exports).

## Invoice Detail

Click an invoice to open it. The header shows its number, its status and its payment state, with the actions you are allowed to use.

![Invoice detail with payments](https://www.evtivity.com/screenshots/csms/invoice-detail-payments.png)

| Action | What it does | Shows when |
|---|---|---|
| Print | Prints the invoice PDF | Always |
| Download | Saves the invoice PDF. The button reads **Download PDF (No E-Invoice)** when the invoice has an e-invoice, which you download in the **E-Invoice** card. | Always |
| Send or Resend | Emails the invoice. The button reads **Send** until the invoice was emailed once, then **Resend**. | Driver and fleet invoices, with `invoices:write` |
| Record Payment | Records money for this invoice. See [Record a payment for an invoice](https://www.evtivity.com/docs/csms/invoice-payment#record-a-payment-for-an-invoice). | Issued invoices with an amount outstanding |
| Mark Paid | Records the outstanding amount as one bank transfer. See [Mark an invoice paid](https://www.evtivity.com/docs/csms/invoice-payment#mark-an-invoice-paid). | Issued invoices |
| Issue Credit Note | Cancels the invoice in full. See [Issue a credit note](https://www.evtivity.com/docs/csms/invoice-credit-note). | Issued and paid invoices |
| Void Invoice | Marks a draft void | Drafts |

The page has these cards:

- The first card, titled with the invoice number, shows the recipient, driver or fleet, billing period, issue and due dates, the currency, the outstanding amount and the paid date.
- **Payments** - the money assigned to the invoice: payment date, method, reference, amount and whether each allocation is **Assigned**, **Released** or **Reversed**. Click a row to open the payment. It needs `payments:read` and does not show on credit notes.
- **Line Items** and **Tax Summary** - the billed lines and the tax per rate. See [Drivers](https://www.evtivity.com/docs/csms/driver-invoices) for how invoices bill sessions and tax.
- **Billed Sessions** - the charging session of each line with its station, start, energy and net amount. Click a session to open it. It needs `sessions:read`.
- **Refunds** - the credit card refunds of the sessions and fees on this invoice, each with a link to where it was made. The invoice keeps its amounts. It needs `payments:read` and shows once there is a refund.
- **E-Invoice** - the electronic invoice file, or the reason why the invoice has none.
- **History** - every change to the invoice, with who made it and when. It needs `audit:read`.

Use the arrows next to the title to move to the previous or next invoice.

## Notes

- Only a draft invoice can be voided. EVtivity creates no drafts, so correct every issued invoice with a credit note.
- A fleet user sees only its own fleet invoices, on its fleet's **Billing** tab. It never sees the Invoices page or the payments of an invoice.
- The driver Invoices tab and the fleet Billing tab open the same invoice detail page.

## Next Steps

- [Payments](https://www.evtivity.com/docs/csms/payments): record money that pays several invoices.
- [Finance Exports](https://www.evtivity.com/docs/csms/report-finance-exports): export invoices, outstanding invoices, revenue and tax.
- [Finance](https://www.evtivity.com/docs/csms/finance): payment states and the Dashboard finance cards.
