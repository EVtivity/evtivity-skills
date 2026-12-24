Generated from https://www.evtivity.com/docs/csms/invoice-rules-profiles. Do not edit.

# Invoice Rules Profiles

The legal basis and the required and recommended items of each invoice rules profile.

| Profile | Legal basis | Full invoice from | Required items | Recommended items |
|---|---|---|---|---|
| European Union | VAT Directive 2006/112/EC, Art. 226 | Above EUR 100 gross | 18 | 2 |
| Germany | Section 14 (4) UStG, section 33 UStDV | Business recipients above EUR 250 gross | 19 | 2 |
| United Kingdom | VAT Regulations 1995, reg 14 and 16 | Above GBP 250 gross, or with a 0% line | 16 | 1 |
| Australia | GST Act 1999, s 29-70 | Recipient from AUD 1,000 | 9 | 2 |
| Canada | SOR/91-45, s 3 | CAD 100 and CAD 500 bands | 9 | 0 |
| General | NIST Handbook 44, 3.40 (EV charging receipts) | - | 0 | 6 |

What each profile checks:

- **European Union** - seller name, address, and VAT ID, the issue date, the service date, the type of supply, and the tax amount on every invoice. Above EUR 100 gross also the recipient name and address, the invoice number, the quantity, the unit price, the net amount per tax rate, and the tax rate. On a reverse charge invoice, the recipient VAT ID and the reverse charge note. On a 0% line, the exemption note. On a credit note, the reference to the credited invoice. The total and the currency item are recommended.
- **Germany** - seller name and address, the issue date, the type of supply, the quantity, and the tax rate on every invoice. For a business recipient above EUR 250 gross also the seller tax number or VAT ID, the recipient name and address, and the invoice number. The same case needs the service date, the net amount per tax rate, and the tax amount. Up to EUR 250 the total. The seller VAT ID, the recipient VAT ID, and the reverse charge note on a reverse charge invoice, the exemption note on a 0% line, and the credit note reference. The unit price and the currency item are recommended.
- **United Kingdom** - seller name, address, and VAT number, the service date, the type of supply, and the tax rate on every invoice. Above GBP 250 gross or with a 0% line also the recipient name and address, the invoice number, and the issue date. The same case needs the quantity, the unit price, the net amount per line, and the tax amount. Up to GBP 250 the total. The reverse charge note on a reverse charge invoice. The currency item is recommended.
- **Australia** - seller name and ABN, the issue date, the type of supply, the quantity, the total, and the tax amount. The recipient name from AUD 1,000. The tax status of each line on an invoice with a 0% line. The heading "Tax Invoice" and the currency item are recommended.
- **Canada** - seller name, the issue date, and the total. From CAD 100 also the GST/HST registration number, the tax amount, and the tax status of each line on an invoice with a 0% line. From CAD 500 also the recipient name, the type of supply, and the payment terms.
- **General** - warns when the invoice does not show the business name, the charging location, the energy quantity, the unit price, the EVSE ID, or the total. NIST Handbook 44 lists these for EV charging receipts in the US states that adopted it.
