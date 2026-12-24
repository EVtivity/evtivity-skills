Generated from https://www.evtivity.com/docs/csms/fleet-billing-setup. Do not edit.

# Turn On Charge on Account

Turn on charge on account for a fleet, exclude members, and fill in the billing profile.

At the end new sessions of the fleet's drivers are billed to the fleet.

## Before You Start

- You have the `fleets:write` and `payments:write` permissions.
- You have access to all sites.
- The fleet has drivers. See [Create a Fleet and Add Drivers](https://www.evtivity.com/docs/csms/fleet-create).

## Turn It On

1. Open the fleet, select the **Billing** tab and the **Billing Settings** sub-tab. Operators see the **Billing** tab only with access to all sites.
2. Click the **Charge on Account** switch.
3. Confirm the change.

Each affected driver receives a notification. Turning the switch off works the same way. New sessions are then paid by credit card. Running sessions keep how they started. Sessions not billed yet stay billed to the fleet.

Changing the switch needs the `fleets:write` and `payments:write` permissions. Every change is recorded in the fleet history.

Charge on account cannot be turned on while services of an earlier release are still connected.

## Members Who Pay by Credit Card

The **Drivers** tab has a **Charge on Account** switch for each member. Turn it off for a member who pays by credit card although the fleet bills on account. The driver is notified when the fleet bills on account.

![Charge on account per fleet member](https://www.evtivity.com/screenshots/csms/fleet-drivers-billing-tab.png)

## Billing Profile

The **Billing Profile** card on the **Billing Settings** sub-tab of the **Billing** tab sets who the fleet invoice goes to and how it is issued. Click **Edit** to change it.

- **Billing contacts**: the email addresses that receive the fleet invoice, one per line, up to 10.
- **Legal name**, address and **VAT ID or tax ID**: the bill-to block printed on the invoice. Without a legal name the invoice uses the fleet name.
- **Invoice language**: the language of the fleet invoice and its email.
- **Payment terms (days)**: the days from issue to the due date. Leave it empty to use the payment terms in **Settings** > **Payment** > **Invoices**.
- **Invoice date**: **Day the invoice is issued** (the default) or **Last day of the billed month**. With the last day of the billed month, a fleet invoice or member invoice issued after the month end is dated on that day. It is numbered in that month, for example `INV-202610-...` for October, and its due date counts from that day. An invoice of the current month is dated today.
- **Automatic monthly invoice**: the monthly run invoices the fleet for the previous month and emails the invoice to the billing contacts. See [Monthly Run](https://www.evtivity.com/docs/csms/fleet-monthly-run#monthly-run). It needs at least one billing contact. Without one the CSMS answers `FLEET_BILLING_CONTACT_REQUIRED`.
- **Buyer Reference**: the reference the fleet asks you to quote in the e-invoice, for example the Leitweg-ID of a German public buyer. When it is empty, the e-invoice quotes the fleet ID.
- **Endpoint Scheme** and **Endpoint ID**: the fleet's Peppol participant ID, needed for Peppol BIS and PINT e-invoices. Enter both or neither.
- **Reverse Charge**: the fleet's own invoices carry no VAT and state that the fleet owes it. Every line is billed at 0% on its net. It applies only when the fleet's billing country differs from your company's country. A fleet in your company's country, or one whose country is not known, is billed with VAT. It needs the VAT ID. See [Reverse Charge](https://www.evtivity.com/docs/csms/e-invoicing-reverse-charge).

The VAT ID must match the format of its country prefix, for example `DE` and 9 digits. The check covers the EU member states (Greece as `EL`), `GB` and `XI`, and the Australian ABN. Other prefixes pass a general format check.

![Fleet billing profile](https://www.evtivity.com/screenshots/csms/fleet-billing-profile.png)

Changing the profile needs the `fleets:write` and `payments:write` permissions. Every change is recorded in the fleet history with the fields that changed.

A [fleet user](https://www.evtivity.com/docs/csms/fleet-users) with the **Manage Fleet Billing Profile** permission (`fleetBilling:write`) edits part of the profile of its own fleets. These are the billing contacts, the legal name and address, the VAT ID or tax ID, the invoice language, the buyer reference, and the e-invoice endpoint. The payment terms, the invoice date, automatic monthly invoicing, and reverse charge stay with operators. While reverse charge is on, the billing country and the VAT ID stay with operators too: only an operator with `fleets:write` and `payments:write` can change them, and any other change is refused with `FLEET_REVERSE_CHARGE_LOCKED`. The VAT ID is printed on the invoice: a new one applies to invoices issued after the change, and invoices already issued keep theirs. Every change of the VAT ID notifies the operators who manage fleet billing: users with access to every site who hold `payments:write` or `fleetBilling:write`. Every change shows in the fleet history under the name of the user who made it. Billing contacts are not verified before invoices are sent to them, whoever adds them.

## Next Steps

- [Fleet Credit Limit](https://www.evtivity.com/docs/csms/fleet-limits)
- [Fleet Invoice Template and Discount](https://www.evtivity.com/docs/csms/fleet-invoice-template)
- [Monthly Invoice Run](https://www.evtivity.com/docs/csms/fleet-monthly-run)
