Generated from https://www.evtivity.com/docs/csms/e-invoicing-troubleshooting. Do not edit.

# E-Invoice Data and Troubleshooting

The data each format needs, and how to fix an e-invoice that could not be made.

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
