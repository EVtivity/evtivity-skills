# Payments that need attention

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/payments-need-attention.md`, `references/payment-request-answer.md`.

EVtivity settles payments on its own. This list is not a fault of the installation: it holds the payments where a person has to decide. Ask the user before every button, because each one moves money or closes a question about money.

Confirm: Payments > **Only Payments That Need Attention** lists the payment with its reason.

| What you see | Cause | Fix |
|---|---|---|
| **Waiting for the payment provider**, or **No Answer From the Payment Provider** | The provider did not answer. The money may be taken already. | Wait: EVtivity asks again every 10 minutes. After 24 hours look at the API key and the network of the server. Click **Try Again** while it shows. |
| Buttons **It Was Taken** and **It Was Not Taken** | The provider can no longer answer | The user looks the payment up in the dashboard of the provider, then answers. Never guess: a wrong **It Was Not Taken** can make the driver pay twice. |
| A hold that is still open | The session is on an invoice, the provider refused, or the hold came after the session | **Capture Hold** or **Release Hold**, by the table of the page |
| **Refund Came Back**, **Refund Refused** | The driver does not have the money | Refund again, or pay it back another way |
| Many payments at once without an answer | The API key was changed or revoked, or the server cannot reach the provider | `docker compose logs --tail 200 api worker \| grep -i -E 'payment\|stripe\|adyen'`, then correct the key in Settings > Payment |

## Missing webhook events at Stripe

The **Webhooks** card in Settings > Payment > Stripe warns when an endpoint lacks events. Without `refund.updated` and `refund.failed`, EVtivity learns late or never that a refund failed.

- Endpoint created by EVtivity: **Create Webhook**, then **Replace** (ask first: Stripe issues new signing secrets, and EVtivity stores them).
- Endpoint made by hand in the Stripe Dashboard: the card does not check it. Add both events there to the endpoint of **Your account**.

Confirm: the warning is gone, and the payment has left the list. Full steps: evtivity-billing (`../evtivity-billing/references/workflow-payments-need-attention.md`, `../evtivity-billing/references/stripe-webhooks.md`).
