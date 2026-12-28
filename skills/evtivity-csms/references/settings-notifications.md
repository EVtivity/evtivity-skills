Generated from https://www.evtivity.com/docs/csms/settings-notifications. Do not edit.

# Notification Settings

Set up email, SMS, webhooks and the email layout.

**Permission:** opening the tab needs `settings.notification:read`, `settings.system:read` and access to all sites. Changes need `settings.system:write`. **Send Test** needs `notifications:write`.

Email, SMS and webhook delivery configuration. Each part has its own sub-tab.

## SMTP Email

SMTP email server configuration.

- **Host** - mail server hostname (e.g., `smtp.example.com`).
- **Port** - mail server port (default 587).
- **Username** - SMTP authentication username.
- **Password** - SMTP authentication password. Shows **Configured** when stored, with **Remove stored value**.
- **From Address** - sender email address for outgoing emails (e.g., `noreply@example.com`).
- **Send to** input + **Send Test** button - sends a test email to the address you type. Defaults to the From Address on first load; edit it to send the test to any inbox you control. The button is disabled while **Host** or **Send to** is empty.

A change of the **Host** or the **Port** decides where the password and every email go, so saving it asks you to confirm your sign-in again. When a password is stored and you change the **Host** or the **Port** without typing one, saving removes the stored password, and the card warns about it. Enter the **Password** again to keep sending email. An API key cannot change the host or the port (`403 SESSION_REQUIRED`). It can still change the user name, the password and the From Address. The mail server settings are saved only with this card or `PUT /v1/settings/smtp`. A field you leave out of the request keeps its stored value. A new `password` needs `host` and `port` in the same request (400 `VALIDATION_ERROR`).

When the test email fails, the card says why:

| Message | What to check |
|---|---|
| "No mail server answered." | The host, the port and the certificate of the mail server |
| "The mail server refused the username or the password." | **Username** and **Password** |
| "The mail server refused the sender or the recipient address." | **From Address** and **Send to** |

The API answers `500 EMAIL_SEND_FAILED` without the mail server's reply. The API log holds the error.

When SMTP is not configured, emails are not sent. Each attempt is recorded as failed (`smtp_not_configured`).

## Twilio SMS

Twilio SMS delivery configuration.

- **Account SID** - Twilio account identifier.
- **Auth Token** - Twilio authentication token. Shows **Configured** when stored, with **Remove stored value**.
- **From Number** - Twilio phone number for outgoing SMS (e.g., `+15551234567`).
- **Send to** input + **Send Test** button - sends a test SMS to the number you type (E.164 format, e.g., `+15551234567`). Use a phone you can check directly, not the From Number, since Twilio rejects sending a message from a number to itself.

When Twilio is not configured, SMS messages are not sent. Each attempt is recorded as failed (`twilio_not_configured`).

## Webhooks

Notification webhooks are sent only to public addresses. A webhook URL that is, or resolves to, a private or internal address is blocked and logged as **Webhook blocked (private URL)**.

- **Allowed private webhook hosts** - hostnames or IP addresses, one per line, without scheme or port (up to 20). Webhooks to these hosts may use a private address, for example an in-house automation server. Empty by default.
- **Signing Secret** card - **Generate Secret** creates the secret that signs each webhook in the `X-EVtivity-Signature` header. The secret is shown once, so copy it then. **Regenerate Secret** replaces it and **Remove Secret** deletes it.

## Email Layout

Customize the HTML wrapper template applied to all outgoing emails.

- **Available variables** - click-to-copy variable pills: `companyName`, `companyContactEmail`, `companySupportEmail`, `companySupportPhone`, `companyStreet`, `companyCity`, `companyState`, `companyZip`, `companyCountry`, `companyCurrency`.
- **HTML Template** - code editor for the raw HTML. Uses `{{{content}}}` (triple-stache, unescaped) for the email body and `{{companyName}}` for company name.
- **Preview** - sandboxed iframe showing the rendered template with sample email content.
- **Reset to Default** button - reverts to the built-in email layout.

All emails (notifications, sign-in codes, password resets, reports) are wrapped in this layout.
