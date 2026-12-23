Generated from https://www.evtivity.com/docs/csms/invoice-templates. Do not edit.

# Invoice Templates

Shape the invoice and credit note PDFs with templates, assign them to fleets and drivers, and check each change in a live preview.

On this page you create an invoice template, change how its invoices look, and choose which invoices use it.

## Overview

Invoice templates shape the invoice and credit note PDFs: style, colors, font, number format, page number, seller and recipient details, body blocks, line table, labels and texts per language, and an optional letterhead. A template also sets the invoice and credit note number patterns and the invoice rules it is checked against. EVtivity still computes every amount, tax rate and tax amount.

Open the templates from **Settings** > **Payment** > **Invoices** > **Invoice Templates** > **Manage Templates**, or open the Invoices sub-tab directly at `/settings?tab=payment&sub=invoices`.

The list shows each template with its style, revision, status, and when it was updated. Two system templates come with every installation: **Standard** (Classic style) and **Modern** (Modern style). Standard is the default until you make another template the default. Check **Show Archived** to list archived templates too.

Every invoice uses the template assigned to its fleet or driver, else the default template. A fleet invoice, the fleet's member invoices, and their credit notes use the fleet's template. A driver invoice uses the driver's template. See [Fleets](https://www.evtivity.com/docs/csms/fleet-invoices#invoice-template-and-discount) and [Drivers](https://www.evtivity.com/docs/csms/drivers#invoice-template). An issued invoice keeps the template revision, seller details, bank details, logo, and footer it was issued with, so its PDF never changes.

The template pages cover these topics:

