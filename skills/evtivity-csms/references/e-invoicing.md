Generated from https://www.evtivity.com/docs/csms/e-invoicing. Do not edit.

# E-Invoicing

Structured EN 16931 e-invoices (ZUGFeRD, Factur-X, XRechnung, Peppol BIS, PINT) in one default format, made from issued invoices, sent by email and offered for download.

On this page you choose the default e-invoice format, set up the seller and fleets, and fix an e-invoice that could not be made.

## Overview

An e-invoice is an invoice in a structured format that accounting software reads without typing, following the European standard EN 16931. EVtivity makes it from the issued invoice or credit note, so it states the same amounts as the PDF.

You choose one **Default E-Invoice Format** for your company. Every invoice and credit note issued while it is set gets an e-invoice in that format: fleet invoices, member invoices, and driver invoices. The default is **None**: invoices are issued without an e-invoice. Neither fleets nor drivers choose a format.

EVtivity sends the e-invoice by email and offers it for download in the CSMS and the driver portal. Delivery through a Peppol network, a national platform, or a clearance system is up to you, through your own provider.

## Formats

| Format | File | Use |
|---|---|---|
| ZUGFeRD / Factur-X (PDF) | A PDF/A-3 with the XML inside (ZUGFeRD 2.5, Factur-X 1.09, EN 16931 profile) | Germany and France business invoices |
| XRechnung (CII XML) | XML file (XRechnung 3.0, CII syntax) | German public buyers and buyers who ask for XRechnung |
| XRechnung (UBL XML) | XML file (XRechnung 3.0, UBL syntax) | The same, in the UBL syntax |
| Peppol BIS Billing 3.0 (UBL XML) | XML file | Peppol countries, for example Belgium, Norway, and Slovakia |
| PINT A-NZ (UBL XML) | XML file | Australia and New Zealand |
| PINT SG (UBL XML) | XML file | Singapore (InvoiceNow) |
| JP PINT (UBL XML) | XML file | Japan |

