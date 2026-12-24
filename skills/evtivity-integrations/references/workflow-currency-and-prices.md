# Amounts, currency and price display

Part of the evtivity-integrations skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/payment-providers.md`.

- `payments.preAuthAmountCents` (default `5000`) is the default hold. `payments.platformFeePercent` (default `0`) is the fee kept from site host payouts. A site payment config overrides both.
- Payments are charged in the company currency (`company.currency`). Amounts are in cents.
- `company.taxBasis` (`net` or `gross`) decides how tariff prices are entered. `company.priceDisplay` decides only what drivers see. Session costs always include tax.
- Change the currency (confirm first) with `PUT /v1/settings/company.currency` and `{"value":"EUR"}`. An unsupported code answers 400 `VALIDATION_ERROR`. Past records keep their currency. Check with the public `GET /v1/portal/branding`.
