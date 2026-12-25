# Guest, QR and prepaid payments

Part of the evtivity-billing skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/payment-providers.md`, `references/token-prepaid.md`.

- The guest hold is the cost ceiling. A cost above it is not collected.
- Stripe guest checkout has no 3D Secure step, so a card that needs it is declined (400 `PAYMENT_FAILED`). Adyen runs 3D Secure.
- What a guest sees: public `GET /v1/portal/guest/charger-config/{stationId}/{evseId}` (`paymentEnabled`, `paymentProvider`, `preAuthAmountCents`, `currency`, `isFree`).
- Prepaid tokens: `prepaidBalanceCents` with `POST /v1/tokens` or `PATCH /v1/tokens/{id}`. `null` makes the token postpaid. The balance is debited at session end.
- To load money on a prepaid RFID card, use **Add Money** on the token page (confirm first). Setting `prepaidBalanceCents` replaces the balance and can lose the debit of a session that ends at that moment.
- Dynamic QR codes, one station or a whole site: evtivity-csms (`../evtivity-csms/references/site-dynamic-qr-codes.md`). Printed QR codes keep working beside them. API: `PUT /v1/stations/{id}/web-payments`. Payment terminals: `POST /v1/ad-hoc-payments`. Both need an online OCPP 2.1 station.