Peppol BIS and the PINT formats name both parties by their Peppol endpoint (see [Peppol Endpoints](#peppol-endpoints)). XRechnung and ZUGFeRD name them by email.

## Choose the Default Format

1. Go to **Settings** > **Payment** > **Invoices**.
2. In the **Invoices** card, pick the **Default E-Invoice Format**, or **None**.
3. Save.

- The format applies to invoices and credit notes issued after the change. Each invoice keeps the format it was issued with, so a later change never changes its file, its emails, or its downloads.
- A credit note gets the same format as the invoice it credits.
- With **None**, no invoice gets an e-invoice, also where the law requires one (see the table below).
- Changing the setting needs `settings.system:write` and access to all sites. Setting `invoice.einvoiceDefaultFormat`.

### Country Obligations

Choose the format your country and your customers need. These countries require an e-invoice for domestic business invoices from the date shown:

| Company country | Format | From |
|---|---|---|
| Belgium | Peppol BIS | 2026-01-01 |
| France | Factur-X | 2026-09-01 |
| Germany | ZUGFeRD (above EUR 250 gross) | 2027-01-01 |
| Norway, Slovakia | Peppol BIS | 2027-01-01 |
| Spain | Peppol BIS | 2027-10-06 |
| Latvia, Slovenia | Peppol BIS | 2028-01-01 |
| Ireland | Peppol BIS | 2028-11-01 |
| United Kingdom | Peppol BIS | 2029-04-01 |
| Netherlands | Peppol BIS | 2030-07-01 |

In Germany, every business must be able to receive e-invoices since 2025-01-01. Issuing them is required from 2027-01-01 for issuers whose turnover in the previous year was above EUR 800,000, and from 2028-01-01 for every issuer (§ 27 (38) UStG). Until then, an issuer at or below EUR 800,000 may keep sending paper or PDF invoices. EVtivity cannot know your turnover, so it issues German e-invoices from 2027-01-01 for every issuer. Issuing them earlier than required is allowed. A German invoice of at most EUR 250 gross needs no e-invoice by law.

In Spain, the law applies from 2027-10-06 to issuers with a turnover above EUR 8 million, and from 2028-10-06 to all others. EVtivity uses the first date for every issuer.

In Belgium, France, Norway, Slovakia, and Singapore the law also requires delivery through a network or platform. EVtivity makes the file. Your customer's access point or approved platform delivers it. Mandate dates change often. EVtivity reviews them with each release.

Driver invoices and member invoices go to consumers, so the law does not require an e-invoice for them. With a default format set, they get one too.

## Set Up the Seller

1. Go to **Settings** > **Company Info**.
2. Pick the **Country** from the list. EVtivity stores it as the two-letter ISO code. Save.
3. Go to **Settings** > **Payment** > **Invoices**.
4. In **Invoice Seller Details**, enter the **VAT ID** with its country prefix (for example `DE123456789`) or the **Tax Number**, and the **Invoice contact email** or **Invoice contact phone**. XRechnung needs the email or the phone.
5. For Peppol BIS and PINT, enter the **E-Invoice Endpoint Scheme** and **E-Invoice Endpoint ID** of your Peppol registration.
6. Save.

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

A Peppol endpoint is a four-digit EAS code and an ID, for example `0088` with a GLN, `0208` with a Belgian company number, `9930` with a German VAT ID, or `0151` with an Australian ABN. Your Peppol access point gives you yours. The fleet gives you its own. Enter both parts or neither.

Peppol BIS and PINT e-invoices need the seller and the fleet endpoint. Without them, the e-invoice is not made.

## Reverse Charge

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

## Driver and Member Invoices

Driver invoices and member invoices get the default format like fleet invoices. The e-invoice names the driver by email and needs the driver's billing country. Without one, the e-invoice is not made. Peppol BIS and PINT need an endpoint that drivers do not have, so choose ZUGFeRD / Factur-X or XRechnung when you invoice drivers.

## Email and Download

- Every invoice and credit note email (fleet, member, and driver) carries the e-invoice. A ZUGFeRD PDF replaces the plain PDF, so the recipient gets one PDF. For the XML formats (XRechnung, Peppol BIS, and PINT), the email carries the plain PDF and the XML file. A driver invoice email carries the XML file alone while **Attach the PDF to Driver Invoice Emails** is off.
- When the e-invoice cannot be made, the email carries the plain PDF.
- In the CSMS, the **E-Invoice** card on the invoice page shows the format, the reason, and **Ready** or **Missing**. **Download E-Invoice** downloads it. An invoice without an e-invoice offers no download.
- In the driver portal, **Download E-Invoice** appears on an invoice with an e-invoice.
- **Print** on the CSMS invoice page prints the invoice PDF, the same file **Download** saves.

The first e-invoice of an invoice is stored, so every download returns the same file.

### ZUGFeRD and the Letterhead

The ZUGFeRD PDF draws the template's letterhead, so the fleet email keeps your design. A letterhead that a PDF/A-3 file cannot carry (for example fonts that are not embedded, CMYK colors, or an unreadable file) is left out, and the PDF prints the seller details itself.

## What an E-Invoice Needs

EVtivity checks the invoice data before it makes the file:

- Seller and recipient country as a known country.
- Seller address, and seller VAT ID or tax number.
- XRechnung: seller email or phone, recipient email, city, and postal code.
- A 0% line: the exemption note in the invoice language.
- Reverse charge: both VAT IDs.
- Peppol BIS and PINT: the seller and recipient endpoint.
- PINT SG: only standard-rated lines.
- PINT A-NZ and JP PINT: no reverse charge.
- JP PINT: a seller registration number `T` with 13 digits.
- PINT A-NZ: an Australian seller needs its ABN, and an Australian recipient needs its ABN as its VAT ID.

The e-invoice keeps the data the invoice was issued with. A later change of a setting does not change it.

## Troubleshooting

### The E-Invoice Card Shows Missing

Cause: data the format needs was missing when the invoice was issued, or the file could not be made.
Check: click **Download E-Invoice**. The error `EINVOICE_DATA_INCOMPLETE` lists the missing data, for example the recipient country.
Fix: the PDF invoice is not affected. An e-invoice that failed for another reason is tried again every day and on every download. Data missing from the issued invoice stays missing, because the e-invoice uses the data the invoice was issued with. Add the data, then credit the invoice and issue a new one.

### Download E-Invoice Answers EINVOICE_NOT_AVAILABLE

Cause: the invoice has no e-invoice, because no default format was set when it was issued, or it is a draft.
Fix: set the **Default E-Invoice Format**. It applies to invoices issued after the change. An issued invoice keeps its decision: credit it and issue a new one when the customer needs an e-invoice.

### A Fleet Invoice Has No E-invoice

Cause: the **Default E-Invoice Format** was **None** when the invoice was issued.
Fix: choose a **Default E-Invoice Format** in **Settings** > **Payment** > **Invoices**. It applies to invoices issued after the change.

## Next Steps

- [Invoice Rules](https://www.evtivity.com/docs/csms/invoice-rules)
- [Fleets](https://www.evtivity.com/docs/csms/fleet-billing#billing-profile)
- [Error Codes](https://www.evtivity.com/api-reference/error-codes)
