Generated from https://www.evtivity.com/docs/csms/settings-invoices. Do not edit.

# Invoice Settings

Set the invoice options, the seller details and the bank details that invoices print.

## Invoices

**Permission:** `settings.system:read` to view the **Invoices** card, `settings.system:write` and access to all sites to change it. The **Invoice Templates** card needs `settings.invoiceTemplates:read` and access to all sites. The **Invoice Seller Details** and **Invoice Payment Information** cards need `settings.system:read` and access to all sites to view, and `settings.system:write` to change.

The **Invoices** card holds:

- **Payment Terms (days)** - the days from issue to the due date of a new invoice (0 to 365, default 30). 0 makes it due on issue. Setting `invoice.paymentTermsDays`.
- **Monthly Fleet Invoice Day** - the day of the month, in the system time zone, from which the monthly run invoices the previous month (1 to 28, default 1). It covers every fleet with automatic monthly invoice. Setting `fleet.invoiceRunDay`. See [Monthly Run](https://www.evtivity.com/docs/csms/fleet-monthly-run#monthly-run).
- **Attach the PDF to Driver Invoice Emails** - sends the invoice or credit note PDF with the driver's invoice email. While it is off (the default), the email links to the invoice instead. Setting `invoice.attachPdfToDriverEmail`. Fleet and member invoice emails always carry the PDF.
- **Default E-Invoice Format** - the e-invoice format every invoice and credit note issued from now on gets: ZUGFeRD / Factur-X, XRechnung (CII or UBL), Peppol BIS, PINT A-NZ, PINT SG, JP PINT, or **None** (the default, no e-invoice). The invoice emails carry it. Invoices issued earlier keep their e-invoice. Setting `invoice.einvoiceDefaultFormat`. See [E-Invoicing](https://www.evtivity.com/docs/csms/e-invoicing-setup#choose-the-default-format).

Below it come the **Invoice Seller Details** and **Invoice Payment Information** cards. The **Invoice Templates** card at the top of the tab has **Manage Templates**, which opens the invoice templates. See [Invoice Templates](#invoice-templates).

![Payment settings, Invoices tab](https://www.evtivity.com/screenshots/csms/settings-payment-terms.png)

## Invoice Seller Details

The **Invoice Seller Details** section sets what invoices print as the seller, in the "From" block under the company name and address of [Company Info](https://www.evtivity.com/docs/csms/settings-company). This covers driver invoices, credit notes, fleet invoices, and member invoices. Many countries require the seller's address and tax number on an invoice, for example the VAT ID on an EU invoice.

- **VAT ID** - your VAT identification number with its two-letter country prefix, for example `DE123456789`. Spaces are removed and letters are stored in upper case. A value without the country prefix, or longer than 16 characters, is refused. Use it for an EU VAT ID. Printed under its label.
- **VAT ID Label** - the label printed before the VAT ID, up to 40 characters. It prints exactly as you type it, in every invoice language. When empty, the invoice prints the template label in the invoice language: "VAT ID" on an English invoice, "USt-IdNr." on a German one.
- **Tax Number** - any other tax number: the number your tax office gave you, or a tax ID without a country prefix, such as a US EIN, up to 32 characters. Printed on its own line under the VAT ID.
- **Tax Number Label** - the label printed before the tax number, up to 40 characters, for example `EIN`. It prints exactly as you type it, in every invoice language. When empty, the invoice prints the template label in the invoice language: "Tax ID" on an English invoice, "Steuernummer" on a German one.
- **Company registration number** - for example your trade register entry.
- **Invoice contact email** and **Invoice contact phone** - contact details for questions about an invoice.
- **E-Invoice Endpoint Scheme** and **E-Invoice Endpoint ID** - your Peppol registration: the four-digit EAS code, for example `0088` (GLN), `9930` (German VAT ID), or `0151` (Australian ABN), and your ID in that scheme. Peppol BIS and PINT e-invoices need them. Enter both or neither. See [E-Invoicing](https://www.evtivity.com/docs/csms/e-invoicing-setup#peppol-endpoints).

Examples:

- A US company enters its EIN `12-3456789` in **Tax Number** and `EIN` in **Tax Number Label**, and leaves **VAT ID** empty. Its invoices print "EIN: 12-3456789".
- A German company enters its USt-IdNr. `DE123456789` in **VAT ID** and its Steuernummer `12/345/67890` in **Tax Number**, and leaves both labels empty. A German invoice prints "USt-IdNr.: DE123456789" and "Steuernummer: 12/345/67890", an English one "VAT ID" and "Tax ID".

Each field is one line of text. An empty field is left off the invoice. A new installation starts with every field empty. Changing these settings needs `settings.system:write` and access to all sites. Settings `company.vatId`, `company.vatIdLabel`, `company.taxNumber`, `company.taxNumberLabel`, `company.registrationNumber`, `company.invoiceEmail`, `company.invoicePhone`, `company.einvoiceEndpointScheme` and `company.einvoiceEndpointId`.

Every invoice keeps the seller details it was issued with. A change applies to invoices issued after it. Under **Missing Invoice Content** the section lists what German invoice rules (section 14 UStG) need and the settings still lack, for example neither a VAT ID nor a tax number. It is a warning only: invoices are still issued. The invoice detail page shows the same list for an issued invoice.

**Preview Invoice** opens the default [invoice template](#invoice-templates) on a sample driver invoice with the values of the form, before you save them. It shows to users with the `settings.invoiceTemplates:read` permission and access to all sites.

![Invoice seller details](https://www.evtivity.com/screenshots/csms/settings-invoice-seller.png)

## Invoice Payment Information

The **Invoice Payment Information** section sets the bank details that invoices print in a "Payment information" block below the totals. The block appears only when an IBAN is set, on driver invoices, fleet invoices, member invoices, and credit notes.

- **Account holder** - the name of the account owner. Leave it empty to print the company name.
- **IBAN** - enter it with or without spaces. It is stored without spaces in upper case and printed in groups of four. An IBAN with a wrong check digit is refused.
- **BIC** - 8 or 11 characters. Optional.
- **Bank name** - optional.
- **EPC QR code on EUR invoices** - on by default. Prints a QR code (EPC069-12, SEPA credit transfer) that banking apps scan to fill in the account holder, the IBAN, the amount, and the invoice number.
- **Payment QR Code Without EPC** - a text or an `https://` link printed as a QR code on open invoices that get no EPC QR code: another currency than EUR, no IBAN, or the EPC code turned off. The variables `{invoiceNumber}`, `{amount}` and `{currency}` are filled in, for example `https://pay.example.com/?ref={invoiceNumber}&amount={amount}`. One line of at most 300 characters with the values filled in. Other link types, such as `http://`, are refused. Empty by default: no QR code. Paid invoices and credit notes never get a QR code.

What the block shows depends on the invoice:

- **Open invoice** - asks for a transfer of the total by the due date, with the invoice number as the payment reference, and lists the bank details. Fleet and member invoices paid by transfer get this block. The EPC QR code is added when the invoice is in EUR.
- **Paid invoice** - states that the invoice is paid, "by card" for a driver invoice paid by card when it was issued, and asks for no transfer, so nobody pays twice. A payment reference recorded with **Mark Paid** is printed.
- **Credit note** - states that no payment is due and that the amount is refunded or offset. No QR code.

The block is printed in the invoice language. A new installation starts with no bank details. Changing these settings needs `settings.system:write` and access to all sites. Settings `company.bankAccountHolder`, `company.iban`, `company.bic`, `company.bankName`, `invoice.epcQrEnabled` and `invoice.paymentQrFallback`. The section has the same **Preview Invoice** button as the seller details. An invoice keeps the bank details and QR code settings it was issued with.

## Invoice Templates

**Permission:** `settings.invoiceTemplates:read` / `settings.invoiceTemplates:write`, and access to all sites.

Invoice templates shape the invoice and credit note PDFs, set the invoice and credit note number patterns, and are checked against the invoice rules of your country. Open them from **Settings** > **Payment** > **Invoices** > **Invoice Templates** > **Manage Templates**. See [Invoice Templates](https://www.evtivity.com/docs/csms/invoice-templates), [Invoice Numbering](https://www.evtivity.com/docs/csms/invoice-numbering), [Line Table](https://www.evtivity.com/docs/csms/invoice-line-table), [Invoice Rules](https://www.evtivity.com/docs/csms/invoice-rules), and [E-Invoicing](https://www.evtivity.com/docs/csms/e-invoicing).
