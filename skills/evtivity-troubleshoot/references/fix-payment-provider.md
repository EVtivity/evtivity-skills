# Payment provider not configured

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

`payments.provider` starts at `none`. Saving keys does not select a provider.

Confirm: the error code is `PAYMENT_PROVIDER_NOT_CONFIGURED` (400), or webhooks answer 500 `WEBHOOK_NOT_CONFIGURED`. Settings > Payment > General shows the selected provider and which providers are ready.

Fix: enter the provider's keys (Settings > Payment > Stripe or Adyen), then pick it in **Provider for New Payments**. Create the webhooks from the same page. Adyen also needs the company country (Settings > Company Info). The test provider needs `PAYMENTS_ALLOW_SIMULATED=true` (development only). A saved card stays with the provider that created it, so keep the old provider's keys until its payments settle. Full setup: evtivity-billing. A payment that waits for a decision: `references/fix-payments-need-attention.md`.
