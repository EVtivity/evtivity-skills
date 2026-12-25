Generated from https://www.evtivity.com/docs/csms/fleet-member-invoices. Do not edit.

# Member Invoices

Invoice each fleet member for their own sessions instead of the fleet.

At the end each driver of the fleet gets a monthly invoice for their own account sessions.

A fleet that charges on account can invoice each member instead of the fleet. Each driver then gets a monthly invoice for their own account sessions. Members keep everything else: they charge without a credit card, the fleet's pricing and credit limit apply, and members who pay by credit card keep paying by credit card. Only the invoice recipient changes.

## Before You Start

- To change who is invoiced, you have `fleets:write` and `payments:write`. To issue the invoices, you have `invoices:write`.
- You have access to all sites.
- The fleet charges on account. See [Turn On Charge on Account](https://www.evtivity.com/docs/csms/fleet-billing-setup).

## Choose Who Is Invoiced

1. Open the fleet, select the **Billing** tab and the **Billing Settings** sub-tab.
2. In **Invoice To**, select **Each Driver**, or **Fleet** to go back to one fleet invoice.
3. Click **Change** to confirm.

![Billing tab of a fleet with Invoice To set to Each Driver](https://www.evtivity.com/screenshots/csms/fleet-member-invoices.png)

Sessions that start after the change are invoiced to each driver. Sessions that started before it stay on the fleet invoice. Switching back to **Fleet** works the same way: sessions already started stay on each driver's invoice. Each affected driver receives `fleet.AccountBillingChanged`. The change needs the `fleets:write` permission and is recorded in the fleet history.

Invoicing each driver cannot be turned on while services of an earlier release are still connected. The CSMS then answers `FLEET_BILLING_OLD_PODS_CONNECTED`.

## Driver Invoices

The **Unbilled Sessions** card on the **Unbilled Sessions** sub-tab of the **Billing** tab shows a **Driver Invoices** table for the **Month** you pick. It lists each driver with unbilled sessions billed to them on account: the driver, the number of sessions, the total, and the member invoice the month already has. A **No Email** badge marks a driver without an email address. A **No Address** badge marks a driver without a billing address (street and city).

Click a column header (**Driver**, **Sessions**, **Total** or **Invoice**) to sort the table. The page address keeps the sort.

- Click **Generate** on a row to issue the invoice of that driver and send it to the driver.
- Click **Invoice All Members** to issue the invoices of every driver with unbilled sessions. The CSMS issues them in the background and sends each to its driver. The table updates as the invoices are issued.

The question names the total before an invoice is issued. Issuing member invoices needs the `invoices:write` permission, and the month must have ended. A member invoice bills every unbilled session of the driver that ended before the end of the month, including older ones. Each driver gets one invoice per fleet and month: a second one is refused with `FLEET_INVOICE_PERIOD_EXISTS`, and a driver with nothing to bill with `FLEET_INVOICE_NOTHING_TO_BILL`. A driver who left the fleet still gets their unbilled sessions invoiced.

## Member Invoice Content

A member invoice is issued at once, with no draft, and is due after the fleet's payment terms. It is in the driver's language and lists the driver's sessions without driver groups. The PDF bill-to block prints the driver's billing name and address, then the driver's email, and below it "Charged on account of" and the fleet name. A driver without a billing address still gets the invoice, with the name and email. The CSMS flags the missing address and never blocks the invoice. Drivers enter their address in the portal and the mobile app, and you can edit it on the driver page. See [Billing Address](https://www.evtivity.com/docs/csms/driver-invoice-setup#billing-address).

The invoice page shows the fleet as **Via Fleet** and links the driver. The driver's **Invoices** tab lists member invoices with a "Via" badge that names the fleet, and the session page reads "On account: (fleet) (driver invoice)".

## Sending and Corrections

The CSMS sends each member invoice once to the driver only, by email with the PDF attached and as a push notification (`invoice.MemberInvoice`). The fleet's billing contacts receive no copy. A driver without an email address gets no email: add the address on the driver page, then click **Send**. A send to a driver without an email address is refused with `INVOICE_NO_DRIVER_EMAIL`.

The **Fleet Invoices** card lists member invoices beside the fleet invoices. The **Billed To** column shows the fleet or the driver. The **Invoice To** filter shows **All** invoices, only **Fleet** invoices, or only **Driver** invoices.

- **Send** emails the invoice again to the driver.
- **Mark Paid** records the payment of the driver.
- **Issue Credit Note** cancels the invoice. The driver receives the credit note (`invoice.MemberCreditNote`), and its sessions are billed again on the next invoice you generate for the driver for that month or a later one.

When an issued member invoice passes its due date unpaid, the driver receives one reminder with the PDF attached (`invoice.MemberOverdue`). A driver without an email address gets the reminder once an address is added.

## Moving Sessions Between Invoices

An unbilled session can move between the fleet invoice and the member invoice of its driver.

- On the session page, **Bill to Driver** moves a session from the fleet invoice to the driver's member invoice, and **Bill to Fleet** moves it back.
- The invoice preview is on the **Unbilled Sessions** sub-tab of the **Billing** tab. There, **Bill to Driver** on a driver row moves that driver's unbilled sessions of the month to the member invoice. **Bill All to Drivers** moves every driver's. On the member rows, **Bill to Fleet** and **Bill All to Fleet** move them back to the fleet invoice.

A session moves only while it is on no invoice, its driver is still a member of the fleet, and the fleet bills on account. A session of an issued invoice needs a credit note first: the credit note releases it. Each move is recorded in the session history. Moving sessions needs the `payments:write` permission and access to all sites.

## Next Steps

- [Monthly Invoice Run](https://www.evtivity.com/docs/csms/fleet-monthly-run)
- [Set the Billing Address and Invoice Template](https://www.evtivity.com/docs/csms/driver-invoice-setup)
- [Fleet Invoice Template and Discount](https://www.evtivity.com/docs/csms/fleet-invoice-template)
