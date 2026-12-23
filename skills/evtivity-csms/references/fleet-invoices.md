Generated from https://www.evtivity.com/docs/csms/fleet-invoices. Do not edit.

# Fleet Invoices

Create fleet and member invoices, by hand or in the monthly run.

## Invoice Template and Discount

The **Billing Profile** card also sets the look of the fleet's invoices and an optional discount.

- **Invoice Template**: the [invoice template](https://www.evtivity.com/docs/csms/settings-invoices#invoice-templates) of the fleet invoices, the fleet's member invoices, and their credit notes. **Default Template** uses the default template. The field shows to users with the `settings.invoiceTemplates:read` permission. An archived template cannot be picked.
- **Invoice Discount**: a discount on every line of the fleet's and its members' account invoices, applied when the invoice is issued.
  - **No Discount** (the default).
  - **Percent of Each Line**: a **Percent** from 0.01 to 100 with at most two decimals. Each line gets that share of its net amount off, rounded to the cent.
  - **Fixed Amount per Session**: an **Amount per Session (Net)** above 0. It is split over the lines of each session by their net amount and never exceeds the session's net.
  - **Discount Label**: printed under each discounted line, 1 to 100 characters. Required with a discount.

The form shows an example of the discount. Tax is calculated on the discounted amount, and the totals and the tax summary add up the discounted lines. The PDF prints a discount row with the label and the amount under each discounted line, and a **Discounts** row in the totals. The invoice pages of the CSMS and the portal show the same amounts.

An issued invoice keeps its template and its discount. A changed or removed rule applies to invoices issued after the change. A credit note reverses the discounted amounts exactly. The credit limit counts sessions at their full cost. Revenue counts the discounted amount once the invoice is paid. Card-paid driver invoices never get a discount.

Only operators set the template and the discount: they need `fleets:write`, `payments:write`, and access to all sites. A fleet user cannot change them. A discount cannot be set while services of an earlier release are still connected (`FLEET_BILLING_OLD_PODS_CONNECTED`). Removing a discount is always allowed. Every change is recorded in the fleet history.

## Fleet Invoice

The fleet invoice bills the fleet's account sessions of one calendar month in the system time zone. You need the `invoices:read` permission to see it, `invoices:write` to issue and send it, and `creditNotes:write` to correct it with a credit note. Its payments are recorded on the [Payments](https://www.evtivity.com/docs/csms/payments) page.

1. Open the fleet, select the **Billing** tab and the **Unbilled Sessions** sub-tab.
2. In the **Unbilled Sessions** card, pick the **Month**. It shows the sessions the invoice bills, per driver, and the sessions left off the invoice. For a fleet with an invoice discount, the amounts are before the discount. The invoice applies the discount when it is issued.
3. Click **Generate Invoice** and confirm.

On a phone, the **Month** field and **Generate Invoice** share one row, and the button shows only its icon.

The card first says whether the month is invoiced: "November 2026 is invoiced" with a link to the invoice, "November 2026 is not invoiced yet." when sessions wait, or "Nothing to invoice for November 2026." when no session waits. Sessions listed for an invoiced month are not on that invoice and go on the next one. Stat cards show the month's **Sessions**, **Energy**, **Net**, **Tax** and **Total**. Click a column header of the driver table (**Driver**, **Sessions**, **Energy** or **Total**) to sort it.

![Unbilled sessions of the fleet](https://www.evtivity.com/screenshots/csms/fleet-billing-unbilled.png)

The invoice bills every account session of the fleet that ended before the end of the month and is on no invoice yet, including older ones. A session that ends later goes on the next invoice. Sessions in another currency than the company currency, sessions without a final cost and sessions that cost nothing are left off and listed. Sessions paid by card are never on it.

The invoice is issued at once, with no draft. It lists the sessions grouped by driver with a subtotal for each driver, and the tax of each session as it was charged. A fleet with reverse charge gets every line at 0% on its net instead. A session's idle fee shows as its own line under the session, with the idle minutes billed (for example "Idle fee, 25 min"); the session line shows the rest of the amount. It carries the bill-to block and the language of the billing profile, and is due after the profile's payment terms. Each month has one invoice per fleet: a second one is refused with `FLEET_INVOICE_PERIOD_EXISTS`, and a month with nothing to bill with `FLEET_INVOICE_NOTHING_TO_BILL`.

The CSMS emails the invoice once, with the PDF attached, to the billing contacts (`invoice.FleetInvoice`). The PDF shows each driver's name and the stations, no other personal data. The **Fleet Invoices** card on the **Invoices** sub-tab lists the fleet's invoices and credit notes. From there you download the PDF, **Send** the invoice again, **Mark Paid** when the fleet paid, or **Issue Credit Note** to correct it. A send without a billing contact is refused with `FLEET_BILLING_CONTACT_REQUIRED`.

![Fleet invoices](https://www.evtivity.com/screenshots/csms/fleet-billing-invoices.png)

![Fleet invoice](https://www.evtivity.com/screenshots/csms/fleet-invoice-detail.png)

A credit note cancels the whole invoice and is emailed to the billing contacts (`invoice.FleetCreditNote`). Its sessions are billed again, corrected, on the next invoice you generate for the month or a later one. Every issued invoice is recorded in the invoice history.

![Fleet credit note](https://www.evtivity.com/screenshots/csms/fleet-credit-note-detail.png)

## Monthly Run

The monthly run invoices every fleet with **Automatic monthly invoice** checked for the previous calendar month. From the **Monthly Fleet Invoice Day** (**Settings** > **Payment** > **Invoices**, 1 to 28, default 1, in the system time zone) to the end of the month, it checks every hour and issues the invoice of each such fleet that has no invoice for that month yet. The invoice is the same as one from **Generate Invoice**, and it is emailed to the billing contacts. A month with nothing to bill issues nothing. A fleet that no longer charges on account still gets its unbilled sessions invoiced. Each month gets its own invoice, which bills only the sessions that ended in that month. If the run missed a month, for example because the worker was down for the whole window, it bills the oldest missed month first and the next month on a later run.

The run never issues a second invoice for a month, and it does not bill a month whose invoice was credited. After a credit note, generate the corrected invoice on the **Unbilled Sessions** sub-tab of the **Billing** tab.

The run retries a failing fleet for about two and a half hours. Every active operator with the `invoices:write` permission then receives one `fleet.InvoiceRunFailed` notice per month that lists the fleets it could not finish, each with its last error: **invoice issued, email not sent** (open the invoice and use **Send**) or **not invoiced** (generate the invoice on the **Unbilled Sessions** sub-tab of the **Billing** tab). A fleet that fails later in the month comes in a later notice. The run does not try that fleet and month again.

When an issued fleet invoice passes its due date unpaid, the billing contacts receive one payment reminder with the PDF attached (`invoice.FleetOverdue`). A fleet without billing contacts gets the reminder once a contact is added. The invoice page shows when the reminder was sent.

## Member Invoices

A fleet that charges on account can invoice each member instead of the fleet. Each driver then gets a monthly invoice for their own account sessions. Members keep everything else: they charge without a card, the fleet's pricing and credit limit apply, and members who pay by card keep paying by card. Only the invoice recipient changes.

To choose the recipient:

1. Open the fleet, select the **Billing** tab and the **Billing Settings** sub-tab.
2. In **Invoice To**, select **Each Driver**, or **Fleet** to go back to one fleet invoice.
3. Click **Change** to confirm.

Sessions that start after the change are invoiced to each driver. Sessions that started before it stay on the fleet invoice. Switching back to **Fleet** works the same way: sessions already started stay on each driver's invoice. Each affected driver receives `fleet.AccountBillingChanged`. The change needs the `fleets:write` permission and is recorded in the fleet history.

Invoicing each driver cannot be turned on while services of an earlier release are still connected. The CSMS then answers `FLEET_BILLING_OLD_PODS_CONNECTED`.

### Driver Invoices

The **Unbilled Sessions** card on the **Unbilled Sessions** sub-tab of the **Billing** tab shows a **Driver Invoices** table for the **Month** you pick. It lists each driver with unbilled sessions billed to them on account: the driver, the number of sessions, the total, and the member invoice the month already has. A **No Email** badge marks a driver without an email address. A **No Address** badge marks a driver without a billing address (street and city).

Click a column header (**Driver**, **Sessions**, **Total** or **Invoice**) to sort the table. The page address keeps the sort.

- Click **Generate** on a row to issue the invoice of that driver and send it to the driver.
- Click **Invoice All Members** to issue the invoices of every driver with unbilled sessions. The CSMS issues them in the background and sends each to its driver. The table updates as the invoices are issued.

Issuing member invoices needs the `invoices:write` permission. A member invoice bills every unbilled session of the driver that ended before the end of the month, including older ones. Each driver gets one invoice per fleet and month: a second one is refused with `FLEET_INVOICE_PERIOD_EXISTS`, and a driver with nothing to bill with `FLEET_INVOICE_NOTHING_TO_BILL`. A driver who left the fleet still gets their unbilled sessions invoiced.

### Member Invoice Content

A member invoice is issued at once, with no draft, and is due after the fleet's payment terms. It is in the driver's language and lists the driver's sessions without driver groups. The PDF bill-to block prints the driver's billing name and address, then the driver's email, and below it "Charged on account of" and the fleet name. A driver without a billing address still gets the invoice, with the name and email. The CSMS flags the missing address and never blocks the invoice. Drivers enter their address in the portal and the mobile app, and you can edit it on the driver page. See [Billing Address](https://www.evtivity.com/docs/csms/drivers#billing-address).

The invoice page shows the fleet as **Via Fleet** and links the driver. The driver's **Invoices** tab lists member invoices with a "Via" badge that names the fleet, and the session page reads "On account: (fleet) (driver invoice)".

### Sending and Corrections

The CSMS sends each member invoice once to the driver only, by email with the PDF attached and as a push notification (`invoice.MemberInvoice`). The fleet's billing contacts receive no copy. A driver without an email address gets no email: add the address on the driver page, then click **Send**. A send to a driver without an email address is refused with `INVOICE_NO_DRIVER_EMAIL`.

The **Fleet Invoices** card lists member invoices beside the fleet invoices. The **Billed To** column shows the fleet or the driver. The **Invoice To** filter shows **All** invoices, only **Fleet** invoices, or only **Driver** invoices.

- **Send** emails the invoice again to the driver.
- **Mark Paid** records the payment of the driver.
- **Issue Credit Note** cancels the invoice. The driver receives the credit note (`invoice.MemberCreditNote`), and its sessions are billed again on the next invoice you generate for the driver for that month or a later one.

When an issued member invoice passes its due date unpaid, the driver receives one reminder with the PDF attached (`invoice.MemberOverdue`). A driver without an email address gets the reminder once an address is added.

### Moving Sessions Between Invoices

An unbilled session can move between the fleet invoice and the member invoice of its driver.

- On the session page, **Bill to Driver** moves a session from the fleet invoice to the driver's member invoice, and **Bill to Fleet** moves it back.
- In the invoice preview on the **Unbilled Sessions** sub-tab of the **Billing** tab, **Bill to Driver** on a driver row moves that driver's unbilled sessions of the month to the member invoice, and **Bill All to Drivers** moves every driver's. On the member rows, **Bill to Fleet** and **Bill All to Fleet** move them back to the fleet invoice.

A session moves only while it is on no invoice, its driver is still a member of the fleet, and the fleet bills on account. A session of an issued invoice needs a credit note first: the credit note releases it. Each move is recorded in the session history. Moving sessions needs the `payments:write` permission and access to all sites.

### Monthly Run for Members

With **Automatic monthly invoice** checked, the monthly run also issues the member invoices of the previous month, one for each driver with sessions to bill, and sends each to its driver. It follows the same rules as the fleet invoice: one invoice per driver and month, the oldest missed month first, and no new invoice for a month that was credited. A member invoice the run could not finish appears in the same `fleet.InvoiceRunFailed` notice, with the fleet and the driver.
