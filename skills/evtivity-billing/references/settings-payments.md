Generated from https://www.evtivity.com/docs/csms/settings-payments. Do not edit.

# Payment Settings

Set up the payment provider, holds, prepaid RFID cards, dynamic QR codes and site payouts.

**Permission:** `settings.payment:read` / `settings.payment:write`. Changing site configurations and payout accounts needs `payments:write` and `sites:write`. Without them, the site fields are read-only and the payout buttons are hidden. The tab opens with `settings.payment:read`. A sub-tab that needs another permission is hidden without it. **Prepaid RFID Cards** and **Dynamic QR Codes** need `settings.system:read`. **Invoices** needs `settings.system:read` or `settings.invoiceTemplates:read`. **Site Configurations** needs `payments:read` and `sites:read`.

Configuration of credit card payments, prepaid RFID cards, dynamic QR codes and invoices. The sub-tabs are **General**, **Prepaid RFID Cards**, **Dynamic QR Codes**, **Invoices**, **Stripe**, **Adyen**, **Payment Terminals**, and **Site Configurations**. The tab opens on General. Saving a provider's keys does not select it: select the provider on the General tab. See [Payment Providers](https://www.evtivity.com/docs/integrations/payment-providers) for the providers and how the active one is chosen.

Each sub-tab has its own link: `/settings?tab=payment&sub=<id>`, where `<id>` is `general`, `prepaid`, `dynamicQr`, `invoices`, `stripe`, `adyen`, `terminals`, or `siteConfigs`.

