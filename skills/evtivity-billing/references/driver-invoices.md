Generated from https://www.evtivity.com/docs/csms/driver-invoices. Do not edit.

# Driver Invoices

How EVtivity bills the sessions of a driver, corrects an invoice and states amounts and tax.

This page explains how EVtivity bills the sessions of a driver and how you correct an invoice. The tab needs the `invoices:read` permission, and **Generate Invoice** needs `invoices:write`. Click **Generate Invoice** to aggregate the driver's completed, uninvoiced sessions over a date range into one invoice. Both days count in full, in the company time zone. Click **Show Total** to see the amount, then confirm it. A session whose payment [waits for the payment provider](https://www.evtivity.com/docs/csms/payment-request-answer#while-the-answer-is-missing) is left out. A note names the number and the days of these sessions. Invoice them once the answer is known. If a session was added meanwhile, no invoice is issued, and EVtivity shows the changed total and asks again. The invoice has one line per session and tax rate, plus one line for each reservation cancellation or no-show fee charged in the range. Statuses: draft, issued, paid, void, credited. An invoice is created as paid when every session on it was already charged in full to the driver's credit card or prepaid balance, or cost nothing. It is created as issued when an amount is still open. Sessions billed to a fleet (charge on account) are left out: the fleet invoice bills them. See [Fleets](https://www.evtivity.com/docs/csms/fleets). When the fleet invoices each member, the tab also lists the driver's member invoices, each with a "Via" badge that names the fleet. See [Member Invoices](https://www.evtivity.com/docs/csms/fleet-member-invoices).

![Invoices tab of a driver with the invoice list and Generate Invoice](https://www.evtivity.com/screenshots/csms/driver-invoices-tab.png)

Click an invoice number to open the detail page, which shows the billed driver, line items linked to their sessions, and totals. From there you can print, download, or resend the invoice, record a payment, mark it paid, or issue a credit note. Every invoice is also on the [Invoices](https://www.evtivity.com/docs/csms/invoices) page. Only a draft invoice can be voided. **Print** prints the invoice PDF, the same file **Download** saves.

![Invoice page with the recipient, the dates, the outstanding amount and the actions](https://www.evtivity.com/screenshots/csms/invoice-detail.png)

## Mark Paid and Credit Notes

An issued invoice is never changed. You record a payment or correct the invoice with these actions on the detail page:

- **Mark Paid** (needs `invoices:read` and `payments:write`) records money received outside EVtivity, such as a bank transfer, on an issued invoice. Enter the **Payment Date** and, optionally, the **Payment Reference**. EVtivity records one bank transfer payment of the outstanding amount, and the invoice moves to paid. For a partial payment, use **Record Payment**. See [Invoices](https://www.evtivity.com/docs/csms/invoice-payment#record-a-payment-for-an-invoice).
- **Issue Credit Note** (needs `creditNotes:write`) cancels an issued or paid invoice in full. Enter the **Reason**. The credit note has its own number (`CN-YYYYMM-NNNN`), lists every line of the invoice with negative amounts, and names the invoice it credits. The invoice keeps its content and moves to credited, and its sessions can be invoiced again with the correct amounts. Reservation fees on it are not invoiced again. A credit note pays no money back. Refund a credit card payment on the [Payment tab of its session](https://www.evtivity.com/docs/csms/session-refund), and other payments the way the money arrived. The driver gets the **Credit Note Issued** notification. An invoice can be credited once.

Only a draft invoice can be voided. EVtivity creates no draft invoices, so correct every issued invoice with a credit note. This follows the German GoBD rules for electronic records. The invoice history shows who marked an invoice paid or credited it.

The **History** section at the bottom of the detail page lists every change made to the invoice, with who made it and when. It starts collapsed. Click it to open it. It needs the `audit:read` permission and does not print.

![Invoice history, collapsed](https://www.evtivity.com/screenshots/csms/invoice-detail-history.png)

Invoice and credit note numbers have no gaps: a number is used only when the invoice is saved. The running number (NNNN) continues across months and does not restart each month.

## Days on an Invoice

The first and last day, the session dates, the issue date and the due date are days in the company time zone (**Settings** > **Company Info**). An issued invoice keeps the time zone it was issued with.

Example: the company time zone is Europe/Berlin (UTC+1 in January). A session starts on January 31 at 23:30 UTC, which is February 1 at 00:30 in Berlin. It belongs on the February invoice, and its line shows February 1.

## Amounts and Tax

Invoice amounts are stated net, with the tax per rate, as EU invoices require:

- **Line items** - description, quantity, net unit price, **Tax Rate**, and **Net Amount**. The note "Unit prices and amounts exclude tax." appears below the table.
- **Totals** - **Subtotal (net)**, **Total Tax**, and the total.
- **Tax Summary** - one row per tax rate with **Tax Rate**, **Net Amount**, **Tax**, and **Gross Amount**.

The total always equals what the driver was charged. Invoices read the net amount and tax each session stored with its final cost, so a later tariff change never alters an invoice. Tax is rounded to the cent per session, as the driver was billed. So the tax of a rate can differ by a cent per session from the rate applied to the summed net amount.

A session billed across tariffs with split billing gets one line per tax rate, so tariffs with different rates are invoiced separately and still add up to the amount charged.

## Language and PDF

**Download** produces a PDF in the driver's language (English, German, Spanish, Simplified Chinese, or Traditional Chinese), the language the driver chose in the portal or you set on the driver. Invoices without a driver render in English. Chinese PDFs use the Noto Sans CJK fonts installed in the API Docker image. Outside Docker (for example `npm run dev:api` on macOS) the fonts are missing, and those invoices render in English.

Every invoice and credit note PDF shows the PDF logo at the top and the PDF footer centered at the bottom of each page, as set in [Settings](https://www.evtivity.com/docs/csms/settings-company#pdf-branding). The "From" block shows the company name and address and the [invoice seller details](https://www.evtivity.com/docs/csms/settings-invoices#invoice-seller-details): VAT ID, tax number, registration number, and invoice contact. Empty fields are left out. The layout follows the driver's [invoice template](https://www.evtivity.com/docs/csms/driver-invoice-setup#invoice-template). An issued invoice keeps the seller details, bank details, logo, footer, and template it was issued with, so its PDF never changes.

## Next Steps

- [Set the Billing Address and Invoice Template](https://www.evtivity.com/docs/csms/driver-invoice-setup)
- [Record the Payment of an Invoice](https://www.evtivity.com/docs/csms/invoice-payment)
- [Issue a Credit Note](https://www.evtivity.com/docs/csms/invoice-credit-note)
