Generated from https://www.evtivity.com/docs/csms/support-case-refund. Do not edit.

# Refund a Session from a Support Case

Refund all or part of a charging session that is linked to a support case.

Issue a refund for any session linked to the case.

## Before You Start

- You have the `support:write` and `payments:write` permissions. The **Refund** button needs both. It names the amount that can still be refunded.
- The session is linked to the case.
- The payment of the session is `captured` or `partially_refunded`.

## Refund the Session

1. Click **Refund** next to a linked session in the case detail.
2. Check the **Refund amount**. Everything that is not refunded yet is filled in. Enter less for a partial refund.
3. Click **Issue Refund**.

![Support case detail with the linked sessions](https://www.evtivity.com/screenshots/csms/support-case-detail.png)

The case gets a message with the amount and the session. It says that the refund was issued, or that the payment provider still has to confirm it.

When the provider refuses the refund, the page shows its reason, and nothing was refunded. For every message, see [If the Refund Does Not Go Through](https://www.evtivity.com/docs/csms/session-refund#if-the-refund-does-not-go-through).

Example: a session was captured with 24.00 EUR, and 4.00 EUR were refunded before. The button reads **Refund 20.00 EUR**.

## Next Steps

- [Support Case Page and Statuses](https://www.evtivity.com/docs/csms/support-case-page)
- [Refund a Session Payment](https://www.evtivity.com/docs/csms/session-refund)
