# Troubleshoot a payment failure

Part of the evtivity-integrations skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

```bash
curl -s "$EVTIVITY_API/v1/settings/payments" -H "Authorization: Bearer $EVTIVITY_TOKEN" | jq '{provider, providers}'
docker compose logs --tail 200 api worker | grep -i -E 'payment|webhook|stripe|adyen'
```

| Symptom or code | Likely cause | Fix (reference) |
|---|---|---|
| 400 `PAYMENT_PROVIDER_NOT_CONFIGURED` | The selected provider cannot be used (credentials missing): paid sessions stop unbilled | Save the provider credentials (payment-providers) |
| Session stopped `MissingPaymentMethod`, 400 `PAYMENT_METHOD_REQUIRED` | The saved credit card belongs to a provider no longer set up | The driver adds a new credit card, or restore the old keys (payment-providers) |
| "Payment processing is not available at this time." | `payments.provider` is `none` | Select a provider (payment-providers) |
| 500 `WEBHOOK_NOT_CONFIGURED` | Signing secrets or Adyen webhook credentials not stored | Create the webhook again (stripe-webhooks, adyen-webhooks) |
| `WEBHOOK_SIGNATURE_*`, `WEBHOOK_AUTH_INVALID` | Wrong secret or Adyen Basic auth, or an event of another mode or merchant | Recreate the webhook in the same mode (stripe-webhooks, adyen-webhooks) |
| Stripe deliveries fail after an upgrade from v0.1.37 or earlier | Endpoint still on the removed `/v1/webhooks/stripe` | Move it to `/v1/webhooks/payments/stripe` (stripe-webhooks) |
| 409 `PAYOUT_ACCOUNT_NOT_READY` | Payout account not `active` | Finish onboarding, refresh (stripe-connect) |
| 409 `PAYMENT_PROVIDER_UPGRADE_PENDING` | An older process is connected | Finish the upgrade, wait 10 minutes (adyen) |
| Adyen card form fails | Missing company country or allowed origin | Company Info > Country and the client key origins (adyen) |
| Adyen payments stuck awaiting confirmation | Webhook missing or failing | Customer Area webhook event log (adyen-webhooks, adyen-payments) |
| Adyen hold adjustment never confirmed | The answer to the raise was lost | The daily reconciliation re-sends it after 1 hour with the same idempotency key; run it now with `POST /v1/payments/reconciliation/run`. Act only when listed as `pending_confirmation` after 24 hours (adyen-payments) |
| Test provider events never arrive | Worker not running | Start the worker (test-payment-provider) |

Run reconciliation on demand (also daily over the last 48 hours): `POST /v1/payments/reconciliation/run`. Stack failures: evtivity-troubleshoot. Never include keys, card numbers or webhook secrets in a bug report.
