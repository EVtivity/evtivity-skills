# Holds, capture, top-ups and refunds

Part of the evtivity-integrations skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/payment-providers.md`, `references/stripe-payments.md`, `references/adyen-payments.md`.

The normal flow needs no API call: hold at session start, capture of the final cost up to the hold at session end, a top-up charge for any cost above the hold, and a daily retry of failed top-ups.

```bash
curl -s "$EVTIVITY_API/v1/sessions/$SESSION_ID/payment" -H "Authorization: Bearer $EVTIVITY_TOKEN" \
  | jq '{status, provider, providerPaymentId, preAuthAmountCents, capturedAmountCents, refundedAmountCents, pendingOperation, failureReason, currency}'
```

Refund a payment, here or on the session Payment tab (`references/session-page.md`; confirm session, amount and reason first). Omit `amountCents` for a full refund of the remaining amount:

```bash
curl -s -X POST "$EVTIVITY_API/v1/sessions/$SESSION_ID/refund" -H "Authorization: Bearer $EVTIVITY_TOKEN" \
  -H 'Content-Type: application/json' -d '{"amountCents":500,"reason":"Connector fault"}' \
  | jq '{status, refundStatus, refundedAmountCents}'
```

- `refundStatus: "succeeded"` means done. `"pending"` means Adyen or the async test provider confirms it later.
- 409 `PAYMENT_OPERATION_PENDING`: an Adyen capture is not confirmed yet. Retry later.
- Failed top-up shortfall: `POST /v1/payments/{id}/retry-capture` (confirm first). 409 `PAYMENT_RECORD_NOT_RECOVERABLE` means no shortfall.
