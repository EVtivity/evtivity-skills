Generated from https://www.evtivity.com/docs/csms/e-invoicing. Do not edit.

# E-Invoicing

Structured EN 16931 e-invoices (ZUGFeRD, Factur-X, XRechnung, Peppol BIS, PINT) made from issued invoices, sent by email and offered for download.

On this page you set up e-invoices for fleets and drivers, learn which format each invoice gets, and fix an e-invoice that could not be made.

## Overview

An e-invoice is an invoice in a structured format that accounting software reads without typing, following the European standard EN 16931. EVtivity makes it from the issued invoice or credit note, so it states the same amounts as the PDF.

An invoice gets an e-invoice when:

- the law of your company's country requires one for the invoice (reason **Required by law**), or
- the fleet chose a format, or the driver opted in (reason **Requested by the customer**).

EVtivity sends the e-invoice by email and offers it for download in the CSMS and the driver portal. Delivery through a Peppol network, a national platform, or a clearance system is up to you, through your own provider.

## Formats

| Format | File | Use |
|---|---|---|
| ZUGFeRD / Factur-X (PDF) | A PDF/A-3 with the XML inside (ZUGFeRD 2.5, Factur-X 1.09, EN 16931 profile) | Germany and France business invoices, driver opt-in |
| XRechnung (CII XML) | XML file (XRechnung 3.0, CII syntax) | German public buyers and buyers who ask for XRechnung |
| XRechnung (UBL XML) | XML file (XRechnung 3.0, UBL syntax) | The same, in the UBL syntax |
| Peppol BIS Billing 3.0 (UBL XML) | XML file | Peppol countries, for example Belgium, Norway, and Slovakia |
| PINT A-NZ (UBL XML) | XML file | Australia and New Zealand |
| PINT SG (UBL XML) | XML file | Singapore (InvoiceNow) |
| JP PINT (UBL XML) | XML file | Japan |

Peppol BIS and the PINT formats name both parties by their Peppol endpoint (see [Peppol Endpoints](#peppol-endpoints)). XRechnung and ZUGFeRD name them by email.

## Which Invoices Get an E-Invoice

### Required by Law

EVtivity makes an e-invoice without a choice when your company country has a domestic business-to-business obligation and a format EVtivity makes. It applies to fleet invoices whose fleet has its billing country in your country, or no billing country, from the start date in your country's time zone:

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

Germany applies from 2027-01-01 to every issuer. A German invoice of at most EUR 250 gross gets no e-invoice by law.

In Belgium, France, Norway, Slovakia, and Singapore the law also requires delivery through a network or platform. EVtivity makes the file. Your customer's access point or approved platform delivers it. Mandate dates change often. EVtivity reviews them with each release.

Driver invoices and member invoices go to consumers. The law never requires an e-invoice for them in EVtivity.

### Requested by the Customer

- A fleet with a chosen **E-Invoice Format** gets that format on every fleet invoice. A chosen format also replaces the format the law picks.
- A driver who opted in gets a ZUGFeRD / Factur-X PDF on each driver invoice and member invoice. See [Driver Opt-In](#driver-opt-in).

A credit note gets the same format as the invoice it credits.

## Set Up the Seller

1. Go to **Settings** > **Company**.
2. Pick the **Country** from the list. EVtivity stores it as the two-letter ISO code.
3. In **Invoice Seller Details**, enter the **VAT ID** with its country prefix (for example `DE123456789`) or the **Tax Number**, and the **Invoice contact email** or **Invoice contact phone**. XRechnung needs the email or the phone.
4. For Peppol BIS and PINT, enter the **E-Invoice Endpoint Scheme** and **E-Invoice Endpoint ID** of your Peppol registration.
5. Save.

Every e-invoice uses the seller details the invoice was issued with. See [Invoice seller details](https://www.evtivity.com/docs/csms/settings#invoice-seller-details).

## Set Up a Fleet

1. Open the fleet and go to the **Billing** tab.
2. Click **Edit** on the **Billing Profile** card.
3. Enter the billing country, address, and **VAT ID or tax ID**.
4. In **E-Invoice Format**, keep **Automatic (country rules)** or choose a format.
5. In **Buyer Reference**, enter the reference the fleet asks you to quote, for example the Leitweg-ID of a German public buyer. When it is empty, the e-invoice quotes the fleet ID.
6. For Peppol BIS and PINT, enter the fleet's **Endpoint Scheme** and **Endpoint ID**.
7. Save.

The format and buyer reference apply to fleet invoices issued after the change. A fleet manager with the **Manage Fleet Billing Profile** permission can also set the format, buyer reference, and endpoint of its fleets. Reverse charge stays with operators.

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

## Driver Opt-In

Drivers turn e-invoices on themselves in the driver portal, under **Personal Info** > **E-Invoices** > **Send me e-invoices**. See [Account](https://www.evtivity.com/docs/portal/account#e-invoices).

- It applies to invoices issued after the change, driver invoices and member invoices.
- The format is ZUGFeRD / Factur-X: a PDF any reader opens, with the invoice data inside.
- The driver downloads it with **Download E-Invoice** on the invoice page. The driver invoice email does not change.
- The driver needs a billing country. Without one, the e-invoice is not made.

Operators cannot change a driver's choice.

## Email and Download

- The fleet invoice and credit note email carries the ZUGFeRD PDF in place of the plain PDF, so the fleet gets one PDF. For the XML formats (XRechnung, Peppol BIS, and PINT), the email carries the plain PDF and the XML file.
- When the e-invoice cannot be made, the email carries the plain PDF.
- In the CSMS, the **E-Invoice** card on the invoice page shows the format, the reason, and **Ready** or **Missing**. **Download E-Invoice** downloads it. **Download As** downloads any format for any issued invoice, also an invoice issued before e-invoicing. A format made this way is not stored and not sent.
- In the driver portal, **Download E-Invoice** appears on an invoice with an e-invoice.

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

### The E-Invoice card shows Missing

Cause: data the format needs was missing when the invoice was issued, or the file could not be made.
Check: click **Download E-Invoice**. The error `EINVOICE_DATA_INCOMPLETE` lists the missing data, for example the recipient country.
Fix: the PDF invoice is not affected. An e-invoice that failed for another reason is tried again every day and on every download. Data missing from the issued invoice stays missing, because the e-invoice uses the data the invoice was issued with. Add the data, then credit the invoice and issue a new one.

### Download E-Invoice answers EINVOICE_NOT_AVAILABLE

Cause: the invoice has no e-invoice, or it is a draft.
Fix: use **Download As** and pick a format.

### A fleet invoice has no e-invoice

Cause: the fleet uses **Automatic (country rules)** and the law does not require one for this invoice, for example a German invoice of EUR 250 gross or less, or a fleet in another country.
Fix: choose an **E-Invoice Format** on the fleet's billing profile. It applies to invoices issued after the change.

## Next Steps

- [Invoice Rules](https://www.evtivity.com/docs/csms/invoice-rules)
- [Fleets](https://www.evtivity.com/docs/csms/fleets#billing-profile)
- [Error Codes](https://www.evtivity.com/api-reference/error-codes)
