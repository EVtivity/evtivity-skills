Generated from https://www.evtivity.com/docs/csms/fleet-invoice-template. Do not edit.

# Fleet Invoice Template and Discount

Choose the look of a fleet's invoices and give the fleet a discount.

At the end new invoices of the fleet use your template and carry the discount.

The **Billing Profile** card also sets the look of the fleet's invoices and an optional discount.

## Before You Start

- You have the `fleets:write` and `payments:write` permissions.
- You have access to all sites.
- To pick a template, you also have `settings.invoiceTemplates:read`.

## Set the Template and the Discount

1. Open the fleet, select the **Billing** tab and the **Billing Settings** sub-tab.
2. In the **Billing Profile** card, click **Edit**.
3. Pick the **Invoice Template** and set the **Invoice Discount**.
4. Click **Save**.

![Fleet billing profile](https://www.evtivity.com/screenshots/csms/fleet-billing-profile.png)

## Template and Discount Fields

- **Invoice Template**: the [invoice template](https://www.evtivity.com/docs/csms/settings-invoices#invoice-templates) of the fleet invoices, the fleet's member invoices, and their credit notes. **Default Template** uses the default template. The field shows to users with the `settings.invoiceTemplates:read` permission. An archived template cannot be picked.
- **Invoice Discount**: a discount on every line of the fleet's and its members' account invoices, applied when the invoice is issued.
  - **No Discount** (the default).
  - **Percent of Each Line**: a **Percent** from 0.01 to 100 with at most two decimals. Each line gets that share of its net amount off, rounded to the cent.
  - **Fixed Amount per Session**: an **Amount per Session (Net)** above 0. It is split over the lines of each session by their net amount and never exceeds the session's net.
  - **Discount Label**: printed under each discounted line, 1 to 100 characters. Required with a discount.

The form shows an example of the discount. Tax is calculated on the discounted amount, and the totals and the tax summary add up the discounted lines. The PDF prints a discount row with the label and the amount under each discounted line, and a **Discounts** row in the totals. The invoice pages of the CSMS and the portal show the same amounts.

An issued invoice keeps its template and its discount. A changed or removed rule applies to invoices issued after the change. A credit note reverses the discounted amounts exactly. The credit limit counts sessions at their full cost. Revenue counts the discounted amount once the invoice is paid. Card-paid driver invoices never get a discount.

Only operators set the template and the discount: they need `fleets:write`, `payments:write`, and access to all sites. A fleet user cannot change them. A discount cannot be set while services of an earlier release are still connected (`FLEET_BILLING_OLD_PODS_CONNECTED`). Removing a discount is always allowed. Every change is recorded in the fleet history.

## Next Steps

- [Create and Edit an Invoice Template](https://www.evtivity.com/docs/csms/invoice-template-edit)
- [Fleet Invoices](https://www.evtivity.com/docs/csms/fleet-invoices)
- [Member Invoices](https://www.evtivity.com/docs/csms/fleet-member-invoices)
