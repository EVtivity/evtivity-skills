Generated from https://www.evtivity.com/docs/csms/e-invoicing-reverse-charge. Do not edit.

# Reverse Charge for a Fleet

What changes on the invoices of a fleet that owes the VAT itself.

This page explains what changes when a fleet owes the VAT of its invoices itself.

Turn on **Reverse Charge** in the fleet's billing profile when the fleet, not you, owes the VAT on its invoices. It needs the fleet's VAT ID. Without one, the save is refused with `FLEET_REVERSE_CHARGE_NEEDS_VAT_ID`.

On the fleet's own invoices:

- Every line is billed at 0% on its net, after the discount, whatever tax the tariff charged. The invoice total is the sum of the nets.
- The invoice prints the reverse charge note, the seller VAT ID, and the fleet's VAT ID. See [Invoice Rules](https://www.evtivity.com/docs/csms/invoice-rules#reverse-charge).
- The e-invoice uses VAT category AE (reverse charge).
- The unbilled preview on the **Billing** tab shows the nets at 0% tax.
- A credit note of such an invoice credits the same 0% amounts.

Example: a session cost EUR 23.80 including 19% VAT (EUR 20.00 net). On the reverse charge invoice the line is EUR 20.00 at 0%, and the invoice total is EUR 20.00.

The session costs and the fleet credit limit do not change. Revenue reports count the session at the invoiced net. Member invoices and other fleets keep their tax.

The fleet VAT ID must match the format of its country prefix: the EU member states (Greece as `EL`), `GB` and `XI`, and the Australian ABN. Other prefixes pass a general format check. EVtivity does not check the VAT ID online.

## Next Steps

- [Turn On Charge on Account](https://www.evtivity.com/docs/csms/fleet-billing-setup)
- [Invoice Rules](https://www.evtivity.com/docs/csms/invoice-rules)
- [E-Invoice Data and Troubleshooting](https://www.evtivity.com/docs/csms/e-invoicing-troubleshooting)
