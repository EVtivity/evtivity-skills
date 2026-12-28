Generated from https://www.evtivity.com/docs/setup/branding-company. Do not edit.

# Set Up Your Company Branding

Set your logo, name, colors, invoices, currency, tax display, legal documents and analytics IDs.

## Before You Start

- The `settings.system:write` permission and access to all sites. Legal documents need `legalDocuments:write`.
- Your logo, favicon and share image as files of at most 512 KB each.
- The texts of your Privacy Policy and Terms of Service.

## Company Branding

1. Go to Settings &rarr; Company Info.
2. Fill in the fields of the table below.
3. Click **Save**.

| Field | Where it shows |
|---|---|
| Company Name | Email subjects, portal header, dashboard sidebar, receipts |
| Logo | Portal and dashboard login screens, dashboard sidebar. Emails show the company name only. |
| QR Code Icon | Center of every station QR code (SVG only) |
| Favicon | Portal browser tab |
| Social Share Image | Social media link previews |
| Brand Color | Browser bar color on phones, default front plate color of chargers in the 3D site layout |
| Currency | Currency for all tariffs, card charges, and invoices |
| Prices in the driver portal | Prices shown excluding tax (net) or including tax (gross) in the portal, mobile app, and station screens |
| Contact / Support email | Email footers, support pages |
| Support Phone | Email footers, station faulted-state display |
| Street, City, State, ZIP, Country | Email footers |

![Company Info settings with logo, QR code icon, favicon and brand color](https://www.evtivity.com/screenshots/csms/settings.png)

Image upload limits: 512 KB per file, as PNG, JPEG, WebP, GIF or SVG. A file the browser cannot show as a picture is refused. SVG recommended for the logo and QR icon (scales without artifacts).

**Brand Color** takes a hex value (e.g., `#0f7a3e`). It does not change the colors of buttons, links or other parts of the UI.

### Invoices

Invoice and credit note PDFs carry your brand in two places:

- **PDF branding** (Settings &rarr; Company Info): the logo and the footer of every PDF. See [PDF branding](https://www.evtivity.com/docs/csms/settings-company#pdf-branding).
- **Invoice templates** (Settings &rarr; Payment &rarr; Invoices &rarr; Invoice Templates): the Classic or Modern style, the accent color, the font and the number format. A template also sets the order of the body blocks, the line table columns, and the labels and texts in each invoice language. An optional PDF letterhead lies under every page. Make your template the default, or assign templates per fleet or driver. The live preview shows the exact PDF while you edit. See [Invoice Templates](https://www.evtivity.com/docs/csms/settings-invoices#invoice-templates).

Set the seller details (VAT ID, tax number, registration number, invoice contact) and the bank details under Settings > Payment > Invoices too. See [Invoice seller details](https://www.evtivity.com/docs/csms/settings-invoices#invoice-seller-details). Each invoice keeps the branding it was issued with, so set them before you issue the first invoices.

## Currency and Tax

Settings &rarr; Company Info &rarr; Currency sets the one currency for the network. Tariffs, card charges, and invoices all use it. Tariffs do not carry their own currency. Set it before you create tariffs: a later change converts no amounts.

Settings &rarr; Company Info &rarr; **Prices in the driver portal** sets whether drivers see prices excluding tax (net) or including tax (gross). It applies to the portal, the mobile app and station screens. Drivers can override it in their account. Operators in the EU and UK usually need gross prices. The setting changes only the display: the amount charged is the same.

Settings &rarr; Payment &rarr; General selects the payment provider (Stripe or Adyen) and sets the default pre-auth amount and platform fee. The Stripe and Adyen tabs carry each provider's keys. A site can use its own Stripe Connect account, pre-auth amount, and platform fee: turn on its own payment settings in Settings &rarr; Payment &rarr; Site Configurations. This lets a single CSMS instance route revenue to different bank accounts per site - useful when sites are owned by different LLCs under the same network.

Tax rates are tariff-level (Pricing &rarr; pricing group &rarr; tariff). Set the appropriate rate per jurisdiction. Settings &rarr; Company Info &rarr; **Tariff prices are entered** sets whether tariff prices exclude or include tax. When they exclude it, the rate is added when a session is billed. When they include it, the tax is taken out. Invoices state the net amount and the tax per rate.

## Legal Documents

Settings &rarr; Legal Documents:

Two built-in documents drivers read in the portal and the mobile app:

- Privacy Policy
- Terms of Service

You can add up to 18 more, for example charging rules. Each document is published as a version, with its text per language. The portal and the app show the text in the driver's language, and the English text for a language without its own text. Until you publish the first version, the portal shows the built-in template. Supported languages: English, German, Spanish, Simplified Chinese, Traditional Chinese.

For each document, choose whether drivers must accept it, acknowledge it, or only see it. Every document starts at **Show Only**. Drivers answer at registration and again when you publish a version that asks them. See [Legal Documents](https://www.evtivity.com/docs/csms/legal-documents).

Have your legal team draft these before launch and replace every bracketed placeholder of the template. The portal's footer links to them, and most regulators require both for paid charging.

## Analytics

Settings &rarr; Marketing:

- **Portal GTAG Measurement ID** - GA4 measurement ID for the driver portal (e.g., `G-XXXXXXXXXX`).
- **CSMS GTAG Measurement ID** - GA4 measurement ID for the operator dashboard.

Both are optional and empty at first. The portal asks each visitor before it loads Google Analytics. See [Google Analytics](https://www.evtivity.com/docs/csms/settings-google-analytics) for what Google receives.

## Next Steps

- [Brand Your Messages](https://www.evtivity.com/docs/setup/branding-messages) to send emails and SMS under your own name.
- [Company Settings](https://www.evtivity.com/docs/csms/settings-company) for every field of the Company Info tab.
- [Legal Documents](https://www.evtivity.com/docs/csms/legal-documents) to publish your first version.