- [Invoice Numbering](https://www.evtivity.com/docs/csms/invoice-numbering) - the number patterns, counter resets, and how numbers stay unique.
- [Line Table](https://www.evtivity.com/docs/csms/invoice-line-table) - the columns, their widths and formats, the description, and up to five custom text columns.
- [Invoice Rules](https://www.evtivity.com/docs/csms/invoice-rules) - the per-country rules every template and every issued invoice is checked against.
- [E-Invoicing](https://www.evtivity.com/docs/csms/e-invoicing) - structured e-invoices made from issued invoices.

## Before You Start

- You need the `settings.invoiceTemplates:read` permission to view templates and `settings.invoiceTemplates:write` to change them, with access to all sites.
- Set the company country in **Settings** > **Company**. The invoice rules use it. See [Company Info](https://www.evtivity.com/docs/csms/settings-company).
- Uploading a letterhead needs file storage. See [Storage](https://www.evtivity.com/docs/csms/settings-storage).

## Create a Template

1. Click **New Template**.
2. Enter a **Name** and pick a template in **Start From**, for example Standard or Modern. The new template copies its current settings.
3. Click **New Template**. The template page opens on the **Editor** tab.

## Edit a Template

The editor shows the form on the left and the **Live Preview** on the right. On a narrow screen, switch between the **Edit** and **Preview** tabs. Each save adds a new revision. The page shows the current revision number. Invoices already issued keep their revision.

Every section below **Invoice Language** starts closed. Click the title of a section to open it, and click it again to close it. A closed section shows how many problems and warnings it holds in the picked language, so nothing stays hidden.

### Invoice Language

The **Invoice Language** picker at the top of the editor sets the language you edit: English, German, Spanish, Chinese (Simplified), or Chinese (Traditional). The labels, texts, column captions, and the live preview all show this language. The live preview header has the same picker, and both change together.

The picker starts in the language of the CSMS interface (English when that is not an invoice language) and follows it when you switch the interface language, until you pick an invoice language yourself. Switching keeps the changes of every language, and **Save** saves all of them.

Problems and warnings show per language. The editor lists the ones of the picked language and those that apply to every language. A line under each list names the other languages that need fixes, for example "Other invoice languages need fixes too: German. Pick the language at the top of the editor." Both pickers mark each such language with its counts, for example "German (1 problem, 1 warning)".

![Invoice Language picker at the top of the editor](https://www.evtivity.com/screenshots/csms/invoice-template-language-picker.png)

### Style

- **Style** - **Classic** (the standard layout) or **Modern** (an accent bar at the top, the title and table headers in the accent color, and a lighter table).
- **Accent Color** - the color of the Modern style title, table headers, and the bar at the top. Invoice emails also use it. The Modern style refuses a color with less than 4.5:1 contrast on white, because its captions would be hard to read.
- **Font** - the font of the whole invoice, in two groups:
  - **Sans-Serif**: **Helvetica**, **Noto Sans**, **Inter**, **Roboto**, **Open Sans**, **IBM Plex Sans**.
  - **Serif**: **Noto Serif**, **Source Serif 4**, **Merriweather**.

  Helvetica prints Western European letters only. Every other font also prints Latin Extended, Greek, and Cyrillic letters. Merriweather has no Greek letters, so Greek text prints in Noto Sans. Chinese invoices always use Noto Sans CJK. Every font has regular, bold, italic, and bold italic faces, and all fonts are open source (SIL Open Font License), except Helvetica, a standard PDF font.
- **Number Format** - **As the Invoice Language**, `1.234,56`, `1,234.56`, `1 234,56`, or `1'234.56`. It sets the separators of amounts, kWh, quantities, and tax rates. The currency symbol and its place follow the invoice language. The form shows an example amount.
- **Logo Position** - **Left** or **Right**, for the Modern style. The Classic style always draws the logo on the left. The logo itself is the PDF logo of [PDF branding](https://www.evtivity.com/docs/csms/settings-company#pdf-branding).
- **Address Window** - **Standard**, **DIN 5008 Form A**, or **DIN 5008 Form B**. A DIN 5008 form lays out the first page for a German window envelope:
  - The letterhead takes the top 27 mm (Form A) or 45 mm (Form B). The logo is scaled down to fit it.
  - The address field is 85 by 45 mm, 20 mm from the left edge, at 27 to 72 mm (Form A) or 45 to 90 mm (Form B) from the top. Its top line holds a small sender line with the company name and address, and the recipient address sits below it.
  - The information block right of the address field, 125 mm from the left edge, holds the seller details, the invoice or credit note number, and the status, dates, and service period.
  - The title and the body start below the address field.

  Later pages keep the standard layout.
- **Print Fold Marks** - shown for a DIN 5008 form. Check it to print the two fold marks (Form A at 87 and 192 mm, Form B at 105 and 210 mm from the top) and the hole mark (148.5 mm) on the left edge of the first page. Leave it unchecked when your paper already carries them. Off by default.
- **Small Invoices up to 250 EUR** - leaves the recipient and the seller tax numbers off EUR invoices of at most 250 EUR gross, as section 33 UStDV allows. Off by default.
- **Seller Details on the Letterhead** - check it when the letterhead already prints the company name, address, and tax numbers. The invoice then leaves its seller block out. It needs a letterhead.

![Font picker in the Style section](https://www.evtivity.com/screenshots/csms/invoice-template-font.png)

### Body Blocks

**Body Blocks** sets the order of the blocks under the header: Intro Text, Line Table, Tax Summary, Totals, Credit Note Reference, Payment Details, Payment QR Code, and Closing Text. Show or hide a block and use **Move Up** and **Move Down**. The header (logo, title, invoice number, seller, recipient, dates) always prints.

No block is locked. The [invoice rules](https://www.evtivity.com/docs/csms/invoice-rules) decide what a template must show. For example, the German rules refuse a template that hides the Tax Summary, because section 14 UStG requires the net amount per tax rate.

### Seller Fields

**Seller Fields** lists the details printed under your company name: **Address**, **VAT ID**, **Tax Number**, **Registration Number**, **Invoice Email**, and **Invoice Phone**. The values come from [Invoice seller details](https://www.evtivity.com/docs/csms/settings-invoices#invoice-seller-details).

1. Check or clear **Print** for each field.
2. Use **Move Up** and **Move Down** to set the order.
3. In **Where to Print**, choose **Seller Block** or **Footer**. Footer fields print in the footer line, in list order, beside the footer text.

A field with an empty setting is left off the invoice. A reverse charge invoice always prints the seller VAT ID, even when the template hides it.

### Recipient Fields

**Recipient Fields** lists the details printed under the recipient name: **Street**, **Postal Code and City**, **State or Province**, **Country**, **Email**, **VAT ID**, and **Paying Fleet**. Check or clear **Print** for each field and move it up or down. The name always prints. A reverse charge invoice always prints the recipient VAT ID, even when the template hides it.

The seller and recipient addresses print in the postal order of their country: the street, then the city line, then the country. The US and Canada print "City, ST ZIP" on one line, for example "San Francisco, CA 94105". Australia prints "City STATE ZIP". Other countries print "ZIP City", with the state on its own line.

### Page Number

**Page Number Position** sets the corner of every page where "Page 1 of 2" prints: **Top Left**, **Top Right** (the default), **Bottom Left**, or **Bottom Right**. A page number at the bottom sits below the footer.

### Labels and Texts

- **Labels** - the wording printed on the invoice, in the language of the [Invoice Language](#invoice-language) picker. Each field shows the standard wording as its placeholder. **Reset to Default** puts it back. Every label needs text in every language.
- **Texts** - the **Intro Text**, **Closing Text**, and **Footer Text** in the picked language, with bold, italic, and lists, and **Insert Variable** for the customer name, invoice number, issue date, service period, billed month, due date, total, company name, or fleet name. An empty footer text prints the PDF footer of [PDF branding](https://www.evtivity.com/docs/csms/settings-company#pdf-branding).
- **Exemption Note for 0% Tax** - prints on every invoice with a 0% line: under the tax summary, or under the line table when the tax summary is hidden. Name the exemption that applies. See [Exemption note](https://www.evtivity.com/docs/csms/invoice-rules#exemption-note).

### Save the Template

Click **Save**. A save that the template cannot pass is refused, with each reason under **Fix These Before Saving**: a missing item the invoice rules require, an invalid number pattern, a column that is too narrow, a variable that does not exist, an empty label, or seller details left to a missing letterhead. Warnings under **Please Check** do not block the save. When a refused save names another language, pick it in [Invoice Language](#invoice-language) to see its reasons. A refused save opens every section that holds one of its reasons.

## Letterhead

A letterhead is one PDF of one or two A4 pages, at most 2 MB, printed under the invoice. Page 1 lies under the first invoice page. Page 2, else page 1, lies under the following pages.

1. Click **Upload Letterhead** and choose the PDF.
2. EVtivity checks the file and stores a clean copy. A file that is encrypted, has more than two pages, has a page that is not A4, or holds forms, links, scripts, or attachments is refused with the reason.
3. Set **Space Above the Content (mm)** and **Space Below the Content (mm)** (0 to 100) to keep the letterhead's own header and footer free.
4. Save the template.

**Remove Letterhead** takes it off the template. The ZUGFeRD e-invoice PDF also draws the letterhead. See [E-Invoicing](https://www.evtivity.com/docs/csms/e-invoicing#zugferd-and-the-letterhead).

## Live Preview

The live preview shows the exact PDF the server renders for the unsaved template, with the real page breaks, fonts, letterhead, and QR code. It updates shortly after each change. The preview shows the language of the [Invoice Language](#invoice-language) picker, which also sits in the preview header. **Preview With** picks a sample invoice (driver, fleet, member, credit note, small invoice, or 40 lines) or a **Real Invoice** by its invoice number. A real invoice needs the `invoices:read` permission. **Download Test PDF** saves the shown PDF. The preview shows up to 10 pages. A preview is never stored and changes nothing.

## Default, Archive, and History

- **Make Default** makes the template the default of every invoice without an assigned template.
- **Archive** hides the template from new assignments. Issued invoices keep it. The default template, the system templates, and a template that a fleet or driver uses cannot be archived. The page shows how many fleets and drivers use it. **Restore** brings an archived template back.
- The **History** tab lists who created the template, saved each revision, changed the default, archived, or restored it.

## Exemption Note Missing Banner

The Invoice Templates page shows a red **Exemption Note Missing** banner when an active tariff bills at 0% tax and a template that issues invoices lacks the exemption note its invoice rules require in at least one language. A template issues invoices when it is the default or assigned to a fleet or driver. The banner names each template. Invoices still issue, and each one fires the Grafana alert **Invoice Issued Without Exemption Note**. Open each template and add the note in every invoice language.

## Next Steps

- [Invoice Numbering](https://www.evtivity.com/docs/csms/invoice-numbering)
- [Line Table](https://www.evtivity.com/docs/csms/invoice-line-table)
- [Invoice Rules](https://www.evtivity.com/docs/csms/invoice-rules)
