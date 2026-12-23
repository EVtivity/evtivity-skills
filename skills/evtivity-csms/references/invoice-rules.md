Generated from https://www.evtivity.com/docs/csms/invoice-rules. Do not edit.

# Invoice Rules

The per-country invoice rules profiles that check every invoice template and every issued invoice for the content the law requires.

On this page you learn what each invoice rules profile checks, how to read the checklist in the template editor, and what happens when an invoice misses a required item.

## Overview

An invoice rules profile is a list of the items an invoice must or should show in a country, each with its legal source. Every [invoice template](https://www.evtivity.com/docs/csms/invoice-templates) is checked against one profile:

- When you save the template. A missing **Required** item refuses the save. A missing **Recommended** item only warns.
- When an invoice or credit note is issued. A missing **Required** item refuses the issue with `INVOICE_RULES_MISSING`, so no incomplete invoice is ever issued.

The profiles describe the law as researched for EVtivity. They are not legal advice. Check your invoices with your tax advisor.

## Choose the Profile

The **Invoice Rules** card in the template editor holds the **Rules Profile**:

- **Automatic (country)** - the default. EVtivity picks the profile from the company country in **Settings** > **Company**: Germany, the United Kingdom (including Northern Ireland), Australia, and Canada get their own profile, the other EU member states get **European Union**, and every other country gets **General (warnings only)**. Without a company country, the editor shows **Automatic (no company country)** and uses General.
- **European Union**, **Germany**, **United Kingdom**, **Australia**, **Canada**, or **General (warnings only)** - a fixed profile, whatever the company country.

**Checked against** under the picker names the profile in use.

## The Profiles

| Profile | Legal basis | Full invoice from | Required items | Recommended items |
|---|---|---|---|---|
| European Union | VAT Directive 2006/112/EC, Art. 226 | Above EUR 100 gross | 18 | 2 |
| Germany | Section 14 (4) UStG, section 33 UStDV | Business recipients above EUR 250 gross | 19 | 2 |
| United Kingdom | VAT Regulations 1995, reg 14 and 16 | Above GBP 250 gross, or with a 0% line | 16 | 1 |
| Australia | GST Act 1999, s 29-70 | Recipient from AUD 1,000 | 9 | 2 |
| Canada | SOR/91-45, s 3 | CAD 100 and CAD 500 bands | 9 | 0 |
| General | NIST Handbook 44, 3.40 (EV charging receipts) | - | 0 | 6 |

What each profile checks:

- **European Union** - seller name, address, and VAT ID, the issue date, the service date, the type of supply, and the tax amount on every invoice. Above EUR 100 gross also the recipient name and address, the invoice number, the quantity, the unit price, the net amount per tax rate, and the tax rate. The recipient VAT ID and the reverse charge note on a reverse charge invoice, the exemption note on a 0% line, and the reference to the credited invoice on a credit note. The total and the currency item are recommended.
- **Germany** - seller name and address, the issue date, the type of supply, the quantity, and the tax rate on every invoice. For a business recipient above EUR 250 gross also the seller tax number or VAT ID, the recipient name and address, the invoice number, the service date, the net amount per tax rate, and the tax amount. Up to EUR 250 the total. The seller VAT ID, the recipient VAT ID, and the reverse charge note on a reverse charge invoice, the exemption note on a 0% line, and the credit note reference. The unit price and the currency item are recommended.
- **United Kingdom** - seller name, address, and VAT number, the service date, the type of supply, and the tax rate on every invoice. Above GBP 250 gross or with a 0% line also the recipient name and address, the invoice number, the issue date, the quantity, the unit price, the net amount per line, and the tax amount. Up to GBP 250 the total. The reverse charge note on a reverse charge invoice. The currency item is recommended.
- **Australia** - seller name and ABN, the issue date, the type of supply, the quantity, the total, and the tax amount. The recipient name from AUD 1,000. The tax status of each line on an invoice with a 0% line. The heading "Tax Invoice" and the currency item are recommended.
- **Canada** - seller name, the issue date, and the total. From CAD 100 also the GST/HST registration number, the tax amount, and the tax status of each line on an invoice with a 0% line. From CAD 500 also the recipient name, the type of supply, and the payment terms.
- **General** - warns when the invoice does not show the business name, the charging location, the energy quantity, the unit price, the EVSE ID, or the total, as NIST Handbook 44 lists for EV charging receipts in the US states that adopted it.

## Read the Checklist

The **Checklist** in the **Invoice Rules** card lists every item of the profile, live as you edit the template. Each row shows:

- The status: **Shown**, **Missing**, **Checked at issue** (it depends on the invoice, for example a reverse charge invoice), or **Not required**.
- **Required** or **Recommended**.
- When it applies, for example business recipients above EUR 250 gross, or a reverse charge invoice.
- The legal source, for example "Source: § 14 Abs. 4 Nr. 8 UStG".

At save, the editor checks the strictest case: a business recipient above every limit. What counts as shown:

- Seller details printed in the seller block or the footer, or left to a letterhead with **Seller Details on the Letterhead**.
- Columns, description parts, and custom text variables, while the Line Table block is visible. The energy in the description or the Energy (kWh) column counts as the quantity. The Price per kWh column counts as the unit price.
- The Tax Summary (net amount per tax rate), Totals, Payment Details (payment terms), and Credit Note Reference blocks.
- The exemption note text of the invoice language.

Example: a German template hides the Tax Summary block. The checklist shows "Net amount per tax rate (Tax Summary)" as **Missing**, and the save is refused with "The invoice rules require: Net amount per tax rate (Tax Summary)."

## Exemption Note

The **Exemption Note for 0% Tax** names why a line carries no tax. The European Union and Germany profiles require it on an invoice with a 0% line. The Australia and Canada profiles accept it, or a Tax Rate column, as the tax status of each line.

- While an active tariff bills at 0% tax or has no tax rate, the template save is refused when the note is empty in any invoice language and the profile requires it. Under every profile, one warning also names each language with an empty note.
- Without such a tariff, the save does not check the note. The issue checks it for the invoice language.
- An invoice or credit note with a 0% line and no note is still issued. EVtivity logs a warning, the Grafana alert **Invoice Issued Without Exemption Note** fires, and the Invoice Templates page shows the **Exemption Note Missing** banner.

## Reverse Charge

A fleet with **Reverse Charge** on its billing profile gets reverse charge invoices. See [E-Invoicing](https://www.evtivity.com/docs/csms/e-invoicing#reverse-charge). On such an invoice the template always prints the reverse charge note in the invoice language (for example "Reverse charge: the recipient is liable for the VAT." on an English invoice, "Steuerschuldnerschaft des Leistungsempfängers" on a German one), in place of the exemption note. It also prints the seller VAT ID and the recipient VAT ID, even when the template hides them. The small invoice rules never apply to a reverse charge invoice.

## Currency Warning

The EU, German, UK, and Australian rules ask for the tax amount in the national currency when an invoice is in another currency. EVtivity does not print a converted tax amount. So the template save shows a warning while the company currency differs from the profile's national currency, for example a German company billing in USD. Invoices in that currency are still issued, and each issue logs a warning.

## When an Issue Is Refused

When an invoice or credit note misses a **Required** item at issue:

- No invoice is created, no session is marked as billed, and the invoice number is given back.
- The API answers `409 INVOICE_RULES_MISSING` with the profile and the missing items and their sources.
- The Grafana alert **Invoice Issue Refused** fires. The error logs of the API and the worker name the template and what to fix.

Fix: open the template named in the log, fix the items marked **Missing**, save it, and issue the invoice again.

## Next Steps

- [E-Invoicing](https://www.evtivity.com/docs/csms/e-invoicing)
- [Invoice Templates](https://www.evtivity.com/docs/csms/invoice-templates)