The **Payment Terminals** sub-tab holds the ID TECH account of the card readers at the chargers: environment, merchant ID, API key, API secret and webhook secret. Changing the environment, the merchant ID or a credential asks you to confirm your sign-in again, and an API key cannot change them. See [Payment Terminals](https://www.evtivity.com/docs/integrations/payment-terminals#settings).

![Payment settings, General tab](https://www.evtivity.com/screenshots/csms/settings-payment-general.png)

## General

- **Provider for New Payments** - None (payments off), Stripe, Adyen, or Test provider. Payments already made keep the provider that made them. A provider without credentials shows "(credentials missing)", and Adyen shows "(upgrade in progress)" while services of an earlier release are connected. The test provider is listed only where it is enabled.
- **Providers** - each provider with its badge: Selected, Ready, Not configured, or Upgrade pending.
- With None selected, a warning says that payments are off: sessions start without a pre-authorization and guests charge without paying.
- **Upgrade pending** panel - appears for Adyen while services of an earlier release are connected. It shows their open connections and hosts, when one was last seen, and when the worker last checked. See [Select Adyen](https://www.evtivity.com/docs/integrations/adyen#7-select-adyen).
- **Default Pre-Auth Amount** - hold placed on a credit card before charging starts, entered in the company currency (0.01 to 10,000.00, default 50.00). A site configuration can override it. Setting `payments.preAuthAmountCents`.
- **Platform Fee %** - share of each payment kept from a site host payout account (0-100%). The fee is a percent of the net amount charged, tax excluded, and is set when the payment is captured, not on the pre-authorization hold. A site configuration can override it. Setting `payments.platformFeePercent`.
- **Test Provider** card - shown where the test provider is enabled. "Test mode. No real money moves."
  - **Result Mode** - **Synchronous** returns each result in the API response. **Asynchronous** answers captures, cancels, and refunds as pending and confirms them through the webhook pipeline after the delay, as Adyen does.
  - **Async Result Delay (seconds)** - delay of asynchronous results, 0 to 3600.
  - **Random Failure Rate** - share of payments that fail for credit cards without a test scenario, 0 to 1.

Save sends only the changed fields. When the selection is refused, the previous provider stays selected and the panel shows the details.

A site-restricted user does not see the General, Stripe, Adyen, and Payment Terminals sub-tabs. It sees **Site Configurations**, and **Prepaid RFID Cards** and **Invoices** read-only when it can read system settings, without the **Invoice Seller Details** and **Invoice Payment Information** cards. The tab then opens on the first sub-tab the user can read. A user who can read none of them sees a message that names the missing permissions. See [Company-Wide Features](https://www.evtivity.com/docs/csms/site-access#company-wide-features).

## Prepaid Cards

**Permission:** `settings.system:read` to view, `settings.system:write` and access to all sites to change.

The **Prepaid RFID Cards** card holds **Low Credit Notice Threshold**, the balance below which a debit sends the driver the low credit notice `prepaid.LowCredit`. Enter it in the company currency (default 5.00). 0 turns the notice off. Setting `prepaid.lowCreditThresholdCents`. See [Prepaid Cards](https://www.evtivity.com/docs/csms/token-prepaid).

![Payment settings, Prepaid Cards tab](https://www.evtivity.com/screenshots/csms/settings-prepaid-cards.png)

## Dynamic QR Codes

**Permission:** `settings.system:read` and access to all sites to view, `settings.system:write` to change.

These settings apply to OCPP 2.1 stations that show a changing QR code for ad hoc payment (see [Dynamic QR codes](https://www.evtivity.com/docs/csms/station-qr-codes#dynamic-qr-codes)).

**EVSE Hold After QR Scan**:

- **Hold EVSE After QR Scan** - on by default. After a driver scans a valid dynamic QR code, the CSMS tells the station. The station shows that the scan worked and keeps local users off that EVSE until the hold time ends or the paid session starts. Meanwhile no other guest can start there with the printed QR code. Off, the station gets no message and local use stays open.
- **Hold Time (seconds)** - how long the station may keep the EVSE for the driver, from 30 to 300 seconds (default 180). The station frees it earlier when the paid session starts.

The CSMS sends the hold once per QR code, and one QR code holds at most one EVSE. A station holds at most one EVSE at a time: while a hold runs at a station, a scan at any of its EVSEs sends no new hold. Scanning the same code again, or a new code during a running hold, does not extend it. A station that is offline at the scan gets no hold, and the driver can still start.

**Defaults for New Setups**: the **Dynamic QR Codes** card of a station starts with these values when you turn on dynamic QR codes or rotate the secret.

- **Code Validity (seconds)** - how long one QR code stays valid before the station shows a new one, from 6 to 3600 seconds (default 60).
- **Code Length** - the number of characters of the one-time password in the QR code, from 6 to 32 (default 8).
- **QR Code Quality** - the error correction level of the QR code: **Station Default** (the default), **Low**, **Medium**, **Quartile** or **High**. A higher level reads better on a dirty or damaged display and makes the code denser. **Station Default** sends no value, and a station without this setting keeps its own.

## Stripe

Global Stripe configuration. Step-by-step setup: [Stripe](https://www.evtivity.com/docs/integrations/stripe).

- **Secret Key** - Stripe secret or restricted API key. Stored encrypted.
- **Publishable Key** - Stripe publishable key for client-side payment forms.
- **Webhook Signing Secret** - signing secret (`whsec_...`) of the platform webhook endpoint. Stored encrypted.
- **Connect Webhook Signing Secret** - signing secret (`whsec_...`) of the Connect webhook endpoint, which sends `account.updated` for site host accounts. Stored encrypted.
- Secret fields never show the stored value. A stored secret shows **Configured**. Type a value to replace it, or click **Remove stored value** to remove it when you save.
- **Test Connection** button - verifies the Stripe API key is valid.

The **Webhooks** card creates and lists the two Stripe endpoints:

- **Webhook Endpoint URL** - the URL Stripe sends events to, ending in `/v1/webhooks/payments/stripe`. It starts as the API URL of your deployment. Edit the host to use a tunnel. The URL must use `https`.
- **Create Webhook** button - creates the platform and Connect endpoints in Stripe at the Webhook Endpoint URL with their events and API version `2026-09-30.endive`, and stores both signing secrets. If EVtivity endpoints already exist at that URL, a dialog asks before replacing them, because Stripe issues new signing secrets. The **Endpoints** table lists the endpoints at that URL with their scope, URL, events, API version, and state. **Other EVtivity deployments** lists the EVtivity endpoints of other deployments that share the Stripe account. EVtivity never changes them.
- A warning names the events that the webhook at this URL does not send. Click **Create Webhook** and confirm the replacement to add them. See [Add Missing Events](https://www.evtivity.com/docs/integrations/stripe-webhooks#add-missing-events).
- **Manual setup** - the events of each endpoint, the API version, and the `stripe listen` command for local tests, for when you create the endpoints in Stripe yourself.

## Adyen

Adyen configuration. Adyen cannot be selected on the General tab while services of an earlier release are still connected. You can save the settings, test the connection, and create the webhook before that. Step-by-step setup and selection: [Adyen](https://www.evtivity.com/docs/integrations/adyen).

![Payment settings, Adyen tab](https://www.evtivity.com/screenshots/csms/settings-payment-adyen.png)

- **Merchant Account** - Adyen merchant account code.
- **Environment** - Test or Live. **Live URL Prefix** and **Live Region** appear when live.
- **Client Key** - public client key for the card forms. Add the portal and CSMS URLs to its allowed origins.
- **API Key**, **HMAC Key**, **Webhook Password** - stored encrypted. Each shows **Configured** when stored, with **Remove stored value**, like the Stripe secrets.
- **Webhook Username** - Basic auth username of the webhook.
- **Authorization Adjustment** - raises the hold to the final cost instead of charging a second payment. Off by default. Turn it on only after Adyen enables it for your merchant category. See [Costs Above the Hold](https://www.evtivity.com/docs/integrations/adyen-payments#costs-above-the-hold).
- **Test connection** button - checks the API key with Adyen Checkout and lists the roles of the API credential, with a warning when the webhook role is missing.
- **Webhook** card - **Webhook URL**, ending in `/v1/webhooks/payments/adyen`, and **Create Webhook**. Creates or, after a confirmation, updates the webhook at that URL in Adyen. It stores its username, password, and HMAC key, switches it on, and shows the result of a test event Adyen sends. **Other EVtivity deployments** lists the EVtivity webhooks of other deployments that share the merchant account. EVtivity never changes them.

## Site Configurations

The payment settings of single sites. The left panel lists all sites, each with the switch **Use own payment settings for** the site. Selecting a site shows its payout account, pre-auth amount and platform fee.

- **On**: the site uses its own payout account, pre-auth amount and platform fee.
- **Off**, the default: the company payment settings apply at the site, and the money goes to your platform account. The values of the site are kept but not used. The **Payout Account** card then shows **Not Used**.

The first **Save** at a site without payment settings of its own turns the switch on. **Create Stripe account** leaves it off. Turn it on when the site host is ready to receive the money.

![Site payout account card](https://www.evtivity.com/screenshots/csms/settings-payment-site-payout.png)

The **Payout Account** card shows the site's Stripe connected account:

- No account: **Create Stripe account** opens a dialog. **Contact email** is required, because Stripe requires a contact email for the site host's account. It is prefilled with the site contact email. **Country code** is optional: a two-letter ISO code, empty to use the site's country. EVtivity creates an Express account for the site host with the site name, this email, and the country.
- With an account: the status, the `card_payments` and `transfers` capabilities, and when Stripe was last checked. The status is Onboarding, Action required with the number of requirements due, Pending, Active, Disabled with the reason, or Not checked.
- **Copy onboarding link** - copies a 7-day EVtivity link for the site host. The link opens Stripe-hosted onboarding. Earlier links stop working.
- **Email site contact** - sends the link to the site's contact email. Disabled when the site has no contact email. Add one on the site's **Details** tab. The API answers `SITE_CONTACT_EMAIL_REQUIRED`.
- Both link actions are hidden while the account is Active, because the link is revoked then.
- **Refresh** - reads the account status from Stripe.
- A warning appears when the site uses its own payment settings and the account is not Active. Credit card payments at the site are refused until it is.

See [Stripe Connect](https://www.evtivity.com/docs/integrations/stripe-connect) for the onboarding flow.

- **Connected Account ID** - Stripe Connect account ID for this site (e.g., `acct_...`), for an account onboarded in Stripe. Accounts created above fill this in. Saving it checks the account with Stripe.
- **Default Pre-Auth Amount** - per-site hold amount, entered in the company currency. It starts with the **Default Pre-Auth Amount** of the General tab and replaces it at this site. Below the session fee of the site, the save shows a warning, and a guest is held the session fee plus this amount.
- **Platform Fee % Override** - per-site platform fee percentage. Blank uses the General tab value.
