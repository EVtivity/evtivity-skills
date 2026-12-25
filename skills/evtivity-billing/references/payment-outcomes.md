Generated from https://www.evtivity.com/docs/csms/payment-outcomes. Do not edit.

# How Session Payments Are Settled

What happens to the money when a session ends, who settles it, and what EVtivity does when the payment provider does not answer.

This page explains how EVtivity collects the cost of a session. It also explains the time between a request to the payment provider and its answer.

## Before a Session Starts

A driver who has to pay and has no usable payment method is refused before charging starts:

- An RFID card tap is refused. The driver gets a notice that a payment method is missing, at most once an hour.
- A remote start by an operator answers `PAYMENT_METHOD_REQUIRED`.
- A station that starts without asking, for example from its local list, is stopped with the reason **No Payment Method**.

A free tariff, a fleet on account, a prepaid RFID card and a roaming partner need no payment method. Otherwise EVtivity places a hold on the credit card.

## At the End of a Session

1. The session gets its final cost.
2. EVtivity captures the cost from the hold on the credit card, at most the amount of the hold.
3. When the cost is above the hold, EVtivity charges the rest to the same credit card as a second payment, the top-up. A guest has no saved credit card, so there is no top-up for a guest.
4. A session that cost nothing releases the hold.
5. The driver gets the receipt once the payment is known to be made.

A session of a prepaid RFID card takes the cost from its balance instead. A session on a fleet account goes on an invoice.

## Three Outcomes

Every request to a payment provider ends in one of three ways:

| Outcome | When | What EVtivity does |
|---|---|---|
| Done | The provider confirms it | Records the payment and sends the receipt |
| Declined | The provider refuses this payment | Records the reason. When nothing could be collected, the driver is told. |
| Not known | The provider does not answer, answers with a server error, or refuses the API key | Asks again. Nobody is told that the payment failed, and no receipt goes out. |

A missing answer is never treated as a decline. The provider may have taken the money although its answer got lost.

## When the Outcome Is Not Known

EVtivity stores each request before it sends it. A job runs every 10 minutes and asks again with the same request and the same idempotency key. The provider recognizes the key, so the driver is charged once.

- **Stripe** - EVtivity looks the payment up first. Stripe forgets a key after 24 hours. After that, EVtivity only looks the payment up and never sends the charge as a different one.
- **Adyen** - Adyen has no lookup. EVtivity repeats the request for six and a half days. The webhook can bring the answer earlier.
- **Payment terminals** - See [below](#payment-terminals).

When the provider answers that it does not know the payment, it was usually made with another API key. EVtivity then looks it up once a day for 30 days, in case the right key is back. Operators are told once and can [give the answer](https://www.evtivity.com/docs/csms/payment-request-answer) at any time.

After 24 hours without an answer, operators get the **Payments Need Attention** email. See [Payments That Need Attention](https://www.evtivity.com/docs/csms/payments-need-attention).

While the outcome of a payment is not known:

- The **Payment** tab shows **Waiting for the payment provider** with the amount, apart from **Still owed**. The amount may be paid already.
- A refund of the payment is refused.
- No invoice can be created for the session (`409 SESSION_PAYMENT_NOT_CONFIRMED`), so the driver does not pay twice. An invoice over several sessions leaves it out.

When EVtivity can no longer ask, an operator looks the payment up and gives the answer. See [Say Whether a Payment Was Taken](https://www.evtivity.com/docs/csms/payment-request-answer).

### Worked Example: a Lost Answer

A driver has a hold of 50.00. The session costs 62.40.

1. EVtivity captures 50.00. Stripe confirms it.
2. EVtivity asks for the top-up: 62.40 - 50.00 = 12.40. Stripe charges it, but the connection breaks before the answer arrives.
3. The payment shows 50.00 captured. The driver gets no receipt yet.
4. The job looks the charge up and finds it. The payment shows 62.40 captured, and the driver gets the receipt.

The credit card was charged 50.00 + 12.40 = 62.40, once.

## Payment Terminals

EVtivity reads a capture or release without an answer back every 5 minutes. When a terminal is offline, a test payment answers `PAYMENT_TERMINAL_OFFLINE`. Check its power and its network.

When the hold is gone before the capture, for example because it expired, the payment is **Failed** and the cost is not collected.

## A Declined Top-Up

A declined top-up leaves the hold captured. The Payment tab shows the rest as **Still owed**.

EVtivity tries the top-up again every day for 30 days. You can also generate an invoice for the rest. EVtivity stops trying once the session is on an invoice. See [Still Owed](https://www.evtivity.com/docs/csms/session-page#still-owed).

An amount below the minimum charge of Stripe is not tried. It stays on the payment as not collected.

## A Hold That Fails After the Top-Up

With Adyen, the capture of a hold can fail after the top-up was collected. The payment then stays **Captured** with the amount of the top-up, and its failure reason starts with "Only the top-up was collected."

- You can refund the top-up.
- The hold is not asked for again. Collect the rest with an invoice, as for a declined top-up.
- A fleet invoice does not bill the session again.

Example: a session costs 62.40, with a hold of 50.00 and a top-up of 12.40. The capture of the 50.00 fails. The payment shows 12.40 captured, and 50.00 is still owed.

## Who Settles a Session

One party settles each ended session, so nobody is charged twice:

| Case | Who settles it |
|---|---|
| The normal case | EVtivity, at the end of the session. When that did not run, the job settles it 10 minutes or more after the end. |
| A request to the provider has no answer | EVtivity asks again. When it can no longer ask, an operator says whether the amount was taken. |
| The provider accepted the request and confirms it later (Adyen) | The webhook of the provider |
| The session is on an invoice | The invoice. EVtivity does not capture an open hold of that session. The hold stays with an operator, also after a credit note takes the session off the invoice. |
| The hold was placed after the session ended, or the provider refused to capture or release it | An operator |
| A prepaid RFID card belongs to another driver by the time the session is settled | An operator |
| The final cost is not known yet | Nobody until the cost is known |

Payments that are left to an operator, or that wait for more than 24 hours, show on the **Payments** page under **Only Payments That Need Attention**. Operators also get an email. When an operator releases a hold, the cost of the session is **Still owed**.

## Next Steps

- [Payments That Need Attention](https://www.evtivity.com/docs/csms/payments-need-attention)
- [Refund a Session Payment](https://www.evtivity.com/docs/csms/session-refund)
- [Payment Providers](https://www.evtivity.com/docs/integrations/payment-providers)
