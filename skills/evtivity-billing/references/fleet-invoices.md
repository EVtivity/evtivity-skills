Generated from https://www.evtivity.com/docs/csms/fleet-invoices. Do not edit.

# Fleet Invoices

Create fleet and member invoices, by hand or in the monthly run.

At the end the fleet has its invoice for the month, and the billing contacts have it by email.

## Before You Start

- You have the `invoices:read` and `invoices:write` permissions.
- You have access to all sites.
- The fleet charges on account. See [Turn On Charge on Account](https://www.evtivity.com/docs/csms/fleet-billing-setup).

## Fleet Invoice

The fleet invoice bills the fleet's account sessions of one calendar month in the system time zone. You need the `invoices:read` permission to see it, `invoices:write` to issue and send it, and `creditNotes:write` to correct it with a credit note. Its payments are recorded on the [Payments](https://www.evtivity.com/docs/csms/payments) page.

1. Open the fleet, select the **Billing** tab and the **Unbilled Sessions** sub-tab.
2. In the **Unbilled Sessions** card, pick the **Month**. It shows the sessions the invoice bills, per driver, and the sessions left off the invoice. For a fleet with an invoice discount, the amounts are before the discount. The invoice applies the discount when it is issued.
3. Click **Generate Invoice**. The question names the total of the invoice.
4. Check the total and confirm. When the total changed since you opened the question, no invoice is issued: the question shows the new total and asks again.

On a phone, the **Month** field and **Generate Invoice** share one row, and the button shows only its icon.

You can pick the running month to see its sessions so far. It can be invoiced once it has ended.

The card first says whether the month is invoiced: "November 2026 is invoiced" with a link to the invoice, "November 2026 is not invoiced yet." when sessions wait, or "Nothing to invoice for November 2026." when no session waits. Sessions listed for an invoiced month are not on that invoice and go on the next one. Stat cards show the month's **Sessions**, **Energy**, **Net**, **Tax** and **Total**. Click a column header of the driver table (**Driver**, **Sessions**, **Energy** or **Total**) to sort it.

![Unbilled sessions of the fleet](https://www.evtivity.com/screenshots/csms/fleet-billing-unbilled.png)

The invoice bills every account session of the fleet that ended before the end of the month and is on no invoice yet, including older ones. The card names how many of the sessions ended in earlier months, and their total. A session that ends later goes on the next invoice. Sessions in another currency than the company currency, sessions without a final cost and sessions that cost nothing are left off and listed. Sessions paid by credit card are never on it. A session whose credit card payment was refused, or whose hold was released without a charge, is on it.

The invoice is issued at once, with no draft. It lists the sessions grouped by driver with a subtotal for each driver, and the tax of each session as it was charged. A fleet with reverse charge gets every line at 0% on its net instead. A session's idle fee shows as its own line under the session, with the idle minutes billed, for example "Idle fee, 25 min". The session line shows the rest of the amount. It carries the bill-to block and the language of the billing profile, and is due after the profile's payment terms. Each month has one invoice per fleet: a second one is refused with `FLEET_INVOICE_PERIOD_EXISTS`, and a month with nothing to bill with `FLEET_INVOICE_NOTHING_TO_BILL`.

The CSMS emails the invoice once, with the PDF attached, to the billing contacts (`invoice.FleetInvoice`). The PDF shows each driver's name and the stations, no other personal data. The **Fleet Invoices** card on the **Invoices** sub-tab lists the fleet's invoices and credit notes. From there you download the PDF, **Send** the invoice again, **Mark Paid** when the fleet paid, or **Issue Credit Note** to correct it. A send without a billing contact is refused with `FLEET_BILLING_CONTACT_REQUIRED`.

![Fleet Invoices card with the number, recipient, status and total of each invoice](https://www.evtivity.com/screenshots/csms/fleet-billing-invoices.png)

![Fleet invoice page with the sessions grouped by driver and the totals](https://www.evtivity.com/screenshots/csms/fleet-invoice-detail.png)

A credit note cancels the whole invoice and is emailed to the billing contacts (`invoice.FleetCreditNote`). Its sessions are billed again, corrected, on the next invoice you generate for the month or a later one. Every issued invoice is recorded in the invoice history.

![Fleet credit note](https://www.evtivity.com/screenshots/csms/fleet-credit-note-detail.png)

## In This Section

- [Fleet Invoice Template and Discount](https://www.evtivity.com/docs/csms/fleet-invoice-template): Choose the look of a fleet's invoices and give the fleet a discount.
- [Member Invoices](https://www.evtivity.com/docs/csms/fleet-member-invoices): Invoice each fleet member for their own sessions instead of the fleet.
- [Monthly Invoice Run](https://www.evtivity.com/docs/csms/fleet-monthly-run): How the CSMS issues fleet and member invoices every month, retries failures and sends reminders.

## Next Steps

- [Monthly Invoice Run](https://www.evtivity.com/docs/csms/fleet-monthly-run)
- [Record the Payment of an Invoice](https://www.evtivity.com/docs/csms/invoice-payment)
- [Issue a Credit Note](https://www.evtivity.com/docs/csms/invoice-credit-note)
