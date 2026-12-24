# Guest, QR and prepaid payments

Part of the evtivity-integrations skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/payment-providers.md`.

- The guest hold is the cost ceiling. A cost above it is not collected.
- Stripe guest checkout has no 3D Secure step, so a card that needs it is declined (400 `PAYMENT_FAILED`). Adyen runs 3D Secure.
- What a guest sees: public `GET /v1/portal/guest/charger-config/{stationId}/{evseId}` (`paymentEnabled`, `paymentProvider`, `preAuthAmountCents`, `currency`, `isFree`).
- Prepaid tokens: `prepaidBalanceCents` with `POST /v1/tokens` or `PATCH /v1/tokens/{id}`. `null` makes the token postpaid. The balance is debited at session end.
- OCPP 2.1 dynamic QR codes: `PUT /v1/stations/{id}/web-payments`. Payment terminals: `POST /v1/ad-hoc-payments`. Both need an online OCPP 2.1 station.
