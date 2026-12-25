Generated from https://www.evtivity.com/docs/csms/e-invoicing. Do not edit.

# E-Invoicing

Structured EN 16931 e-invoices (ZUGFeRD, Factur-X, XRechnung, Peppol BIS, PINT) in one default format, made from issued invoices, sent by email and offered for download.

An e-invoice is an invoice in a structured format that accounting software reads without typing, following the European standard EN 16931. EVtivity makes it from the issued invoice or credit note, so it states the same amounts as the PDF.

You choose one **Default E-Invoice Format** for your company. Every invoice and credit note issued while it is set gets an e-invoice in that format: fleet invoices, member invoices, and driver invoices. The default is **None**: invoices are issued without an e-invoice. Neither fleets nor drivers choose a format.

EVtivity sends the e-invoice by email and offers it for download in the CSMS and the driver portal. Delivery through a Peppol network, a national platform, or a clearance system is up to you, through your own provider.

## In This Section

- [Set Up E-Invoicing](https://www.evtivity.com/docs/csms/e-invoicing-setup): Choose the default e-invoice format and enter the data of the seller and the fleets.
- [E-Invoice Obligations by Country](https://www.evtivity.com/docs/csms/e-invoicing-countries): The countries that require e-invoices for domestic business invoices, the format and the date.
- [Reverse Charge for a Fleet](https://www.evtivity.com/docs/csms/e-invoicing-reverse-charge): What changes on the invoices of a fleet that owes the VAT itself.
- [E-Invoice Data and Troubleshooting](https://www.evtivity.com/docs/csms/e-invoicing-troubleshooting): The data each format needs, and how to fix an e-invoice that could not be made.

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

Peppol BIS and the PINT formats name both parties by their Peppol endpoint (see [Peppol Endpoints](https://www.evtivity.com/docs/csms/e-invoicing-setup#peppol-endpoints)). XRechnung and ZUGFeRD name them by email.

## Driver and Member Invoices

Driver invoices and member invoices get the default format like fleet invoices. The e-invoice names the driver by email and needs the driver's billing country. Without one, the e-invoice is not made. Peppol BIS and PINT need an endpoint that drivers do not have, so choose ZUGFeRD / Factur-X or XRechnung when you invoice drivers.

## Email and Download

- Every invoice and credit note email (fleet, member, and driver) carries the e-invoice. A ZUGFeRD PDF replaces the plain PDF, so the recipient gets one PDF. For the XML formats (XRechnung, Peppol BIS, and PINT), the email carries the plain PDF and the XML file. A driver invoice email carries the XML file alone while **Attach the PDF to Driver Invoice Emails** is off.
- When the e-invoice cannot be made, the email carries the plain PDF.
- In the CSMS, the **E-Invoice** card on the invoice page shows the format, the reason, and **Ready** or **Missing**. **Download E-Invoice** downloads it. An invoice without an e-invoice offers no download, and the card says why.
- In the driver portal, **Download E-Invoice** appears on an invoice with an e-invoice.
- **Print** on the CSMS invoice page prints the invoice PDF, the same file **Download** saves.

The first e-invoice of an invoice is stored, so every download returns the same file.

### ZUGFeRD and the Letterhead

The ZUGFeRD PDF draws the template's letterhead, so the fleet email keeps your design. A letterhead that a PDF/A-3 file cannot carry is left out, and the PDF prints the seller details itself. Examples are fonts that are not embedded, CMYK colors, or an unreadable file.

## Next Steps

- [Invoice Rules](https://www.evtivity.com/docs/csms/invoice-rules)
- [Billing Profile](https://www.evtivity.com/docs/csms/fleet-billing-setup#billing-profile)
- [Error Codes](https://www.evtivity.com/api-reference/error-codes)
