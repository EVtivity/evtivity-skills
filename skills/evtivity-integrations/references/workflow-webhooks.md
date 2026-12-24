# Webhooks and event streams

Part of the evtivity-integrations skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/webhooks.md`.

- Incoming payment webhooks: `POST /v1/webhooks/payments/stripe` and `POST /v1/webhooks/payments/adyen`. Both answer 200 only after verification and process each event ID once.
- Outgoing webhooks for OCPP events: Notifications page, OCPP Events tab. Enable the webhook channel per event type and set a recipient URL.
- Real-time streams over SSE: `GET /v1/events/stream` (operators) and `GET /v1/portal/events` (drivers).
