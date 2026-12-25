Generated from https://www.evtivity.com/docs/csms/session-refund. Do not edit.

# Refund a Session Payment

Pay all or part of a session back to the driver, and handle a refund that is pending, fails or gets no answer.

At the end the money is on its way back to the credit card or RFID card that paid for the session.

## Before You Start

- You have the `payments:write` permission.
- The payment is **Captured** or **Partially Refunded**.
- The provider confirmed the capture. Until then, the Payment tab says "Refunds are possible once the provider confirms the capture."

A payment you recorded by hand, such as a bank transfer, is refunded on its own page. See [Refund or Reverse a Payment](https://www.evtivity.com/docs/csms/payment-refund). A reservation fee is refunded on the reservation page.

## Refund the Session

1. Open the session and select the **Payment** tab.
2. Click **Refund**.
3. Check the amount. Everything that is not refunded yet is filled in. Enter less for a partial refund.
4. Enter the **Reason**.
5. Click **Issue Refund**.

![Payment tab of a session with the payment status and amounts](https://www.evtivity.com/screenshots/csms/session-payment-tab.png)

The refund appears under **Refunds**, with its amount, state, time and the ID of the provider. The driver is notified when the refund is done.

| State | Meaning |
|---|---|
| **Pending confirmation** | The provider accepted the refund and has not finished it. The amount is reserved, but does not count as refunded yet. |
| **Succeeded** | The refund is done and counts as refunded |
| **Failed** | The driver did not get the money. The amount does not count as refunded, and you can refund it again. |

Adyen confirms every refund later. A Stripe refund is usually done at once, but some banks need longer.

## Several Refunds of One Payment

You can refund a payment in several steps, up to the captured amount. Refunds you make in the dashboard of the provider show in the same list.

### Worked Example

A session was captured with 40.00 EUR.

1. You refund 10.00 EUR. It succeeds. The payment is **Partially Refunded**, and 40.00 - 10.00 = 30.00 EUR can still be refunded.
2. You refund 5.00 EUR. While it is pending, 40.00 - 10.00 - 5.00 = 25.00 EUR can still be refunded.
3. The 5.00 EUR refund fails. The refunded amount stays 10.00 EUR, and 30.00 EUR can be refunded again.

When a session was paid with a hold and a top-up, one refund can become two at the provider. EVtivity refunds the hold first, then the top-up. When only the top-up was collected, you can refund that amount.

## Refund to a Prepaid RFID Card

The money goes back to the balance of the RFID card that paid. When the RFID card is inactive, revoked or expired, EVtivity asks **Refund to an RFID Card That Cannot Be Used?** Click **Refund Anyway** to put the money on it.

The refund is refused when the RFID card belongs to another driver, was deleted, or holds no balance in this currency. Pay the driver back another way.

## If the Refund Does Not Go Through

| Message or code | Meaning | What you do |
|---|---|---|
| `REFUND_REFUSED` | The provider refused the refund. Nothing was refunded. The message names its reason. | Fix the reason, then refund again. The refund is sent as another request. |
| `REFUND_PARTLY_REFUSED` | The provider refunded the amount in the message and refused the rest | Refund the rest again, or pay it back another way |
| `REFUND_NOT_CONFIRMED`, `REFUND_PARTLY_NOT_CONFIRMED` | The provider did not answer. It is not known whether the refund was made. | Wait. EVtivity asks again every 10 minutes, and nothing is refunded twice. When the provider refuses it in the end, the payment shows **Refund Refused** in the list of [payments that need attention](https://www.evtivity.com/docs/csms/payments-need-attention). |
| `PAYMENT_OPERATION_PENDING` | An earlier request for this payment has no answer yet | Wait until it is settled. The same refund amount can be asked again. When EVtivity stopped asking for an earlier refund at Stripe, it reads the refunds there first, and you can refund another amount. |
| `REFUND_EXCEEDS_REMAINING` | The amount is more than can still be refunded | Enter a lower amount |

A refund can also fail days after it succeeded, because the bank returned the money. The refund then changes to **Failed**, the refunded amount goes down again, and operators get the [Payments Need Attention](https://www.evtivity.com/docs/csms/payments-need-attention) email.

## Refunds and Invoices

A refund never changes an issued invoice. The invoice page lists the refunds of its sessions and fees in the **Refunds** card. To correct the invoice itself, [issue a credit note](https://www.evtivity.com/docs/csms/invoice-credit-note).

## Next Steps

- [Refund a Session from a Support Case](https://www.evtivity.com/docs/csms/support-case-refund)
- [Payments That Need Attention](https://www.evtivity.com/docs/csms/payments-need-attention)
- [How Session Payments Are Settled](https://www.evtivity.com/docs/csms/payment-outcomes)
