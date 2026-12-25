Generated from https://www.evtivity.com/docs/integrations/stripe-webhooks. Do not edit.

# Stripe Webhooks

Create the two Stripe webhook endpoints from EVtivity or by hand, and test them on your machine.

Stripe tells EVtivity about failed payments, refunds, disputes, and changes to connected accounts through webhooks. EVtivity needs two webhook endpoints, both sending to the same URL:

```bash
https://<api host>/v1/webhooks/payments/stripe
```

| Endpoint | Listens to | Events | Signing secret |
|---|---|---|---|
| Platform | Your account | `payment_intent.payment_failed`, `charge.refunded`, `refund.updated`, `refund.failed`, `charge.dispute.created` | **Webhook Signing Secret** |
| Connect | Connected accounts | `account.updated` | **Connect Webhook Signing Secret** |

Both endpoints use API version `2026-09-30.endive`, the version the EVtivity server pins. Destination charges happen on your platform account, so their payment events come from the platform endpoint. The Connect endpoint carries only the status changes of site host accounts.

The URL must be public HTTPS. Stripe cannot reach `localhost` or a private network. For local tests, see [Local Testing](#local-testing).

## Before You Start

- You need `settings.payment:write`.
- The Stripe secret key is saved in EVtivity, and **Test Connection** succeeds. See [Stripe](https://www.evtivity.com/docs/integrations/stripe).
- The API has a public HTTPS address with a host name that resolves on the internet. For tests on your machine, see [Local Testing](#local-testing).

## Create the Webhooks from EVtivity

1. Save the Stripe keys first.
2. Turn on Stripe Connect for your Stripe account ([Connect](https://dashboard.stripe.com/connect)). Stripe refuses the Connect endpoint without it, and EVtivity then creates neither endpoint. Without Connect, create the platform endpoint by hand instead.
3. In Settings > Payment > Stripe, check the **Webhook Endpoint URL**. It shows the API URL of your deployment followed by `/v1/webhooks/payments/stripe`. Change the host if Stripe must reach the API through another address, such as a tunnel. The path must stay `/v1/webhooks/payments/stripe`, and the URL must start with `https://`.
4. Click **Create Webhook**. EVtivity creates both endpoints in Stripe and stores both signing secrets. The signing secret fields on the Stripe tab then show **Configured**.
5. The card lists the endpoints with their scope, URL, events, API version, and state.

EVtivity manages only the endpoints at the URL you enter (same host and path). If EVtivity endpoints already exist at that URL, EVtivity asks before it replaces them. Replacing creates two new endpoints with new signing secrets, then deletes the old ones at that URL, so events keep arriving during the change. Several EVtivity deployments, such as a test and a staging deployment, can share one Stripe account: the endpoints of another deployment, at another URL, are listed under **Other EVtivity Deployments** and are never changed. If your deployment moves to a new URL, delete its old endpoints in the Stripe Dashboard.

| Answer | Cause | Fix |
|---|---|---|
| 400 `VALIDATION_ERROR` | The URL is not `https`, or its path is not exactly `/v1/webhooks/payments/stripe`, or it has a query | Correct the URL |
| 400 `PAYMENT_PROVIDER_NOT_CONFIGURED` | No Stripe keys stored | Save the keys |
| 400 `PAYMENT_PROVIDER_PERMISSION_MISSING` | The restricted key cannot write Webhook Endpoints | Grant Webhook Endpoints write access |
| 400 `PAYMENT_PROVIDER_CONNECTION_FAILED` | Stripe refused the request, for example a URL it cannot reach or Connect not enabled. The message is Stripe's. | Fix the cause Stripe names |
| 409 `PAYMENT_WEBHOOK_EXISTS` | EVtivity endpoints already exist at this URL | Confirm the replacement |

## Add Missing Events

A webhook can miss the events for changed and failed refunds, for example when you created it by hand. EVtivity then learns late, or not at all, that a refund changed or failed.

The **Webhooks** card in Settings > Payment > Stripe names the missing events in a warning. It checks the endpoints at the **Webhook Endpoint URL** that EVtivity created. To add the events:

1. Click **Create Webhook**.
2. Confirm **Replace the Existing Webhooks?** with **Replace**.

The warning disappears. EVtivity stores the signing secrets of the replaced endpoints.

The card does not check an endpoint you created by hand. Open it in the Stripe Dashboard and compare its events with the table at the top of this page. The endpoint of **Your account** needs `refund.updated` and `refund.failed`. If you click **Create Webhook** instead, delete the endpoint you created by hand afterwards, because its signing secret is replaced in EVtivity.

## Create the Webhooks by Hand

Use this when you prefer to manage endpoints in Stripe yourself.

1. Open the [Webhooks](https://dashboard.stripe.com/webhooks) tab in Stripe Workbench and click **Create an event destination**.
2. Select **Your account**, select API version `2026-09-30.endive`, and select the events `payment_intent.payment_failed`, `charge.refunded`, `refund.updated`, `refund.failed`, and `charge.dispute.created`.
3. Click **Continue**, select **Webhook endpoint**, click **Continue**, and enter the URL `https://<api host>/v1/webhooks/payments/stripe`. Create the destination.
4. On the endpoint page, click **Reveal secret** and copy the `whsec_...` value into **Webhook Signing Secret** in Settings > Payment > Stripe.
5. If you use Stripe Connect, repeat steps 1 to 4 with **Connected accounts** instead of **Your account**, the event `account.updated`, and the same URL. Copy its secret into **Connect Webhook Signing Secret**.
6. Click **Save**.

On Helm, set `appSettings.sensitive.stripeWebhookSecret` and `appSettings.sensitive.stripeConnectWebhookSecret` instead.

## How Events Are Handled

| Event | Action |
|---|---|
| `payment_intent.payment_failed` | Marks a pending or pre-authorized payment as failed. A captured, refunded, or cancelled payment is not changed. |
| `charge.refunded`, `refund.updated`, `refund.failed` | Reads the refunds of the payment from Stripe and updates the refunded amount and the status. A failed refund lowers the refunded amount again. When Stripe does not answer, the event answers 500, and Stripe delivers it again. |
| `charge.dispute.created` | Logs a dispute warning for operator review |
| `account.updated` | Reads the connected account from Stripe and updates the payout account status of its site. The event content itself is not trusted. |

Other events are acknowledged and ignored.

EVtivity checks the `Stripe-Signature` header of every request against the platform secret, then the Connect secret. Until a secret and the Stripe keys are set, the endpoint answers 500 `WEBHOOK_NOT_CONFIGURED`, so Stripe retries later. A missing signature answers 400 `WEBHOOK_SIGNATURE_MISSING`, a wrong one 400 `WEBHOOK_SIGNATURE_INVALID`. Each event ID is processed once, and a repeated delivery is acknowledged and skipped. Stripe retries a failed delivery for up to three days in live mode, and a few times over a few hours in a sandbox. An event of the other mode than the secret key, such as a test event on a live key, answers 400 `WEBHOOK_SIGNATURE_INVALID`.

## Local Testing

Stripe cannot send webhooks to `localhost`. The Stripe CLI forwards them instead.

1. [Install the Stripe CLI](https://docs.stripe.com/stripe-cli) and run `stripe login`.
2. With the Docker Compose stack running (API on port 7102), forward both scopes to the local API:

   ```bash
   stripe listen \
     --forward-to http://localhost:7102/v1/webhooks/payments/stripe \
     --forward-connect-to http://localhost:7102/v1/webhooks/payments/stripe
   ```

3. The CLI prints one signing secret (`whsec_...`) for the session. Enter it in both **Webhook Signing Secret** and **Connect Webhook Signing Secret**, then click **Save**.
4. Trigger events in another terminal:

   ```bash
   stripe trigger charge.refunded
   stripe trigger --stripe-account acct_... account.updated
   ```

   The API log shows each event as verified. Triggered payment events do not match EVtivity payments, so they are acknowledged and ignored. Run real test sessions to exercise the payment handlers.

To test the **Create Webhook** button locally, expose the API through a public HTTPS tunnel, for example `cloudflared tunnel --url http://localhost:7102`, and enter the tunnel URL plus `/v1/webhooks/payments/stripe` as the webhook URL.

Pay with Stripe test cards, such as `4242 4242 4242 4242` with any future expiry date and any CVC. See [Stripe test cards](https://docs.stripe.com/testing).

## Next Steps

- [Stripe](https://www.evtivity.com/docs/integrations/stripe) to select the provider and go live
- [Stripe Connect](https://www.evtivity.com/docs/integrations/stripe-connect) to pay out sites to their own host
