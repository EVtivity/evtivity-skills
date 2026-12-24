Generated from https://www.evtivity.com/docs/csms/driver-invoice-setup. Do not edit.

# Set the Billing Address and Invoice Template

Set the address and the template a driver's invoices use.

At the end the driver's invoices show the right address and use the template you picked.

## Before You Start

- For the billing address, you have the `drivers:write` permission.
- For the invoice template, you have `settings.invoiceTemplates:read` and `payments:write`, and access to all sites.

## Billing Address

The **Billing Address** card on the Details view holds the bill-to block of the invoices a fleet addresses to this driver. See [Member Invoices](https://www.evtivity.com/docs/csms/fleet-member-invoices).

1. Click **Edit** on the card.
2. Enter **Name on Invoice**, **Street**, **City**, **State or Region**, **Postal Code** and **Country**. Leave **Name on Invoice** empty to use the driver's first and last name. An empty field clears the stored value.
3. Click **Save**.

![Details tab of a driver with the Edit button, the Billing card and the Billing Address card](https://www.evtivity.com/screenshots/csms/driver-detail.png)

Drivers edit the same address in the portal and the mobile app. Editing it needs the `drivers:write` permission, and each change is recorded in the driver history with the fields that changed.

A driver without a billing address shows "No billing address. Invoices show the name and email." A missing address never blocks an invoice. The fleet's **Driver Invoices** table marks the driver with a **No Address** badge, and the portal and the app ask the driver to add one.

## Invoice Template

The **Invoice Template** card on the Details view picks the [invoice template](https://www.evtivity.com/docs/csms/settings-invoices#invoice-templates) of the driver's invoices and credit notes. **Default Template** uses the default template.

1. Pick a template in **Invoice Template**.
2. Click **Save**.

The card shows to users with the `settings.invoiceTemplates:read` permission. Changing it also needs `payments:write` and access to all sites. An archived template cannot be picked. Invoices already issued keep their template. Member invoices a fleet sends to the driver use the fleet's template. Each change is recorded in the driver history.

## Next Steps

- [Driver Invoices](https://www.evtivity.com/docs/csms/driver-invoices)
- [Invoice Templates](https://www.evtivity.com/docs/csms/invoice-templates)
- [Member Invoices](https://www.evtivity.com/docs/csms/fleet-member-invoices)
