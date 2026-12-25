Generated from https://www.evtivity.com/docs/csms/payment-request-answer. Do not edit.

# Say Whether a Payment Was Taken

Look up a payment the provider can no longer answer for, and tell EVtivity whether the amount was taken.

At the end EVtivity knows what became of a payment request without an answer, and nobody pays twice.

Sometimes a payment provider never answers a request, and EVtivity can no longer ask. Adyen keeps a request for about a week and has no lookup. EVtivity then never sends the request again, because the money may be taken already. You look the payment up and give the answer.

## Before You Start

- You have the `payments:write` permission.
- You can see payments in the dashboard of your payment provider. At Adyen this is the Customer Area.
- The **Payment** tab of the session shows **Waiting for the payment provider** with an amount, and the buttons **It Was Taken** and **It Was Not Taken**. A reservation fee shows them on the reservation page.

The buttons also show for a Stripe payment that is not in the Stripe account EVtivity uses today, because the account was changed. The page says so. Look the payment up in the earlier account. EVtivity also looks for it once a day for 30 days, in case the right API key is back.

## Find the Payment at Adyen

1. Sign in to the Customer Area and pick the merchant account that took the payment.
2. Open the list of payments: **Transactions** > **Payments**, or **Payments** > **Payment list**, depending on your version of the Customer Area.
3. Search for the payment. The page in EVtivity names what was asked, the amount and the time.
   - **Take the hold**: the merchant reference is `preauth_` and the session ID, for example `preauth_ses_a1b2c3d4e5f6`. For a guest it starts with `guest_preauth_`.
   - **Charge the rest of the cost**: this is a payment of its own. Its merchant reference starts with `topup_`.
4. Open the payment and check whether the amount was captured.
5. Copy the **PSP reference**, the 16 letters and digits that name the payment at Adyen.

## It Was Taken

1. On the **Payment** tab, click **It Was Taken**.
2. Paste the **Payment Reference**. At Adyen this is the PSP reference, at Stripe the ID of the payment (`pi_...`).
3. Click **It Was Taken** to confirm.

![Payment tab with the open request and the buttons It Was Taken and It Was Not Taken](https://www.evtivity.com/screenshots/csms/session-payment-request.png)

EVtivity records the payment with this reference and charges nothing. The driver gets the receipt. A reference that another payment already has is refused with `PAYMENT_REFERENCE_IN_USE`: you copied the reference of another charge.

## It Was Not Taken

1. On the **Payment** tab, click **It Was Not Taken**.
2. Read the amount and confirm.

The amount is then **Still owed**. Nothing charges it by itself. You can click **Try Again** or **Capture Hold**, or collect it with an invoice. EVtivity cannot charge a reservation fee again after this answer.

> **Warning:**
>
> Answer only after you have looked the payment up. If you say that the amount was not taken although it was, and collect it again, the driver pays twice.

If the provider reports the charge later all the same, EVtivity records it. When the driver has paid twice by then, the payment comes on the list as **Paid Twice**.

## When the Provider Refuses It Later

The provider can still refuse the request after you clicked **It Was Taken**. The amounts stay as they are. Operators get one email, and the payment is on the [list](https://www.evtivity.com/docs/csms/payments-need-attention) again with the reason **Refused after it was recorded as taken**. Check the reference in the dashboard of the provider, then answer once more:

- **It Was Taken**: the payment stays as it is recorded, and the question is closed.
- **It Was Not Taken**: EVtivity takes exactly this part off the payment. The amount is **Still owed**. When this part was refunded, the answer is refused with `409 PAYMENT_PART_REFUNDED`, because the money was taken.

When the provider reports that the capture with exactly your reference failed, EVtivity takes it off by itself.

## Worked Example

A session cost 62.40 EUR. The hold of 50.00 EUR was captured, and the charge of the rest got no answer from Adyen for a week. The Payment tab shows **Waiting for the payment provider** with 12.40 EUR.

- You find a payment of 12.40 EUR at Adyen with the status Settled. You click **It Was Taken** and paste its PSP reference. The session is paid: 50.00 + 12.40 = 62.40 EUR.
- You find no such payment. You click **It Was Not Taken**. The session shows **Still owed** with 12.40 EUR, and you click **Try Again** or generate an invoice.

## While the Answer Is Missing

- No invoice can be created for the session (`409 SESSION_PAYMENT_NOT_CONFIRMED`). An invoice over several sessions leaves it out and says so.
- **Capture Hold**, **Release Hold** and **Try Again** are not offered. For a payment at Adyen, the API answers `409 PAYMENT_REQUEST_NOT_SETTLED`.
- When the provider answers first, or another operator does, your answer is refused with `409 PAYMENT_REQUEST_CLOSED`. Reload the page to see the result.

## Next Steps

- [Payments That Need Attention](https://www.evtivity.com/docs/csms/payments-need-attention)
- [How Session Payments Are Settled](https://www.evtivity.com/docs/csms/payment-outcomes)
- [Adyen Payments](https://www.evtivity.com/docs/integrations/adyen-payments)
