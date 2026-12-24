Generated from https://www.evtivity.com/docs/csms/invoice-template-settings. Do not edit.

# Invoice Template Settings

Every style, block, seller, recipient and page number setting of an invoice template.

## Style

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
  - The address field is 85 by 45 mm, 20 mm from the left edge. From the top it sits at 27 to 72 mm (Form A) or 45 to 90 mm (Form B). Its top line holds a small sender line with the company name and address, and the recipient address sits below it.
  - The information block sits right of the address field, 125 mm from the left edge. It holds the seller details, the invoice or credit note number, and the status, dates, and service period.
  - The title and the body start below the address field.

  Later pages keep the standard layout.
- **Print Fold Marks** - shown for a DIN 5008 form. Check it to print the two fold marks and the hole mark on the left edge of the first page. The fold marks sit at 87 and 192 mm (Form A) or 105 and 210 mm (Form B) from the top, the hole mark at 148.5 mm. Leave it unchecked when your paper already carries them. Off by default.
- **Small Invoices up to 250 EUR** - leaves the recipient and the seller tax numbers off EUR invoices of at most 250 EUR gross, as section 33 UStDV allows. Off by default.
- **Seller Details on the Letterhead** - check it when the letterhead already prints the company name, address, and tax numbers. The invoice then leaves its seller block out. It needs a letterhead.

![Font picker in the Style section](https://www.evtivity.com/screenshots/csms/invoice-template-font.png)

## Body Blocks

**Body Blocks** sets the order of the blocks under the header: Intro Text, Line Table, Tax Summary, Totals, Credit Note Reference, Payment Details, Payment QR Code, and Closing Text. Show or hide a block and use **Move Up** and **Move Down**. The header (logo, title, invoice number, seller, recipient, dates) always prints.

No block is locked. The [invoice rules](https://www.evtivity.com/docs/csms/invoice-rules) decide what a template must show. For example, the German rules refuse a template that hides the Tax Summary, because section 14 UStG requires the net amount per tax rate.

## Seller Fields

**Seller Fields** lists the details printed under your company name: **Address**, **VAT ID**, **Tax Number**, **Registration Number**, **Invoice Email**, and **Invoice Phone**. The values come from [Invoice seller details](https://www.evtivity.com/docs/csms/settings-invoices#invoice-seller-details).

1. Check or clear **Print** for each field.
2. Use **Move Up** and **Move Down** to set the order.
3. In **Where to Print**, choose **Seller Block** or **Footer**. Footer fields print in the footer line, in list order, beside the footer text.

A field with an empty setting is left off the invoice. A reverse charge invoice always prints the seller VAT ID, even when the template hides it.

## Recipient Fields

**Recipient Fields** lists the details printed under the recipient name: **Street**, **Postal Code and City**, **State or Province**, **Country**, **Email**, **VAT ID**, and **Paying Fleet**. Check or clear **Print** for each field and move it up or down. The name always prints. A reverse charge invoice always prints the recipient VAT ID, even when the template hides it.

The seller and recipient addresses print in the postal order of their country: the street, then the city line, then the country. The US and Canada print "City, ST ZIP" on one line, for example "San Francisco, CA 94105". Australia prints "City STATE ZIP". Other countries print "ZIP City", with the state on its own line.

## Page Number

**Page Number Position** sets the corner of every page where "Page 1 of 2" prints: **Top Left**, **Top Right** (the default), **Bottom Left**, or **Bottom Right**. A page number at the bottom sits below the footer.
