Generated from https://www.evtivity.com/docs/integrations/adyen-payments. Do not edit.

# How Payments Work with Adyen

How EVtivity saves cards, handles 3D Secure, and captures and refunds payments that Adyen confirms by webhook.

The card forms in the driver portal and the operator dashboard are Adyen's card fields. Card data goes from the browser to Adyen, never through EVtivity.

## Saved Cards and 3D Secure

When a driver adds a card in the portal, or an operator adds one for a driver in the dashboard, EVtivity asks Adyen to store it with a zero-amount check. The card issuer can ask for 3D Secure:

1. The browser opens the issuer's page.
2. The cardholder confirms the card there.
3. The browser comes back to `/payments/return` on the portal (`https://<portal host>/payments/return`) or the dashboard (`https://<csms host>/payments/return`). The page finishes the verification and goes back to the payment methods (in the dashboard, to the driver) with the message "Credit card saved.". For guest checkout, the portal page (`?flow=guest`) places the hold, starts the session, and opens the session page.

A refused card shows the reason Adyen gives ("The card was refused (...). Try a different card."), and nothing is saved. A failed verification shows "Authentication failed. The card was not saved." Both return pages must be reachable at the same host as the card form, and both hosts must be in the client key's allowed origins. EVtivity stores only Adyen's card token, the brand, and the last four digits.

## Charging with a Saved Card

A charging session on a saved card starts without the CVC and without 3D Secure. EVtivity places the hold as a payment the merchant starts on a stored card, as it does with Stripe. The Adyen test account accepts these payments. If your live account refuses them, ask Adyen Support to allow them (see [Adyen Support Enablements](https://www.evtivity.com/docs/integrations/adyen#6-adyen-support-enablements)).

## Guest Checkout

A guest enters a card on the station page. When the issuer asks for 3D Secure, the guest confirms the payment on the issuer's page and comes back to the portal, where the session starts. A refused card answers `PAYMENT_FAILED`, and the session does not start.

If the guest confirms at the issuer but never comes back, Adyen still reports the hold. EVtivity attaches it to the guest session while that session still waits for payment. Otherwise EVtivity cancels the hold, so no money stays held on the card without a session.

## Captures and Cancellations

Adyen confirms a capture or a cancellation later, through the webhook. EVtivity does not wait:

- When a session ends, the payment shows `captured` at once. The session's Payment tab marks it **Capture awaiting confirmation** under **Provider Confirmation** until the `CAPTURE` event arrives, usually within minutes. A cancellation shows **Cancellation awaiting confirmation**.
- When Adyen reports `CAPTURE_FAILED` for that capture, the payment becomes `failed`, and the driver gets the capture failed notification. With a collected top-up, the payment [stays `captured` with that amount](https://www.evtivity.com/docs/csms/payment-outcomes#a-hold-that-fails-after-the-top-up). A later `CAPTURE` event does not undo this.
- A cancelled hold shows `cancelled` at once. If Adyen cannot cancel it, EVtivity logs the error, and the hold expires at the issuer.
- When an open hold expires at Adyen (`EXPIRE`), the payment becomes `cancelled` with the reason `Adyen authorisation expired`. The driver gets no notification.

## Refunds

A refund starts as pending. The dashboard shows "Refund requested. The payment provider confirms it shortly." The refund counts toward the refunded amount only when Adyen confirms it with a `REFUND` event. The session's Payment tab lists every refund under **Refunds** with its state: **Pending confirmation**, **Succeeded**, or **Failed**. A `REFUND_FAILED` event marks the refund failed, and the amount stays charged. This also happens when the bank returns a refund that succeeded before. See [Refund a Session Payment](https://www.evtivity.com/docs/csms/session-refund). A refund you start in the Adyen Customer Area appears when its `REFUND` event arrives.

While a capture awaits confirmation, the Payment tab says "Refunds are possible once the provider confirms the capture.", and a refund through the API answers 409 `PAYMENT_OPERATION_PENDING`. Try again after the capture is confirmed. This keeps EVtivity from recording a refund of money that was never taken.

## When Adyen Does Not Answer

No answer, or one without a result (`Pending`, `Received`), is not a decline. EVtivity repeats the request, and Adyen charges once. After a week, [you give the answer](https://www.evtivity.com/docs/csms/payment-request-answer). See [How Session Payments Are Settled](https://www.evtivity.com/docs/csms/payment-outcomes).

## Costs Above the Hold

When a registered driver's session costs more than the hold, the **Authorization Adjustment** setting decides what happens:

- **Off** (default): EVtivity captures the hold and charges the difference as a second payment on the same saved card (a top-up), as with Stripe.
- **On**: EVtivity asks Adyen to raise the hold to the final cost. The Payment tab shows **Hold increase awaiting confirmation** until the `AUTHORISATION_ADJUSTMENT` event arrives. On success, EVtivity captures the final cost in one payment, and the driver gets the payment received notification. If Adyen refuses the adjustment, or the request fails, EVtivity captures the hold and charges the difference as a top-up, as with the switch off.

Turn it on only after Adyen enables authorisation adjustment for your merchant category code (see [Adyen Support Enablements](https://www.evtivity.com/docs/integrations/adyen#6-adyen-support-enablements)). A live account without the enablement refuses the adjustment, and every such session falls back to a top-up. A guest has no saved card, so a guest session is never adjusted and a cost above the hold is not collected.

## What Each Event Does

| Event code | Effect |
|---|---|
| `AUTHORISATION` | Attaches a guest hold confirmed after 3D Secure, or cancels a hold that belongs to no session. Settles a top-up, reservation fee or **Bill Session** charge whose answer got lost. |
| `CAPTURE` | Confirms the capture, also of a payment whose answer got lost |
| `CAPTURE_FAILED` | Marks the payment `failed`, or `captured` with the top-up only, and notifies the driver |
| `AUTHORISATION_ADJUSTMENT` | Success: captures the final cost on the raised hold. Failure: captures the hold and charges a top-up. |
| `CANCELLATION`, `TECHNICAL_CANCEL` | Confirms the cancellation EVtivity asked for. For an open hold that Adyen ended on its own, or that was cancelled in the Customer Area, cancels the payment with the reason `Adyen cancelled the authorisation`. |
| `EXPIRE` | Cancels an open hold that expired |
| `REFUND` | Confirms a refund and raises the refunded amount |
| `REFUND_FAILED` | Marks the refund failed and lowers the refunded amount if the refund had succeeded |
| `CHARGEBACK` | Writes a dispute warning to the log |
| `NOTIFICATION_OF_CHARGEBACK` | Accepted, no action |

An event that does not match the operation EVtivity waits for, or that arrives out of order, changes nothing. Each event applies once.

## Reconciliation

Adyen has no payment status lookup, so the daily reconciliation does not ask Adyen. It lists a capture, cancellation, or refund that has waited more than 24 hours for its event as a discrepancy of kind `pending_confirmation`. Check the webhook's event log in the Customer Area under **Developers** > **Webhooks**. A missing or failing webhook is the usual cause.

If EVtivity asked Adyen to raise a hold but the answer was lost, the next daily reconciliation sends the same request again once it is more than 1 hour old. It uses the same idempotency key, so Adyen replays its first answer or raises the hold once, and the session settles as usual. A hold increase still open after 24 hours is listed as `pending_confirmation`. You need to act only when it is listed.

## Next Steps

- [Adyen](https://www.evtivity.com/docs/integrations/adyen) to set it up, step by step
- [Payment Providers](https://www.evtivity.com/docs/integrations/payment-providers) for the payment lifecycle and every payment status
