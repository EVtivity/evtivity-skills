# Invoices and payments

Part of the evtivity-billing skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/invoices.md`, `references/payments.md`.

- An issued invoice never changes: correct it with **Issue Credit Note** (full credit only), which releases its payments (`references/invoice-credit-note.md`).
- A session whose payment has no answer yet cannot go on an invoice (409 `SESSION_PAYMENT_NOT_CONFIRMED`): `references/workflow-payments-need-attention.md`.
- Money moves only through recorded payments. An overpayment leaves money to assign; release an allocation to move money between invoices, record a refund for money paid back outside EVtivity, reverse a payment entered by mistake (`references/payment-assign.md`, `references/payment-refund.md`). Changes are permanent and audited: confirm amounts with the user first.
- Every ledger write takes a `requestId` (UUID): reuse the same id when you retry, so the money is recorded once. Payments of method `provider` (card captures) are refused by hand with `PROVIDER_PAYMENT_LOCKED`.
