Generated from https://www.evtivity.com/docs/integrations/stripe. Do not edit.

# Stripe

Set up Stripe as the payment provider, from the API keys to live mode.

Stripe is the production card payment provider of EVtivity. This page walks through the setup in order. The pages below cover webhooks, payouts to site hosts and wallets. [Payment Providers](https://www.evtivity.com/docs/integrations/payment-providers) explains how the active provider is chosen and how payments flow.

## Before You Start

- You need `settings.payment:write` to save the keys and select the provider.
- You have a Stripe account, or you create one at Stripe.

## 1. API Keys

1. In the Stripe Dashboard, open [API keys](https://dashboard.stripe.com/apikeys). Start in a sandbox or test mode.
2. Copy the **Publishable key** (`pk_test_...`).
3. Copy the **Secret key** (`sk_test_...`), or create a restricted key (`rk_test_...`). A restricted key needs write access to PaymentIntents, SetupIntents, Customers, PaymentMethods, Refunds, Ephemeral Keys, and Webhook Endpoints. Write access includes read access: EVtivity reads PaymentIntents and Refunds back, for example to find a payment whose answer got lost. The key also needs read access to Balance, Transfers, and Application Fees. For Stripe Connect, it also needs write access to Accounts and Account Links. For Apple Pay and Google Pay, it also needs read and write access to Payment Method Domains.
4. In EVtivity, open Settings > Payment > Stripe and enter both keys in **Secret Key** and **Publishable Key**. Click **Save**.
5. Click **Test Connection**. A success message confirms the secret key.

| Field | Setting | Description |
|---|---|---|
| **Secret Key** | `stripe.secretKeyEnc` | Secret or restricted API key. Stored AES-256-GCM encrypted. |
| **Publishable Key** | `stripe.publishableKey` | Publishable key for the card forms in the portal and dashboard |
| **Webhook Signing Secret** | `stripe.webhookSecretEnc` | Signing secret (`whsec_...`) of the platform webhook endpoint. Stored encrypted. |
| **Connect Webhook Signing Secret** | `stripe.connectWebhookSecretEnc` | Signing secret (`whsec_...`) of the Connect webhook endpoint. Stored encrypted. |

The secret fields never show the stored value, to any user. A stored secret shows **Configured**. Type a value to replace it, or click **Remove stored value** to remove it when you save. The default pre-auth amount and the platform fee are on the General tab (`payments.preAuthAmountCents`, `payments.platformFeePercent`) and apply to every provider. See [Payment Settings](https://www.evtivity.com/docs/integrations/payment-providers#payment-settings).

On Helm, you can pass the secret key as `appSettings.sensitive.stripeSecretKey`. Enter the publishable key in the dashboard. There are no environment variables for Stripe credentials.

## 2. Webhooks

Stripe reports refunds, failed refunds, disputes and account changes through webhooks. Click **Create Webhook** on the Stripe tab. [Stripe Webhooks](https://www.evtivity.com/docs/integrations/stripe-webhooks) has the steps, the manual setup and local testing.

## 3. Select Stripe

Open Settings > Payment > General, select **Stripe** in **Provider for New Payments**, and click **Save**. Saving the keys does not select Stripe.

## 4. Going Live

When you go live, repeat step 1 with the live keys (`sk_live_...`, `pk_live_...`) and create the webhooks again in live mode. Test and live webhook endpoints have different signing secrets. EVtivity checks the mode: it refuses a test event while a live key is stored, and a live event while a test key is stored.

## In This Section

- [Stripe Webhooks](https://www.evtivity.com/docs/integrations/stripe-webhooks): Create the two Stripe webhook endpoints from EVtivity or by hand, and test them on your machine.
- [How Payments Work with Stripe](https://www.evtivity.com/docs/integrations/stripe-payments): How EVtivity places holds, charges a cost above the hold, handles 3D Secure and refunds with Stripe.
- [Stripe Connect](https://www.evtivity.com/docs/integrations/stripe-connect): Pay out each site to the Stripe account of its site host and keep a platform fee.
- [Apple Pay and Google Pay](https://www.evtivity.com/docs/integrations/stripe-wallets): Register your portal domain in Stripe so guests can pay with Apple Pay and Google Pay.

## Next Steps

- [How Payments Work with Stripe](https://www.evtivity.com/docs/integrations/stripe-payments) for what happens to a hold, a capture and a refund
- [Payment Settings](https://www.evtivity.com/docs/csms/settings-payments) to set the default hold and the platform fee
