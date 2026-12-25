Generated from https://www.evtivity.com/docs/csms/fleet-monthly-run. Do not edit.

# Monthly Invoice Run

How the CSMS issues fleet and member invoices every month, retries failures and sends reminders.

This page explains how the CSMS issues the fleet and member invoices of a month by itself.

## Monthly Run

The monthly run invoices every fleet with **Automatic monthly invoice** checked for the previous calendar month. It starts on the **Monthly Fleet Invoice Day** (**Settings** > **Payment** > **Invoices**, 1 to 28, default 1, in the system time zone). From then to the end of the month, it checks every hour. It issues the invoice of each such fleet that has no invoice for that month yet. The invoice is the same as one from **Generate Invoice**, and it is emailed to the billing contacts. A month with nothing to bill issues nothing. A fleet that no longer charges on account still gets its unbilled sessions invoiced. Each month gets its own invoice, which bills the sessions that ended in that month. A session the CSMS hears of only after its month was invoiced, for example from a station that was offline, goes on the invoice of the newest month. The run can miss a month, for example because the worker was down for the whole window. It then bills the oldest missed month first and the next month on a later run.

The run never issues a second invoice for a month, and it does not bill a month whose invoice was credited. After a credit note, generate the corrected invoice on the **Unbilled Sessions** sub-tab of the **Billing** tab.

The run retries a failing fleet for about two and a half hours. Every active operator with the `invoices:write` permission then receives one `fleet.InvoiceRunFailed` notice per month that lists the fleets it could not finish, each with its last error: **invoice issued, email not sent** (open the invoice and use **Send**) or **not invoiced** (generate the invoice on the **Unbilled Sessions** sub-tab of the **Billing** tab). A fleet that fails later in the month comes in a later notice. The run does not try that fleet and month again.

When an issued fleet invoice passes its due date unpaid, the billing contacts receive one payment reminder with the PDF attached (`invoice.FleetOverdue`). A fleet without billing contacts gets the reminder once a contact is added. The invoice page shows when the reminder was sent.

### Monthly Run for Members

With **Automatic monthly invoice** checked, the monthly run also issues the member invoices of the previous month. It issues one for each driver with sessions to bill and sends each to its driver. It follows the same rules as the fleet invoice: one invoice per driver and month, the oldest missed month first, and no new invoice for a month that was credited. A member invoice the run could not finish appears in the same `fleet.InvoiceRunFailed` notice, with the fleet and the driver.

## Next Steps

- [Fleet Invoices](https://www.evtivity.com/docs/csms/fleet-invoices)
- [Turn On Charge on Account](https://www.evtivity.com/docs/csms/fleet-billing-setup)
- [Invoice Settings](https://www.evtivity.com/docs/csms/settings-invoices)
