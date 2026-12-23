Generated from https://www.evtivity.com/docs/setup/white-labeling. Do not edit.

# White Labeling

Rebrand the EVtivity CSMS and driver portal with your network's identity - logo, colors, domain, content, and notifications.

## Overview

Network operators run EVtivity as the back end for their public-facing charging brand. White labeling replaces every EVtivity-specific surface a driver or operator sees with your own identity, without forking the codebase.

This guide covers what is configurable, where each setting lives, and the order to apply them in. Everything below is operator-managed through Settings or system configuration - no code changes required.

## License Note

EVtivity is licensed under [BUSL-1.1](https://www.evtivity.com/docs/getting-started/introduction#license). Single-tenant production use is free. Multi-tenant SaaS - offering EVtivity as a hosted service to multiple independent customers - requires a commercial license. Contact evtivity@gmail.com.

White labeling for your own network is single-tenant and falls under the free path.

## What You Can Brand

| Surface | What changes | Where |
|---|---|---|
| Driver portal | Logo, browser bar color, name, footer, favicon, social share image | Settings &rarr; Company Info |
| Operator dashboard | Logo, name, browser bar color | Settings &rarr; Company Info |
| Email notifications | From-address, sender name, layout, footer | Settings &rarr; Notification |
| Invoices and credit notes | Logo, footer, style, accent color, font, labels, texts, letterhead | Settings &rarr; Company Info (PDF branding) and Settings &rarr; Payment &rarr; Invoices &rarr; Invoice Templates |
| SMS notifications | Sender ID, brand prefix in body | Settings &rarr; Notification &rarr; Twilio SMS |
| Station displays | Per-state text on the EVSE screen | Settings &rarr; Integrations & Features &rarr; Messages |
| Legal pages | Privacy Policy, Terms of Service per language | Settings &rarr; Legal Documents |
| Analytics | Your own Google Analytics IDs | Settings &rarr; Marketing |
| Domain | Portal URL, API URL, OCPP endpoint | DNS + Helm `gatewayAPI.routes` |

What you CANNOT brand without a commercial license:
- Removing the BUSL license header from source files.
- Re-distributing as a separate product.
- Multi-tenant SaaS (one EVtivity install serving multiple unrelated brands).

## Recommended Order

1. Acquire your domain(s) and TLS certs.
2. Bring the CSMS up under your domain.
3. Set Company branding (logo, name, colors, contact info).
4. Configure SMTP and From address.
5. Configure Twilio (if SMS is in scope).
6. Edit legal content per language.
7. Customize email layout.
8. Set station display messages.
9. Add analytics IDs.
10. Test the driver registration flow end-to-end.

## 1. Domain and TLS

### Portal URL

Set under Settings &rarr; Company Info:

- **Driver Portal URL** - the public URL of your driver portal (e.g., `https://charge.example.com`). Station QR codes, payment receipts, the operator login page link and the other portal links use it. While it is empty, they use the API's `PORTAL_URL` environment variable.

Emailed links that carry a one-time code (password reset, account activation, email verification, invitations, payout onboarding) and driver passkeys always use `PORTAL_URL`. In production the setting must be an `https` address. When the portal runs only at this address, add its origin to `CORS_ORIGIN`. See [Company Info](https://www.evtivity.com/docs/csms/settings-company).

The same address is the Universal Link (iOS) and App Link (Android) domain of your branded mobile app: a phone that scans a station QR code opens the app when it is installed and verified for this domain, else the web portal. See [Portal Links Open the App](https://www.evtivity.com/docs/mobile-app/white-labeling#portal-links-open-the-app).

Printed QR codes keep the address they were printed with. If you change the portal address after stations are deployed, printed codes route drivers to the old host. Plan domains before printing station signage. Stations with dynamic QR codes get the new address when you select **Update and rotate secret** on their QR Codes tab.

### Helm / Gateway API

For Kubernetes deployments, set hostnames in `values.yaml`:

```yaml
gatewayAPI:
  routes:
    - host: api.example.com
      rules: [{ path: /, service: api }]
    - host: portal.example.com
      rules: [{ path: /, service: portal }]
    - host: csms.example.com
      rules: [{ path: /, service: csms }]
    - host: ocpp.example.com
      rules: [{ path: /, service: ocpp }]
```

For the OCPP TLS endpoint (Mutual TLS stations), set `ocpp.tls.enabled: true`, `ocpp.tls.certSecret` and `ocpp.tls.serviceAnnotations` to provision a cloud LoadBalancer and point a separate DNS record at it. The Gateway listeners default to the hostname `*.evtivity.local`: set `gatewayAPI.gateway.listeners[].hostname` to your domain, or the routes do not match.

DNS records for all hostnames must point at the Gateway's external IP. The Gateway controller (Istio by default) provisions a single cloud load balancer that serves all hostnames.

## 2. Company Branding

Settings &rarr; Company Info:

| Field | Where it shows |
|---|---|
| Company Name | Email subjects, portal header, dashboard sidebar, receipts |
| Logo | Email header, portal login screen, dashboard sidebar |
| QR Code Icon | Center of every station QR code (SVG only) |
| Favicon | Portal browser tab |
| Social Share Image | Social media link previews |
| Brand Color | Browser bar color on phones, default front plate color of chargers in the 3D site layout |
| Currency | Currency for all tariffs, card charges, and invoices |
| Prices in the driver portal | Prices shown excluding tax (net) or including tax (gross) in the portal, mobile app, and station screens |
| Contact / Support email | Email footers, support pages |
| Support Phone | Email footers, station faulted-state display |
| Street, City, State, ZIP, Country | Email footers |

Image upload limits: 512 KB per file. SVG recommended for the logo and QR icon (scales without artifacts).

**Brand Color** takes a hex value (e.g., `#0f7a3e`). It does not change the colors of buttons, links or other parts of the UI.

### Invoices

Invoice and credit note PDFs carry your brand in two places:

- **PDF branding** (Settings &rarr; Company Info): the logo and the footer of every PDF. See [PDF branding](https://www.evtivity.com/docs/csms/settings-company#pdf-branding).
- **Invoice templates** (Settings &rarr; Payment &rarr; Invoices &rarr; Invoice Templates): the Classic or Modern style, the accent color, the font, the number format, the order of the body blocks, the line table columns, the labels and texts in each invoice language, and an optional PDF letterhead under every page. Make your template the default, or assign templates per fleet or driver. The live preview shows the exact PDF while you edit. See [Invoice Templates](https://www.evtivity.com/docs/csms/settings-invoices#invoice-templates).

Set the seller details (VAT ID, tax number, registration number, invoice contact) and the bank details under Settings > Payment > Invoices too. See [Invoice seller details](https://www.evtivity.com/docs/csms/settings-invoices#invoice-seller-details). Each invoice keeps the branding it was issued with, so set them before you issue the first invoices.

## 3. Email Notifications

### SMTP

Settings &rarr; Notification &rarr; SMTP Email:

- **Host / Port / Username / Password** - your transactional email provider (SendGrid, Mailgun, AWS SES, etc.)
- **From Address** - the visible sender address. Must be a domain you control with proper SPF/DKIM/DMARC records, or your emails will land in spam.

Use the **Send Test** button to send a probe email before going live.

### Email Layout

Settings &rarr; Notification &rarr; Email Layout:

Use two placeholders:

- `{{{content}}}` - triple-stache, the rendered email body
- `{{companyName}}` - your company name

Standard variables also available: `companyContactEmail`, `companySupportEmail`, `companySupportPhone`, `companyStreet`, `companyCity`, `companyState`, `companyZip`, `companyCountry`, `companyCurrency`.

Click any variable pill to copy. The live preview updates as you type. Save commits the new wrapper for all subsequent emails (driver notifications, MFA codes, password resets, scheduled reports).

Invoice emails (driver invoices and credit notes, fleet invoices, member invoices) also pass `invoiceLogo` and `invoiceAccentColor`. They come from the invoice itself: the PDF logo it was issued with, sent as an inline image (`cid:invoice-logo`), and the accent color of its invoice template. The default layout shows the logo inside `{{#if invoiceLogo}}` and colors its header with the accent color. A custom layout can use the same variables. To send the PDF with driver invoice emails, turn on **Attach the PDF to Driver Invoice Emails** on the Invoices tab of the [Payment settings](https://www.evtivity.com/docs/csms/settings-invoices#invoices). Fleet and member invoice emails always carry the PDF.

### Per-event Templates

The Notifications page (separate from Settings &rarr; Notification) has per-event template editors for driver events (session.Started, session.Completed, etc.) and system events (welcome emails, password resets, MFA codes, support cases). Each template supports email and SMS body variants in 5 languages.

The dashboard's WYSIWYG editor produces HTML that renders inside the wrapper from above. **Reset Template** reverts to the file-based template.

## 4. SMS Notifications

Settings &rarr; Notification &rarr; Twilio SMS:

- **Account SID / Auth Token / From Number** - Twilio credentials. The from number must be a Twilio-provisioned phone number your account owns.

Every SMS template starts with `{{companyName}} - ` for brand identification. Edit per-event SMS templates from the Notifications page.

When Twilio is not configured, SMS notifications fall back to log output (no driver delivery) so the rest of the system keeps working.

## 5. Legal Content per Language

Settings &rarr; Legal Documents:

Two built-in documents drivers read in the portal and the mobile app:

- Privacy Policy
- Terms of Service

You can add up to 18 more, for example charging rules. Each document is published as a version, with its text per language. The portal and the app show the text in the driver's language, and the English text for a language without its own text. Until you publish the first version, the portal shows the built-in template. Supported languages: English, German, Spanish, Simplified Chinese, Traditional Chinese.

For each document, choose whether drivers must accept it, acknowledge it, or only see it. Every document starts at **Show Only**. Drivers answer at registration and again when you publish a version that asks them. See [Legal Documents](https://www.evtivity.com/docs/csms/legal-documents).

Have your legal team draft these before launch and replace every bracketed placeholder of the template. The portal's footer links to them, and most regulators require both for paid charging.

## 6. Station Display Messages

Settings &rarr; Integrations & Features &rarr; Messages (OCPP 2.x stations only):

Per-state Handlebars templates pushed to the station's display:

| State | Typical content |
|---|---|
| Available | Pricing summary, brand greeting |
| Occupied | "Tap card or open app to start" |
| Reserved | Reservation holder + expiry |
| Charging | Live energy / power / cost / time |
| Suspended | Pause notice + idle fee |
| Discharging | V2G energy back to grid |
| Faulted | Support phone |
| Unavailable | Service status |

Variables available include `companyName`, `stationOcppId`, `pricingDisplay`, `energyPrice`, `timePrice`, `sessionFee`, `idleFee`, `taxRatePercent`, `pricesIncludeTax`, `energyKwh`, `powerKw`, `costFormatted`, `elapsedFormatted`, `idleFeeRate`, `supportPhone`, `driverFirstName`, `reservationExpiresAt`. The variable picker filters by selected state - only relevant variables appear.

Set the **Display Language** on the same tab. Templates exist per state and language, and prices follow the company price display (net or gross) with a tax note you word in the template. See [Station display messages](https://www.evtivity.com/docs/basics/station-display-messages).

Turn on **Enable Station Messages** on the same tab. Stations running OCPP 1.6 get a DataTransfer-based pricing fallback (no per-state messages, vendor-dependent).

## 7. Analytics

Settings &rarr; Marketing:

- **Portal GTAG Measurement ID** - GA4 measurement ID for the driver portal (e.g., `G-XXXXXXXXXX`).
- **CSMS GTAG Measurement ID** - GA4 measurement ID for the operator dashboard.

Both are optional. When set, the corresponding gtag.js loads on page mount. Replace with your own analytics IDs before launch so traffic counts toward your account, not a default.

## 8. Driver-facing Identity

A driver who signs up sees:

- Your logo on the login screen.
- Your company name in the welcome email subject.
- Your support email in the email footer.
- Your privacy policy and terms as links, and as a question when signing up if you require an answer.
- Your station ID on the QR landing page.

Test this end-to-end: register a fresh driver account, verify the welcome email, complete a guest charging session, request a password reset. Every email and screen should carry your brand.

## 9. Currency and Tax

Settings &rarr; Company Info &rarr; Currency sets the one currency for the network. Tariffs, card charges, and invoices all use it. Tariffs do not carry their own currency.

Settings &rarr; Company Info &rarr; **Prices in the driver portal** sets whether drivers see prices excluding tax (net) or including tax (gross) in the portal, the mobile app, and on station screens. Drivers can override it in their account. Operators in the EU and UK usually need gross prices. The setting changes only the display: the amount charged is the same.

Settings &rarr; Payment &rarr; General selects the payment provider (Stripe or Adyen) and sets the default pre-auth amount and platform fee. The Stripe and Adyen tabs carry each provider's keys. Each site can override the Stripe Connect account, the pre-auth amount, and the platform fee via Settings &rarr; Payment &rarr; Site Configurations. This lets a single CSMS instance route revenue to different bank accounts per site - useful when sites are owned by different LLCs under the same network.

Tax rates are tariff-level (Pricing &rarr; pricing group &rarr; tariff). Set the appropriate rate per jurisdiction. Settings &rarr; Company Info &rarr; **Tariff prices are entered** sets whether tariff prices exclude tax (the rate is added when a session is billed) or include it (the tax is taken out). Invoices state the net amount and the tax per rate.

## 10. Going Live Checklist

Before announcing the launch:

- [ ] DNS resolves to the Gateway IP for portal, API, OCPP, dashboard hostnames.
- [ ] TLS certs valid for all hostnames.
- [ ] SPF/DKIM/DMARC pass on the from-address domain.
- [ ] SMTP test email arrives in inbox (not spam).
- [ ] Twilio test SMS arrives.
- [ ] Privacy Policy and Terms of Service drafted in every language you support.
- [ ] Email wrapper preview matches your brand guidelines.
- [ ] Invoice template live preview shows your logo, colors, seller details, and bank details.
- [ ] Station display messages tested on at least one OCPP 2.x station.
- [ ] Analytics IDs replaced with yours.
- [ ] A driver can register, charge, and pay end-to-end.
- [ ] An operator user with the right RBAC role can manage stations and view reports.
- [ ] Backup and disaster-recovery plan documented for the database and Redis.

## Related Pages

- [Settings](https://www.evtivity.com/docs/csms/settings) - field-by-field reference for every operator setting
- [Notifications](https://www.evtivity.com/docs/csms/notifications) - notification template editing
- [Portal Setup](https://www.evtivity.com/docs/setup/portal-setup) - driver-facing configuration
- [Helm Chart](https://www.evtivity.com/docs/deployment/helm-chart) - Kubernetes deployment
