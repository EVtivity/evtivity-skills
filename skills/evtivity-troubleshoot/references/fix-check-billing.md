# A session is marked Check Billing, or its amount looks wrong

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/session-check-billing.md`. How energy and time are billed: `../evtivity-billing/references/session-energy-and-time.md`.

The station sent a reading or a time that does not fit the session. EVtivity left that value out and billed the session with the values that fit. Nothing is blocked and the driver sees an ordinary receipt.

Find them: Sessions > Status filter **Check Billing**, or `GET /v1/sessions?status=check_billing`.

1. Read the **Check Billing** card at the top of the **Details** tab: what the station reported and what was billed.
2. Compare with the **Meter Values** tab. The billed energy is the sum of the steps between the readings that fit.
3. Correct the cause:
   - The clock of the station is wrong: check its time and time server.
   - "delivered more than its maximum power", or the plug type is not known: correct the connector on **EVSE & Connectors**.
   - One wrong reading: nothing. A station that does it often: report it to its manufacturer.
4. The driver paid too much: refund the difference (ask first, `../evtivity-billing/references/session-refund.md`).
5. **Mark as Checked** (`sessions:write`). It changes neither the cost nor the payment.

Confirm: the badge is gone from the list. If it comes back on a running session, the station sent another wrong value.
