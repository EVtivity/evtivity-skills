Generated from https://www.evtivity.com/docs/csms/payments-need-attention. Do not edit.

# Payments That Need Attention

Find the credit card payments that wait for your decision, and collect, release or refund each one.

At the end every payment on the list is collected, released or refunded, and the list is empty.

EVtivity settles payments on its own. A payment comes on this list only when a person has to decide. It leaves the list by itself once it is settled.

## Before You Start

- You have the `payments:write` permission. The email goes only to active users who also have access to all sites.
- You can sign in to the dashboard of your payment provider.

## Work Through the List

1. Click **Payments** in the sidebar and check **Only Payments That Need Attention**. The button **Open These Payments** in the email opens the same list.
2. Read the reason under the status of a payment.
3. Click the payment. It opens the **Payment** tab of its session. A reservation fee opens its reservation.
4. Read the notice **This Payment Needs Attention**. It gives the reason in a sentence, and the reason of the payment provider when there is one.
5. Do what the table below says. Every button asks you to confirm and names the amount.

![Payments page with Only Payments That Need Attention checked and the reason under each status](https://www.evtivity.com/screenshots/csms/payments-needs-attention.png)

| Reason in the list | What you do |
|---|---|
| **No Answer From the Payment Provider** | Click **Try Again** while it shows. When the page says that the provider can no longer say what happened, [say whether the amount was taken](https://www.evtivity.com/docs/csms/payment-request-answer). |
| **Refused after it was recorded as taken** | [Answer once more](https://www.evtivity.com/docs/csms/payment-request-answer#when-the-provider-refuses-it-later) |
| **Not Confirmed by the Payment Provider** | Check the payment and the webhook log in the dashboard of the provider |
| **Hold Still Open, Session on an Invoice** | **Release Hold**. The invoice collects the cost. |
| **Hold Still Open, Invoice Voided or Credited** | **Capture Hold**, or **Release Hold** when the driver pays another way |
| **Hold Still Open, Request Refused** | Read the reason of the provider, then **Capture Hold** or **Release Hold** |
| **Hold Placed After the Session**, **Hold Still Open** | **Capture Hold** or **Release Hold** |
| **Refund Came Back**, **Refund Refused** | The driver does not have the money. [Refund it again](https://www.evtivity.com/docs/csms/session-refund), or pay it back another way. |
| **Refused, Cost Not Collected** | **Generate Invoice** next to **Still owed** |
| **Rest of the Cost Not Collected** | **Try Again** to charge the same credit card, or **Generate Invoice** |
| **Paid Twice** | Refund one of the two payments |
| **Paid and on an Open Invoice** | Refund the payment, or cancel the invoice with a [credit note](https://www.evtivity.com/docs/csms/invoice-credit-note) |
| **Differs From the Payment Provider** | Compare the payment with the dashboard of the provider. The provider has the truth about the money. |

## Capture or Release a Hold

- **Capture Hold** takes the cost of the session from the credit card, at most the hold. The rest of the hold ends. When the cost is above the hold, the question names the part that stays open.
- **Release Hold** ends the hold, and nothing is taken. The cost is then **Still owed**, and you can collect it with an invoice.

A session on an invoice offers only **Release Hold**, so the driver never pays twice. A session that did not complete offers only the release too.

### Worked Example

A driver has a hold of 50.00 EUR. The session cost 12.50 EUR, and the hold was placed after the session ended.

- **Capture Hold**: 12.50 EUR is taken, and 50.00 - 12.50 = 37.50 EUR ends.
- **Release Hold**: nothing is taken, and the session shows **Still owed** with 12.50 EUR.

## The Email

EVtivity also sends the **Payments Need Attention** email. It names each payment once for each problem, with a link to the page where you can act. Users with a phone number and SMS turned on get a short SMS with the number of payments.

| Part of the email | What it holds |
|---|---|
| **Outcome not known** | Payments the provider did not answer for, for 24 hours, payment terminals included |
| **Left to you** | Holds that are still open after the session |
| **Refused** | Payments or refunds the provider refused |
| **Found and recorded** | Payments the provider had made and EVtivity had not recorded. Check whether the session is also on a paid invoice. |
| **Paid and invoiced** | Paid sessions that an open invoice bills too |
| **Refunds that came back** | Refunds that failed after they were done |
| **Differences** | The number of payments the daily check found different |

You can edit both texts under **Notifications** > **System Events**, in the **Payment Alerts** group.

## Not on the List

- **Payment terminals.** The email links to the session. Its **Payment** tab says what the terminal did not answer. Check the terminal and the payment in the dashboard of its provider.
- **Refused payments of guests.** A guest has no account to invoice. Contact the guest by the email address on the **Guest Session** tab, or accept the loss.
- **Prepaid sessions without their debit.** The daily check names them.

## The Daily Check

Once a day, at 4 AM, EVtivity compares its payments with the provider. You read the details through the API: `GET /v1/payments/reconciliation` lists the runs, and `POST /v1/payments/reconciliation/run` starts one at once.

| `kind` of a difference | Meaning |
|---|---|
| None | The status or amount at the provider is another one |
| `pending_confirmation` | A request waits for its webhook for more than 24 hours |
| `rebill_pending` | The charge of **Bill Session** got no answer for 23 hours |
| `unsettled_session` | A session ended more than a day ago, and its hold is open or its prepaid balance was not debited |

## Next Steps

- [Say Whether a Payment Was Taken](https://www.evtivity.com/docs/csms/payment-request-answer)
- [How Session Payments Are Settled](https://www.evtivity.com/docs/csms/payment-outcomes)
- [Refund a Session Payment](https://www.evtivity.com/docs/csms/session-refund)
