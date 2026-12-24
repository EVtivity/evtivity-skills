# Adyen

Part of the evtivity-integrations skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/adyen.md`.

1. Every API, OCPP, OCPI and worker process must run v0.1.38 or later. Never roll back below v0.1.38 after selecting Adyen.
2. Customer Area: API credential with the roles the page lists, API key, client key, and allowed origins for the portal and dashboard hosts.
3. Settings > Payment > Adyen: merchant account, environment, client key, API key. **Save**, then **Test connection**.
4. Settings > Company Info > **Country** must hold a two-letter ISO code. Adyen's card form does not start without it.
5. **Create webhook** at `https://<api host>/v1/webhooks/payments/adyen`. Local stack: a public HTTPS tunnel (`references/adyen-webhooks.md`).
6. Ask Adyen Support for the enablements the page lists before going live.
7. Select Adyen in the dashboard or with `PUT /v1/settings/payments` `{"provider":"adyen"}`. Helm and CDK refuse it. 409 `PAYMENT_PROVIDER_UPGRADE_PENDING` means an older process is connected or was seen in the last 10 minutes.

Limits: no platform fees or payouts per site, cards only, IDR not supported. Captures, cancellations and refunds are confirmed later by webhook (`references/adyen-payments.md`). Card setup in app builds: `references/adyen-mobile-app.md`.
