# Holds, capture, top-ups and refunds

Part of the evtivity-billing skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/payment-outcomes.md`, `references/session-refund.md`, `references/payment-providers.md`, `references/stripe-payments.md`, `references/adyen-payments.md`.

The normal flow needs no API call: hold at session start, capture of the final cost up to the hold at session end, a top-up charge for any cost above the hold, and a daily retry of failed top-ups for 30 days. A provider that does not answer has not declined: EVtivity asks again with the same idempotency key, so the driver is charged once.

```bash
curl -s "$EVTIVITY_API/v1/sessions/$SESSION_ID/payment" -H "Authorization: Bearer $EVTIVITY_TOKEN" \
  | jq '{status, provider, providerPaymentId, preAuthAmountCents, capturedAmountCents, refundedAmountCents, pendingOperation, failureReason, currency}'
```

Refund a payment, here or on the session Payment tab (`references/session-refund.md`; confirm session, amount and reason first). Omit `amountCents` for a full refund of the remaining amount:

```bash
curl -s -X POST "$EVTIVITY_API/v1/sessions/$SESSION_ID/refund" -H "Authorization: Bearer $EVTIVITY_TOKEN" \
  -H 'Content-Type: application/json' -d '{"amountCents":500,"reason":"Connector fault"}' \
  | jq '{status, refundStatus, refundedAmountCents}'
```

- `refundStatus: "succeeded"` means done. `"pending"` means the provider confirms it later. A refund can still fail days after it succeeded: the refunded amount then goes down again and operators get the **Payments Need Attention** email.
- 409 `REFUND_REFUSED` or `REFUND_PARTLY_REFUSED`: the message names the reason and what was refunded. 503 `REFUND_NOT_CONFIRMED` or `REFUND_PARTLY_NOT_CONFIRMED`: not known yet. Do not refund another way, wait and read the payment again.
- 409 `PAYMENT_OPERATION_PENDING`: an earlier request for this payment has no answer yet. Retry later.
- Failed top-up shortfall: `POST /v1/payments/{id}/retry-capture` (confirm first). 409 `PAYMENT_RECORD_NOT_RECOVERABLE` means no shortfall, `SESSION_ON_INVOICE` that the invoice collects it.
- Holds and payments that wait for a person: `references/workflow-payments-need-attention.md`.
