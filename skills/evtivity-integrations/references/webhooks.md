Generated from https://www.evtivity.com/docs/integrations/webhooks. Do not edit.

# Webhooks and Events

Outgoing webhooks, incoming Stripe and Adyen payment webhooks, SSE real-time streams, and internal pub/sub channels.

EVtivity supports outgoing webhooks for OCPP event notifications, incoming webhooks from Stripe and Adyen, Server-Sent Events for real-time updates, and Redis pub/sub for internal event routing.

## Outgoing Webhooks

OCPP event notifications can be sent to external URLs via the webhook channel. Configure this in the Notifications page under the OCPP Events tab.

For each event type, enable the webhook channel and set a recipient URL. When the event fires, EVtivity sends a JSON POST request to the configured URL.

### Payload Format

```json
{
  "eventType": "ocpp.StatusNotification",
  "occurredAt": "2026-04-05T14:30:00Z",
  "stationId": "STATION-001",
  "connectorId": 1,
  "connectorStatus": "Available"
}
```

The payload includes `subject`, `body`, `eventType`, `occurredAt`, `stationId`, the company fields, and event-specific fields that vary by event type. The example shows a part of them.

> **Warning:**
>
> The event-specific fields, such as `idToken`, hold the full number of an RFID card. The number alone can start charging, so send webhooks only to a system you trust. The texts `subject` and `body` show only its last four characters.

When a signing secret is set, each request has the header `X-EVtivity-Signature: t=<unix seconds>,v1=<signature>`. The signature is the hex HMAC-SHA256 of `<t>.<raw body>` with your secret. Private addresses are blocked unless you allow them, and a delivery times out after 10 seconds. See [Notification Settings](https://www.evtivity.com/docs/csms/settings-notifications).

## Incoming Webhooks

Payment providers send events to one endpoint per provider. Both answer 200 only after the request is verified, and each event ID is processed once.

| Provider | Endpoint | Verification | Answer |
|---|---|---|---|
| Stripe | `POST /v1/webhooks/payments/stripe` | `Stripe-Signature` header against the platform secret (`stripe.webhookSecretEnc`) and the Connect secret (`stripe.connectWebhookSecretEnc`) | `{"received":true}` |
| Adyen | `POST /v1/webhooks/payments/adyen` | Basic auth (`adyen.webhookUsername`, `adyen.webhookPasswordEnc`) and the HMAC signature of every event (`adyen.hmacKeyEnc`, or `adyen.hmacKeyPreviousEnc` during a rotation) | `[accepted]` |

| Status | Code | Meaning |
|---|---|---|
| 400 | `WEBHOOK_SIGNATURE_MISSING` | No signature (Stripe, or an Adyen event without an HMAC signature) |
| 400 | `WEBHOOK_SIGNATURE_INVALID` | Wrong signature, or an Adyen event for another merchant account or environment |
| 401 | `WEBHOOK_SIGNATURE_MISSING`, `WEBHOOK_AUTH_INVALID` | Adyen Basic auth credentials missing or wrong |
| 500 | `WEBHOOK_NOT_CONFIGURED` | The secrets are not stored yet. The provider retries later. |

Settings > Payment can create both webhooks in the provider for you. The URL must be public HTTPS. See [Stripe](https://www.evtivity.com/docs/integrations/stripe-webhooks) and [Adyen](https://www.evtivity.com/docs/integrations/adyen-webhooks) for the setup, the events, and local testing.

The [test payment provider](https://www.evtivity.com/docs/integrations/test-payment-provider#events) has no HTTP endpoint. The worker delivers its events into the same pipeline.

## Server-Sent Events (SSE)

EVtivity provides real-time event streams over SSE for both operators and drivers.

### Operator Stream

```bash
GET /v1/events/stream
```

Event types:

| Event | Description |
|---|---|
| `station.status` | Station or connector status update |
| `session.started` | New charging session began |
| `session.updated` | Session metrics updated (energy, power, SoC) |
| `session.ended` | Charging session completed |
| `supportCase.created` | New support case opened |
| `supportCase.updated` | Support case status changed |
| `supportCase.newMessage` | New message on a support case |
| `certificate.*` | Certificate events (`certificate.signed`, `certificate.expiring`) |
| `octt.progress` | OCPP conformance test progress updates |

### Driver Portal Stream

```bash
GET /v1/portal/events
```

| Event | Description |
|---|---|
| `notification.created` | New notification for the driver (triggers bell icon update) |
| `supportCase.*` | Events of the driver's own support cases |

## Redis Pub/Sub Channels

Internal event routing uses Redis pub/sub. These channels are not exposed externally.

| Channel | Purpose |
|---|---|
| `csms_events` | Feeds the operator SSE stream |
| `portal_events` | Feeds the driver portal SSE stream |
| `ocpp_commands` | Routes OCPP commands from API to the OCPP server |
| `ocpp_command_results` | Returns OCPP command responses from the OCPP server to API |
| `ocpi_push` | Triggers OCPI data push to roaming partners |
| `ocpi_register` | Handles OCPI registration handshakes |
| `ocpi_sync` | Triggers bulk OCPI data synchronization |

Requests to the background worker, such as signed test payment provider events, go to its BullMQ job queues instead of pub/sub. They wait in the queue while the worker is down.

## OCPI Push Notifications

When EVtivity is connected to roaming partners via OCPI, it pushes real-time updates automatically. A partner gets only what its [approved roles](https://www.evtivity.com/docs/csms/roaming-partners#approve-the-partners-roles) allow:

- **Station status changes**: connector availability updates sent to the partners that see the site
- **Session updates**: active session data pushed during charging
- **CDR generation**: Charge Detail Records sent to the eMSP after a roaming session ends and its final cost is known
