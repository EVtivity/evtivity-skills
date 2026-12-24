# Site payment config and Stripe Connect payouts

Part of the evtivity-integrations skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/stripe-connect.md`.

```bash
curl -s -X PUT "$EVTIVITY_API/v1/sites/$SITE_ID/payment-config" -H "Authorization: Bearer $EVTIVITY_TOKEN" \
  -H 'Content-Type: application/json' -d '{"isEnabled":true,"preAuthAmountCents":3000,"platformFeePercent":null}'
```

Send a connected account in `payoutAccountId` (the removed `stripeConnectedAccountId` answers 400). Onboard a site host (confirm first):

1. Give the site a country and a contact email.
2. `POST /v1/sites/$SITE_ID/payout-account` creates an Express account.
3. `POST /v1/sites/$SITE_ID/payout-account/invite` with `{"send":"email"}` or `{"send":"none"}` creates a 7-day EVtivity link. Never send a Stripe onboarding link itself.
4. After onboarding: `POST /v1/sites/$SITE_ID/payout-account/refresh`, then `GET /v1/sites/$SITE_ID/payout-account`.

Confirm: `status` is `active`. Until then, holds at the site are refused (409 `PAYOUT_ACCOUNT_NOT_READY`) and sessions there do not start.
