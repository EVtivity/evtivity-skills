Generated from https://www.evtivity.com/docs/csms/settings-company. Do not edit.

# Company Settings

Set the company name, address, currency, tax calculation, price display and PDF branding.

**Permission:** `settings.system:read` / `settings.system:write`

Company branding, contact information, and SEO configuration.

**Branding:**

- **Logo** - upload a logo image. Displayed in the CSMS, on the sign-in pages and in the driver portal. Emails show the company name only, and PDFs have [their own logo](#pdf-branding).
- **QR Code Icon** - upload an SVG icon that appears in the center of station QR codes. Includes a live QR preview.
- **Favicon** - upload a custom favicon image for the portal.
- **Social Share Image** - upload an Open Graph image for social media link previews.

The logo, the favicon and the share image take PNG, JPEG, WebP, GIF or SVG files up to 512 KB. The QR code icon takes an SVG file up to 512 KB. The CSMS checks the content of each file. A file the browser cannot show as a picture is refused, and nothing is saved. A new picture replaces the current one at once.

**SEO and Social:**

- **Meta Description** - description tag for the portal's HTML head.
- **Meta Keywords** - keywords tag for the portal's HTML head.

**Colors:**

- **Brand Color** - hex color picker that sets the portal's primary brand color. Default `#2563eb`.
- **AC Station Plate Color** and **DC Station Plate Color** - hex colors of the front plate of AC and DC chargers. They show in the 3D site layout and in the station pictures of the 2D layout. Empty uses the brand color.

![Brand color and charger plate colors](https://www.evtivity.com/screenshots/csms/settings-company-theme.png)

**Company Details:**

- **Company Name** - used in emails, portal header, and receipts.
- **Currency** - the one currency for all tariffs, credit card payments, and invoices. A change asks you to confirm. Amounts are not converted: every tariff price, fee and limit keeps its number and is read in the other currency. For example, a tariff of 0.30 USD per kWh becomes 0.30 EUR per kWh. Check all prices after saving. Past sessions, payments and invoices stay in the earlier currency, and the Dashboard and the reports do not count them. It supports these currencies:
  - Americas: USD, CAD, BRL, MXN, COP, ARS
  - Europe: EUR, GBP, CHF, SEK, NOK, DKK, PLN, CZK, HUF, TRY
  - Asia and Pacific: AUD, NZD, CNY, INR, SGD, HKD, TWD, THB, PHP, MYR, IDR
  - Middle East and Africa: ZAR, ILS, AED, SAR
- **Prices in the driver portal** - **Including tax (gross)** or **Excluding tax (net)** (`company.priceDisplay`, default net). See Price display below.
- **Tariff prices are entered** - **Excluding tax (net)** or **Including tax (gross)** (`company.taxBasis`, default net). See Tax calculation method below.
- **Timezone** - the company timezone (`system.timezone`, default America/New_York). Dashboard days, invoices and reports use it, and new drivers start with it unless one is set when they are created. Existing drivers keep theirs.
- **Week Start** - the first day of a week in report periods, **Monday** (the default) or **Sunday** (`company.weekStart`). It applies to the Previous Week and Week to Date periods of reports only. See [Reports](https://www.evtivity.com/docs/csms/report-periods#report-period).
- **Driver Language** and **Driver Distance Unit** - the language (`system.driverLanguage`, default English) and distance unit (`system.distanceUnit`, miles or kilometers, default miles) of a new driver. A new driver starts with them, and with the system timezone (`system.timezone`), when none is set at creation. They apply to drivers created in the CSMS, through the API and by portal or app registration. Existing drivers keep their own.
- **Contact Email** - general contact email for the company.
- **Support Email** - displayed in support communications.
- **Support Phone** - displayed in support communications and email footers.
- **Street Address, City, State / Province, ZIP / Postal Code, Country** - company address used in email footers and in the "From" block of invoices. Pick **Country** from the list, which shows each country by its name in your interface language. EVtivity stores it as the two-letter ISO code, for example `US`. A stored value that is not a known country shows a message to pick the country from the list. The Adyen card forms, the [invoice rules](https://www.evtivity.com/docs/csms/invoice-rules), and [e-invoicing](https://www.evtivity.com/docs/csms/e-invoicing) use it.
- **Driver Portal URL** - the public URL of the driver portal (e.g., `https://portal.example.com`). While it is empty, every portal link uses the `PORTAL_URL` of the deployment. When it is set, these links use it:
  - static and dynamic QR codes
  - the payment return pages
  - the Autocharge notice and the portal links in the CSMS
  - the portal link of the operator login page and of the branding the mobile app reads
  - the Apple Pay and Google Pay domain of Stripe

  Links that carry a one-time code stay on `PORTAL_URL`: password reset, account activation, email verification, fleet invitations, payout onboarding and the payment terminal receipt link. Driver passkeys also stay on `PORTAL_URL`. Enter an address without a query or fragment. In production it must be `https`, except for `localhost`. When the portal runs only at this address, also add its origin to `CORS_ORIGIN` (see [Environment Variables](https://www.evtivity.com/docs/configuration/environment-variables#api-server)). Stations with dynamic QR codes keep the old address until you send them the new one (see [Stations](https://www.evtivity.com/docs/csms/station-qr-codes#dynamic-qr-codes)).

  Enter the base address of the portal (`https://portal.example.com`), not a page such as `/login`. The same address is the Universal Link (iOS) and App Link (Android) domain of your mobile app: a phone that scans a station QR code opens the app when it is installed and verified for this domain, else the web portal. That needs:
  - `https` on a public domain that Apple and Google can reach
  - the two files `/.well-known/apple-app-site-association` and `/.well-known/assetlinks.json` on that domain, which the CSMS serves from the deployment settings `mobile.app.iosAppIds` and `mobile.app.androidAppLinks`
  - the domain listed in each branded app build (see [Open Portal Links in the App](https://www.evtivity.com/docs/mobile-app/portal-links))

  An `http` address on your local network always opens the browser. The app's own scanner still works there.

  Driver links and station QR codes point to this address. Changing it to another host therefore asks you to confirm with a code of your current second factor or a passkey, else your current password. Another host means another scheme, host name or port, and clearing the field counts too. A change of the path on the same host needs no confirmation. An API key cannot change the address to another host (`403 SESSION_REQUIRED`).

## Tax Calculation Method

**Tariff prices are entered** (`company.taxBasis`) sets whether tariff prices include tax and how tax is calculated:

- **Excluding tax (net)** (default) - tariff prices exclude tax. The tariff tax rate is added to each session's cost.
- **Including tax (gross)** - tariff prices include tax. A session costs the gross price times the quantity, so each billed line equals the gross unit price times its quantity, and the tax is taken out of that amount.

The tariff form labels switch between "excl. tax" and "incl. tax" and preview the other value. See [Pricing](https://www.evtivity.com/docs/csms/pricing). Sessions keep the setting they started with. Changing it does not convert existing tariff prices: the CSMS asks you to confirm and to re-enter each tariff price after saving.

This setting decides how prices are entered and billed. **Prices in the driver portal** decides what drivers see. The two are independent: for example, you can enter prices excluding tax and show drivers prices including tax.

## Price Display

Every session cost includes tax. The **Prices in the driver portal** setting only changes how prices are shown, not what drivers pay. Prices are converted from the way they were entered to the way they are shown.

- **Excluding tax (net)** shows prices before tax, with a note that tax is added to the amount charged.
- **Including tax (gross)** shows prices with the tariff tax rate added, with a note that prices include tax.

The setting applies to:

- Charger prices, session details, and idle fee emails in the driver portal and the mobile app.
- Guests, who have no choice of their own.
- Drivers who have not chosen **Show prices** in their account. A driver's own choice overrides the setting. See [Account management](https://www.evtivity.com/docs/portal/account).
- Station screens, which always follow this setting because the screen is public. See [Station Message Templates](https://www.evtivity.com/docs/csms/station-message-templates).

Session costs always include tax, whatever the setting. Session details split the total into net amount and tax.

EU and UK consumer price rules usually require gross prices at the point of sale (for example the EU Price Indication Directive 98/6/EC). Operators in those markets should choose **Including tax (gross)**.

## PDF Branding

The **PDF branding** section sets the logo and the footer of every PDF the platform generates: invoices, credit notes, fleet invoices, and reports.

- **PDF logo** - upload a PNG or SVG file (max 512 KB). The preview shows the logo in use. Scripts and references to other files are removed from SVG files. **Reset to default** returns to the default logo: the EVtivity mark with the word EVtivity.
- **PDF footer** - plain text centered at the bottom of every page, up to 5 lines and 500 characters. Long lines wrap. The footer is shown exactly as entered in every PDF, whatever its language. It is not translated. A new installation starts with `www.evtivity.com`. Leave it empty for no footer.

Changing these settings needs `settings.system:write` and access to all sites. **Preview Invoice** shows the unsaved logo and footer on a sample invoice. An invoice keeps the logo and footer it was issued with. An [invoice template](https://www.evtivity.com/docs/csms/settings-invoices#invoice-templates) can set its own footer text per language, which replaces the PDF footer on its invoices.

![PDF branding section with logo and footer](https://www.evtivity.com/screenshots/csms/settings-pdf-branding.png)
