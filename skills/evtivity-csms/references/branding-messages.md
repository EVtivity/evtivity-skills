Generated from https://www.evtivity.com/docs/setup/branding-messages. Do not edit.

# Brand Your Messages

Send emails and SMS under your own name and show your own texts on station displays.

## Before You Start

- The `settings.system:write` permission and access to all sites. Templates per event need `notifications:write`.
- An account with an email provider, and SPF, DKIM and DMARC records for your sender domain.
- For SMS: a Twilio account with a phone number.
- Your company name and contact details in Company Info. See [Set Up Your Company Branding](https://www.evtivity.com/docs/setup/branding-company).

## Email Notifications

### SMTP

1. Go to Settings &rarr; Notification &rarr; SMTP Email.
2. Fill in these fields:
   - **Host / Port / Username / Password** - your transactional email provider (SendGrid, Mailgun, AWS SES, etc.)
   - **From Address** - the visible sender address. Must be a domain you control with proper SPF/DKIM/DMARC records, or your emails will land in spam.
3. Click **Save**.
4. Use the **Send Test** button to send a probe email before going live.

### Email Layout

Settings &rarr; Notification &rarr; Email Layout:

Use two placeholders:

- `{{{content}}}` - triple-stache, the rendered email body
- `{{companyName}}` - your company name

Standard variables also available: `companyContactEmail`, `companySupportEmail`, `companySupportPhone`, `companyStreet`, `companyCity`, `companyState`, `companyZip`, `companyCountry`, `companyCurrency`.

Click any variable pill to copy. The live preview updates as you type. Save commits the new wrapper for all subsequent emails (driver notifications, two-factor codes, password resets, scheduled reports).

Invoice emails (driver invoices and credit notes, fleet invoices, member invoices) also pass `invoiceLogo` and `invoiceAccentColor`. They come from the invoice itself: the PDF logo it was issued with, sent as an inline image (`cid:invoice-logo`), and the accent color of its invoice template. The default layout shows the logo inside `{{#if invoiceLogo}}` and colors its header with the accent color. A custom layout can use the same variables. To send the PDF with driver invoice emails, turn on **Attach the PDF to Driver Invoice Emails** on the Invoices tab of the [Payment settings](https://www.evtivity.com/docs/csms/settings-invoices#invoices). Fleet and member invoice emails always carry the PDF.

### Per-Event Templates

The Notifications page (separate from Settings &rarr; Notification) has per-event template editors for driver events (session.Started, session.Completed, etc.) and system events (welcome emails, password resets, two-factor codes, support cases). Each template supports email and SMS body variants in 5 languages.

The dashboard's WYSIWYG editor produces HTML that renders inside the wrapper from above. **Reset Template** reverts to the file-based template.

## SMS Notifications

Settings &rarr; Notification &rarr; Twilio SMS:

- **Account SID / Auth Token / From Number** - Twilio credentials. The from number must be a Twilio-provisioned phone number your account owns.

Every SMS template starts with `{{companyName}} - ` for brand identification. Edit per-event SMS templates from the Notifications page.

When Twilio is not configured, SMS notifications fall back to log output (no driver delivery) so the rest of the system keeps working.

## Station Display Messages

Settings &rarr; Integrations & Features &rarr; Messages (messages per state need OCPP 2.x):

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

Set the **Display Language** on the same tab. Templates exist per state and language, and prices follow the company price display (net or gross) with a tax note you word in the template. See [Station Message Templates](https://www.evtivity.com/docs/csms/station-message-templates).

Turn on **Enable Station Messages** on the same tab. Stations running OCPP 1.6 get a DataTransfer-based pricing fallback (no per-state messages, vendor-dependent).

## Next Steps

- [Going Live Checklist](https://www.evtivity.com/docs/setup/white-labeling#going-live-checklist) to check everything before the launch.
- [Notifications](https://www.evtivity.com/docs/csms/notifications) to edit the template of each event.
- [Station Message Templates](https://www.evtivity.com/docs/csms/station-message-templates) for the editor and the variables of station messages.
