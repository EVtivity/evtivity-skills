# Payments that need attention

Part of the evtivity-billing skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/payments-need-attention.md` (every reason and what to do), `references/payment-request-answer.md`, `references/payment-outcomes.md`.

EVtivity settles payments on its own and asks again every 10 minutes when a provider does not answer. A payment comes on the list only when a person has to decide.

1. Open Payments and check **Only Payments That Need Attention**. The reason is under the status. Click the payment to open the **Payment** tab of its session.
2. Look the reason up in the table of `references/payments-need-attention.md`. Tell the user the reason, the amount and what each button does, and let the user decide. Each button moves money or closes a question about money.
3. **Capture Hold** takes the cost, at most the hold. **Release Hold** takes nothing, and the cost is then **Still owed**. **Try Again** charges the same credit card. **Generate Invoice** collects what is still owed.
4. **It Was Taken** and **It Was Not Taken** show when the provider can no longer answer. Never guess. The user first looks the payment up in the dashboard of the provider: a wrong **It Was Not Taken** can make the driver pay twice. **It Was Taken** needs the payment reference (the PSP reference at Adyen, `pi_...` at Stripe).

- **Waiting for the payment provider** is not **Still owed**: the amount may be paid already. No invoice can be created meanwhile (409 `SESSION_PAYMENT_NOT_CONFIRMED`).
- The provider has the truth about the money. Compare with its dashboard before you say what happened.
- Prepaid sessions without their debit and payment terminals are not on this list (`references/payments-need-attention.md`, "Not on the List").

Confirm: the payment has left the list.
