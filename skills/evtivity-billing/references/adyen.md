Generated from https://www.evtivity.com/docs/integrations/adyen. Do not edit.

# Adyen

Set up Adyen as the payment provider, from the merchant account to the first live payment.

EVtivity talks to the Adyen Checkout API v72 for payments and the Adyen Management API v3 for webhook setup. Platform fees and per-site payouts need Adyen for Platforms, which EVtivity does not support yet, so a site with a payout account cannot take Adyen payments. Cards are the only payment method. The company currency IDR is not supported with Adyen.

## Before You Start

- You need `settings.payment:write` to save the Adyen settings and select the provider.
- The driver portal, the operator dashboard and the API each have an address.

## 1. Merchant Account

1. Sign up for an [Adyen test account](https://www.adyen.com/signup). You get a Customer Area with a company account and a merchant account.
2. Note the merchant account code from the account switcher at the top of the Customer Area, for example `YourCompanyECOM`. EVtivity sends it with every request.

## 2. API Credential

1. In the Customer Area, open **Developers** > **API credentials** and select the `ws@Company.<YourCompany>` credential, or create one.
2. Under **Server settings** > **Roles**, make sure the credential has these roles:

   | Role | Used for |
   |---|---|
   | Checkout webservice role | Payments, captures, cancels, refunds, and hold adjustments |
   | Merchant Recurring role | Saved cards (tokenization) |
   | Management API - Webhooks read and write | Creating the webhook from EVtivity, and the webhook test |

3. Under **Server settings** > **Authentication**, generate an **API key** and copy it. Adyen shows it only once.
4. Click **Save changes**.

The webhook role is optional when you create the webhook by hand. Without it, **Create Webhook** answers 400 `PAYMENT_PROVIDER_PERMISSION_MISSING`.

## 3. Client Key and Allowed Origins

The client key lets the card forms in the browser talk to Adyen. It is not a secret.

1. In the Customer Area, on the same credential, under **Client settings** > **Authentication**, select the **Client key** tab and click **Generate client key**. Copy it.
2. Under **Allowed origins**, add the origin of each page that shows a card form, and click **Add** after each:
   - the driver portal, for example `https://portal.example.com`
   - the operator dashboard, for example `https://csms.example.com`
   - local development origins, if you test locally, for example `http://localhost:7101`
3. Click **Save changes**. Changes take a few seconds to apply.

An origin is a scheme, host, and port, with no path. A missing origin makes the card form fail to load.

## 4. Adyen Settings in EVtivity

Open Settings > Payment > Adyen and fill in the fields:

| Field | Setting | Description |
|---|---|---|
| **Merchant Account** | `adyen.merchantAccount` | Merchant account code from step 1 |
| **Environment** | `adyen.environment` | `test` (default) or `live` |
| **Live URL Prefix** | `adyen.liveUrlPrefix` | Shown when live. Customer Area > **Developers** > **API URLs** > **Prefix**, for example `1797a841fbb37ca7-AdyenDemo`. |
| **Live Region** | `adyen.liveRegion` | Shown when live. `eu` (default), `us`, `au`, `nea`, or `in`, the region of your live account |
| **Client Key** | `adyen.clientKey` | Client key from step 3 |
| **API Key** | `adyen.apiKeyEnc` | API key from step 2. Stored encrypted. The field shows **Configured** when a key is stored. |
| **HMAC Key** | `adyen.hmacKeyEnc` | Hex HMAC key of the webhook. Stored encrypted. Filled in for you by **Create Webhook**. |
| **Webhook Username** | `adyen.webhookUsername` | Basic auth username of the webhook. Filled in for you by **Create Webhook**. |
| **Webhook Password** | `adyen.webhookPasswordEnc` | Basic auth password of the webhook. Stored encrypted. Filled in for you by **Create Webhook**. |
| **Authorization Adjustment** | `adyen.authorisationAdjustment` | Off by default. Raises the hold to the final cost instead of charging a second payment. Turn it on only after Adyen enables authorisation adjustment for your merchant category. See [Costs Above the Hold](https://www.evtivity.com/docs/integrations/adyen-payments#costs-above-the-hold). |

The secret fields never show the stored value, to any user. A stored secret shows **Configured**. Type a value to replace it, or click **Remove stored value** to remove it when you save. Click **Save**, then **Test connection**. The test calls Adyen Checkout with your API key and lists the roles of the credential. A warning appears when the webhook role is missing.

Set the company country too. Adyen's card form does not start without a country, so open **Settings > Company Info** and select the **Country** (`company.country`, stored as a two-letter ISO code). Without it, adding a card in the portal shows "Credit card setup failed", and the guest charger page offers only **Sign In** and **Register**.

Enter the plain values in the dashboard. On Helm, you can pass the secrets as `appSettings.sensitive.adyenApiKey`, `adyenHmacKey`, `adyenHmacKeyPrevious`, and `adyenWebhookPassword`. On AWS (CDK), enter the secrets in the dashboard. See [Helm Chart](https://www.evtivity.com/docs/deployment/helm-chart) and [AWS](https://www.evtivity.com/docs/deployment/aws).

## 5. Webhook

A webhook confirms captures and refunds. Click **Create Webhook** on the Adyen tab, then run the webhook test. [Adyen Webhook](https://www.evtivity.com/docs/integrations/adyen-webhooks) has the steps, the manual setup and local testing.

## 6. Adyen Support Enablements

Ask Adyen Support to enable these on your merchant account before going live:

- Manual capture
- Pre-authorisation for your merchant category code (EV charging)
- Authorisation adjustment (raising a pre-authorised amount) for your merchant category code, if you turn on **Authorization Adjustment**. The test account allows it. A live account needs Adyen to enable it for its merchant category code. EVtivity waits for the `AUTHORISATION_ADJUSTMENT` webhook, so synchronous adjustment is not required.
- 3D Secure 2
- The stored payment method ID (`tokenization.storedPaymentMethodId`) in the payment response
- Card-on-file payments started by the merchant without the CVC (`ContAuth` with `UnscheduledCardOnFile`). EVtivity charges saved cards this way. See [Charging with a Saved Card](https://www.evtivity.com/docs/integrations/adyen-payments#charging-with-a-saved-card).

Optional, in the Customer Area:

- **Developers** > **Additional data** > **Card summary** returns the last four digits with each payment, which saves a lookup when a driver saves a card.

## 7. Select Adyen

Select Adyen in Settings > Payment. Helm and CDK refuse `payments.provider: adyen`, so the dashboard is the only place to select it.

1. Finish steps 1 to 5: the settings are saved, **Test connection** succeeds, the webhook test shows `success`, and **Settings > Company Info > Country** is set.
2. In Settings > Payment > General, choose **Adyen** in **Provider for New Payments** and click **Save**.

Adyen cannot be selected while services of an earlier release are still connected, and earlier releases cannot process Adyen payments. A tool of your own that connects with the application's database user through the Node.js `postgres` library counts as such a service. Stop it, or connect it with another database user.

## 8. Going Live

1. Repeat steps 1 to 3 in your live Customer Area: a live merchant account, an API credential with the same roles, and a client key with the live origins.
2. In Settings > Payment > Adyen, set **Environment** to `live`, and enter the **Live URL Prefix** and **Live Region**.
3. Enter the live API key and client key, click **Save** and **Test connection**.
4. Click **Create Webhook** to create the live webhook. Live and test webhooks are separate. EVtivity refuses events of the other environment.
5. Leave **Authorization Adjustment** off unless Adyen has enabled authorisation adjustment for your live merchant category code.

## Content Security Policy

The portal and dashboard pages carry a Content Security Policy that allows Adyen's card fields and the 3D Secure pages of card issuers:

| Directive | Allows |
|---|---|
| `script-src`, `img-src` | `https://*.adyen.com` |
| `connect-src` | `https:`, which covers Adyen's API |
| `frame-src` | `https:`, for the 3D Secure pages of issuers |
| `form-action` | `https:`, because 3D Secure sends a form to the issuer's page |

If you serve the portal or the dashboard behind your own proxy and add a `Content-Security-Policy` header, the browser enforces both policies. Add the same sources to your header, or the card form or 3D Secure fails to load.

Adyen references: [API credentials](https://docs.adyen.com/development-resources/api-credentials), [Client key](https://docs.adyen.com/development-resources/client-side-authentication), [Webhooks](https://docs.adyen.com/development-resources/webhooks/configure-and-manage), [Secure webhooks](https://docs.adyen.com/development-resources/webhooks/secure-webhooks), [Live endpoints](https://docs.adyen.com/development-resources/live-endpoints).

## In This Section

- [Adyen Webhook](https://www.evtivity.com/docs/integrations/adyen-webhooks): Create the Adyen webhook from EVtivity or by hand, and test it on your machine.
- [How Payments Work with Adyen](https://www.evtivity.com/docs/integrations/adyen-payments): How EVtivity saves cards, handles 3D Secure, and captures and refunds payments that Adyen confirms by webhook.
- [Adyen in the Mobile App](https://www.evtivity.com/docs/integrations/adyen-mobile-app): What your app builds need so drivers can add a card with Adyen and return from 3D Secure.

## Next Steps

- [How Payments Work with Adyen](https://www.evtivity.com/docs/integrations/adyen-payments) for what happens to a hold, a capture and a refund
- [Payment Settings](https://www.evtivity.com/docs/csms/settings-payments) to set the default hold and the platform fee
