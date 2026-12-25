Generated from https://www.evtivity.com/docs/integrations/adyen-webhooks. Do not edit.

# Adyen Webhook

Create the Adyen webhook from EVtivity or by hand, and test it on your machine.

Adyen confirms captures, refunds, cancellations, chargebacks, and expired holds through a webhook. Without a working webhook, captures and refunds stay unconfirmed. The URL is:

```bash
https://<api host>/v1/webhooks/payments/adyen
```

The URL must be public HTTPS with a host name that resolves on the internet. Adyen checks the URL when the webhook is saved and refuses `localhost`, private addresses, and names it cannot resolve. For local tests, see [Local Testing](#local-testing).

## Before You Start

- You need `settings.payment:write`.
- The Adyen settings are saved in EVtivity, and **Test connection** succeeds. See [Adyen](https://www.evtivity.com/docs/integrations/adyen).
- The API has a public HTTPS address with a host name that resolves on the internet. For tests on your machine, see [Local Testing](#local-testing).

## Create the Webhook from EVtivity

1. Save the API key and merchant account, and make sure the credential has the webhook role (**Test connection** shows it).
2. In Settings > Payment > Adyen, check the **Webhook URL**. It shows the API URL of your deployment followed by `/v1/webhooks/payments/adyen`. Change the host if Adyen must reach the API through another address, such as a tunnel. The path must stay `/v1/webhooks/payments/adyen`, and the URL must start with `https://`.
3. Click **Create Webhook**. EVtivity:
   1. creates a standard webhook on the merchant account, switched off, with JSON format, TLS 1.3, a new Basic auth username and password, and the 13 event codes below
   2. asks Adyen for a new HMAC key
   3. stores the username, password, and HMAC key
   4. switches the webhook on and deletes any duplicate webhook at the same URL
   5. asks Adyen to send a test `AUTHORISATION` event and shows the result
4. A successful test shows `success` with response code `200`. A failed test shows the code EVtivity's API answered, or that Adyen could not connect.

The webhook is switched on only after the credentials are stored, so no event arrives that EVtivity cannot verify.

EVtivity manages only the webhook at the URL you enter (same host and path). If a webhook already exists at that URL, EVtivity asks before it replaces it. Replacing updates the same webhook in place, and leaves it switched on, with a new username, password, and HMAC key. The previous HMAC key stays accepted (`adyen.hmacKeyPreviousEnc`), so events Adyen signed before the change still verify. An event that arrives during the change and fails the credential check is retried by Adyen. Several EVtivity deployments can share one merchant account: the EVtivity webhooks of another deployment, at another URL, are listed under **Other EVtivity Deployments** and are never changed. If your deployment moves to a new URL, delete its old webhook in the Customer Area.

| Answer | Cause | Fix |
|---|---|---|
| 400 `VALIDATION_ERROR` | The URL is not `https`, its path is not exactly `/v1/webhooks/payments/adyen`, or it has a query | Correct the URL |
| 400 `PAYMENT_PROVIDER_NOT_CONFIGURED` | API key, merchant account, or client key missing | Save the settings |
| 400 `PAYMENT_PROVIDER_PERMISSION_MISSING` | The credential lacks Management API - Webhooks read and write | Add the role in step 2 of [Adyen](https://www.evtivity.com/docs/integrations/adyen) |
| 400 `PAYMENT_PROVIDER_CONNECTION_FAILED` | Adyen refused the request, for example a URL it cannot resolve. The message is Adyen's. | Fix the cause Adyen names |
| 409 `PAYMENT_WEBHOOK_EXISTS` | A webhook already exists at this URL | Confirm the replacement |

## Create the Webhook by Hand

1. In the Customer Area, open **Developers** > **Webhooks**, click **Create new webhook**, choose **Standard webhook**, and click **Add**.
2. Under **General**, enter a description and select your merchant account.
3. Under **Server configuration**, enter the URL `https://<api host>/v1/webhooks/payments/adyen`, choose method **JSON**, and encryption protocol **TLSv1.3** (or **TLSv1.2**).
4. Under **Security**, enter a **Basic authentication** username and a long random password. Generate an **HMAC key** and copy it.
5. Under **Events**, select exactly these event codes:

   | Event code | Event code | Event code |
   |---|---|---|
   | `AUTHORISATION` | `AUTHORISATION_ADJUSTMENT` | `CAPTURE` |
   | `CAPTURE_FAILED` | `CANCELLATION` | `TECHNICAL_CANCEL` |
   | `REFUND` | `REFUND_FAILED` | `CHARGEBACK` |
   | `EXPIRE` | `RECURRING_CONTRACT` | `REFUNDED_REVERSED` |
   | `NOTIFICATION_OF_CHARGEBACK` | | |

   A new standard webhook leaves out `EXPIRE` by default, so check it.
6. In EVtivity, enter the username in **Webhook Username**, the password in **Webhook Password**, and the HMAC key in **HMAC Key**. Click **Save**.
7. Back in the Customer Area, switch **Enabled** on and click **Save configuration**. Then use **Test configuration** to send a test event.

## How Requests Are Checked

Every request must carry the Basic auth username and password, and every event in it a valid HMAC signature. The endpoint answers:

| Answer | When |
|---|---|
| 200 `[accepted]` | Every event verified. Each event is processed once, and a repeated delivery is acknowledged and skipped. |
| 401 `WEBHOOK_SIGNATURE_MISSING` or `WEBHOOK_AUTH_INVALID` | Basic auth credentials missing or wrong |
| 400 `WEBHOOK_SIGNATURE_INVALID` | An event has a wrong HMAC signature, or the merchant account or live flag does not match |
| 400 `WEBHOOK_SIGNATURE_MISSING` | An event has no HMAC signature |
| 500 | EVtivity could not apply the event yet, for example a refund of a charge whose answer it still waits for. Adyen delivers it again. |
| 500 `WEBHOOK_NOT_CONFIGURED` | No HMAC key, username, or password stored. Adyen retries later. |

Adyen retries failed deliveries for up to 30 days. Adyen publishes no IP ranges and advises against IP allowlists, so do not restrict the endpoint by address. On AWS (CDK), the WAF exempts exactly this path from the country rule and gives it its own rate limit.

[What Each Event Does](https://www.evtivity.com/docs/integrations/adyen-payments#what-each-event-does) lists the payment changes the events trigger.

## Local Testing

Adyen cannot reach `localhost`. Expose the local API through a public HTTPS tunnel, for example with [cloudflared](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/do-more-with-tunnels/trycloudflare/):

1. With the Docker Compose stack running (API on port 7102), start a quick tunnel:

   ```bash
   cloudflared tunnel --url http://localhost:7102
   ```

2. Copy the `https://<random>.trycloudflare.com` address it prints.
3. In Settings > Payment > Adyen, set the **Webhook URL** to `https://<random>.trycloudflare.com/v1/webhooks/payments/adyen` and click **Create Webhook**. The test event result appears in the card.

A quick tunnel gets a new address each time it starts. Click **Create Webhook** again after each restart. EVtivity creates a webhook for the new address and leaves the old one, which then appears under **Other EVtivity Deployments**. Delete it in the Customer Area. Use a named Cloudflare tunnel for a stable address.

## Next Steps

- [Adyen](https://www.evtivity.com/docs/integrations/adyen) to finish the setup and select the provider
- [How Payments Work with Adyen](https://www.evtivity.com/docs/integrations/adyen-payments) for what each event does
