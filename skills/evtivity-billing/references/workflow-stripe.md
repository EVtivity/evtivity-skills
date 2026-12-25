# Stripe

Part of the evtivity-billing skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/stripe.md`.

1. Keys: the user enters the Secret Key (or a restricted key with the listed permissions) and Publishable Key in Settings > Payment > Stripe, **Save**, then **Test Connection**.
2. Webhooks: two endpoints (platform and Connect) at `https://<api host>/v1/webhooks/payments/stripe`. **Create webhook** creates both and stores both secrets. It needs Stripe Connect turned on. Without Connect, create the platform endpoint by hand (`references/stripe-webhooks.md`). API (confirm first):

   ```bash
   curl -s -X POST "$EVTIVITY_API/v1/settings/stripe/webhook" -H "Authorization: Bearer $EVTIVITY_TOKEN" \
     -H 'Content-Type: application/json' -d '{"url":"https://api.example.com/v1/webhooks/payments/stripe","replace":false}'
   ```

   409 `PAYMENT_WEBHOOK_EXISTS` means endpoints exist at that URL. Ask before you resend with `"replace":true`: Stripe issues new secrets.
   An endpoint made by hand needs every event of the table in `references/stripe-webhooks.md`, `refund.updated` and `refund.failed` included. The Stripe tab names missing events only for endpoints that EVtivity created.
3. Local stack: Stripe cannot reach `localhost`. Use `stripe listen` with `--forward-to` and `--forward-connect-to` as `references/stripe-webhooks.md` shows, and enter its one `whsec_...` in both secret fields.
4. Select Stripe (confirm first): `PUT /v1/settings/payments` with `{"provider":"stripe"}`.
5. Going live: repeat with live keys and create the webhooks again in live mode. Events of the other mode are refused. Apple Pay and Google Pay for guests: `references/stripe-wallets.md`.

Confirm: Stripe shows `configured: true`, a test session paid with `4242 4242 4242 4242` reaches `captured`, and the webhook deliveries succeed.
