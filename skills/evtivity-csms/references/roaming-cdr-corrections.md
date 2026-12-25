Generated from https://www.evtivity.com/docs/csms/roaming-cdr-corrections. Do not edit.

# Correct a CDR

Credit a CDR, issue it again, send it again, or close a credit you settled with the partner another way.

At the end the partner has the right charge for a roaming session, or a credit for it.

## Before You Start

- You have the `roaming:write` permission.
- The CDR is one of your own. You cannot credit a CDR that a partner sent to you.

## Refund a Roaming Session

1. Navigate to **Roaming > CDRs**.
2. Find the CDR and click **Credit CDR**.
3. Enter a reason and confirm.

The partner receives a credit CDR with the negative total cost at once. The original CDR does not change. The API offers the same with `POST /v1/ocpi/cdrs/credit` (`originalCdrId` and a `reason`).

## Bill a Session Again

1. Correct the session first.
2. Credit the CDR, as above.
3. Click **Reissue CDR** in the row of the credited CDR. Enter a reason and confirm.

A new CDR is issued from the session as it is now. The credited CDR stays as it was and shows **Superseded**.

The partner never holds two charges for one session. The new CDR waits until the partner accepted the credit of the charge before it, or until you mark that credit as settled outside.

Example: you credit a CDR of 12.40 and reissue it with 9.80. The partner receives the credit of -12.40 first, then the new charge of 9.80. It pays 9.80.

## When a Push Fails

A failed push is repeated by itself. The row shows the reason. These actions help when it keeps failing:

- **Retry Push** sends the same CDR to the partner again.
- **Settled Outside** closes a credit that is **Pending** or **Failed**. The credit is not sent any more, and a new charge that waits for it is sent. Use it when you and the partner settled the amount another way. Enter a reason.

When the partner has another CDR with the same ID, the row says "The partner has another CDR with this ID." Compare both with the partner.

![CDRs tab with a failed credit and the buttons Retry Push and Settled Outside](https://www.evtivity.com/screenshots/csms/roaming-cdr-credit.png)

## Held Credits

The CDRs page can show a line for a partner with the number of credits that were never sent. These credits are not sent by themselves, because you may have settled them already.

- **Send All** sends every held credit of the partner. Use it when you did not settle them another way.
- **All Settled Outside** closes them without sending. Enter a reason.
- **Send Credit** and **Settled Outside** in the row of a credit do the same for that credit only.

## What a Credit CDR Contains

As OCPI requires, only the `total_cost` of a credit CDR is negative: both its amount excluding tax and its amount including tax (2.2.1) or its amount before taxes and its taxes (2.3.0). Every other field keeps the original values. A credit CDR cannot be credited again, and crediting a CDR twice returns the existing credit.

## Next Steps

- [Roaming Sessions and CDRs](https://www.evtivity.com/docs/csms/roaming-cdrs)
- [Connect a Roaming Partner](https://www.evtivity.com/docs/csms/roaming-partners)
