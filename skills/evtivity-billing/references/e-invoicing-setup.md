Generated from https://www.evtivity.com/docs/csms/e-invoicing-setup. Do not edit.

# Set Up E-Invoicing

Choose the default e-invoice format and enter the data of the seller and the fleets.

At the end new invoices and credit notes get an e-invoice in your default format.

## Before You Start

- For the default format, you have the `settings.system:write` permission.
- For the billing profile of a fleet, you have `fleets:write` and `payments:write`.
- You have access to all sites.

## Choose the Default Format

1. Go to **Settings** > **Payment** > **Invoices**.
2. In the **Invoices** card, pick the **Default E-Invoice Format**, or **None**.
3. Save.

![Payment settings, Invoices tab](https://www.evtivity.com/screenshots/csms/settings-payment-terms.png)

- The format applies to invoices and credit notes issued after the change. Each invoice keeps the format it was issued with, so a later change never changes its file, its emails, or its downloads.
- A credit note gets the same format as the invoice it credits.
- With **None**, no invoice gets an e-invoice, also where the law requires one (see [E-Invoice Obligations by Country](https://www.evtivity.com/docs/csms/e-invoicing-countries)).
- Changing the setting needs `settings.system:write` and access to all sites. Setting `invoice.einvoiceDefaultFormat`.

## Set Up the Seller

1. Go to **Settings** > **Company Info**.
2. Pick the **Country** from the list. EVtivity stores it as the two-letter ISO code. Save.
3. Go to **Settings** > **Payment** > **Invoices**.
4. In **Invoice Seller Details**, enter the **VAT ID** with its country prefix (for example `DE123456789`) or the **Tax Number**, and the **Invoice contact email** or **Invoice contact phone**. XRechnung needs the email or the phone.
5. For Peppol BIS and PINT, enter the **E-Invoice Endpoint Scheme** and **E-Invoice Endpoint ID** of your Peppol registration.
6. Save.

![Invoice Seller Details card with the VAT ID, tax number, contact and e-invoice endpoint fields](https://www.evtivity.com/screenshots/csms/settings-invoice-seller.png)

Every e-invoice uses the seller details the invoice was issued with. See [Invoice seller details](https://www.evtivity.com/docs/csms/settings-invoices#invoice-seller-details).

## Set Up a Fleet

1. Open the fleet and go to the **Billing** tab.
2. Click **Edit** on the **Billing Profile** card.
3. Enter the billing country, address, and **VAT ID or tax ID**.
4. In **Buyer Reference**, enter the reference the fleet asks you to quote, for example the Leitweg-ID of a German public buyer. When it is empty, the e-invoice quotes the fleet ID.
5. For Peppol BIS and PINT, enter the fleet's **Endpoint Scheme** and **Endpoint ID**.
6. Save.

The buyer reference and endpoint apply to fleet invoices issued after the change. The format is the default format. A fleet manager with the **Manage Fleet Billing Profile** permission can also set the buyer reference and endpoint of its fleets. Reverse charge stays with operators.

## Peppol Endpoints

A Peppol endpoint is a four-digit EAS code and an ID. Examples are `0088` with a GLN, `0208` with a Belgian company number, `9930` with a German VAT ID, or `0151` with an Australian ABN. Your Peppol access point gives you yours. The fleet gives you its own. Enter both parts or neither.

Peppol BIS and PINT e-invoices need the seller and the fleet endpoint. Without them, the e-invoice is not made.

## Next Steps

- [E-Invoice Obligations by Country](https://www.evtivity.com/docs/csms/e-invoicing-countries)
- [E-Invoice Data and Troubleshooting](https://www.evtivity.com/docs/csms/e-invoicing-troubleshooting)
- [Invoice Rules](https://www.evtivity.com/docs/csms/invoice-rules)
