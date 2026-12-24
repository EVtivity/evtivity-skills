# Notifications and station display messages

Part of the evtivity-csms skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/notifications.md`, `references/settings-notifications.md`, `references/display-messages.md`, `references/station-message-templates.md`, `references/evtivity-station-screens.md`.

## Dashboard

- Set up SMTP and Twilio first (Settings > Notification) and use **Send Test**.
- Notifications page: edit Driver and System event templates (Handlebars). Driver events have an **Active** switch per type; four access types are locked on (400 `NOTIFICATION_EVENT_REQUIRED`, `references/notifications-driver-events.md`). System events are always on. OCPP events are off until you set a channel (email or webhook) and recipient (`references/notifications-ocpp-events.md`). Webhooks to private addresses are blocked unless listed in **Allowed private webhook hosts**.
- History tab: a `failed` row shows the reason (`references/notifications-sent.md`).
- Display messages (OCPP 2.0.1 and 2.1): Station > Display Messages. Per-state screens: **Enable Station Messages** (Settings > Integrations & Features > Messages; `references/station-message-templates.md`, `references/settings-station-messages.md`).

## Notifications by API

1. Channels first: SMTP and Twilio (Settings > Notification). The mail server saves only through `PUT /v1/settings/smtp`; a new host or port needs a signed-in user who confirms the sign-in and enters the password again (an API key gets 403 `SESSION_REQUIRED`). Test with `POST /v1/notifications/test` (`channel` `email` or `sms`, `recipient`); a failed email test answers 500 `EMAIL_SEND_FAILED`, and the API log holds the mail server's error.
2. OCPP events (email or webhook, every event off until configured, `ocpp.MessageLog` only for short investigations): `PUT /v1/ocpp-event-settings` with `eventType`, `channel`, `recipient`. Private-network webhook hosts must be allowed in Settings. Page: `references/notifications-ocpp-events.md`.
3. Driver events: turn a type on or off with `PUT /v1/driver-event-settings` (`eventType`, `isEnabled`). The four access-critical types refuse `false` with 400 `NOTIFICATION_EVENT_REQUIRED`. System events are always on and have no setting.
4. Templates for driver and system events (email and SMS): `PUT /v1/notification-templates` (`eventType`, `channel`, `language`, `subject`, `bodyHtml`). Languages: `en`, `de`, `es`, `zh`, `zh-TW`, with English fallback.
5. Confirm: `GET /v1/notifications` (history) shows each attempt with its status and failure reason.

## Station screens by API

1. Turn on `stationMessage.enabled` (Settings > Integrations & Features > Messages). Set language, brand line, pricing format and refresh interval. A site can override the language.
2. Edit the eight state templates per language (`available`, `occupied`, `reserved`, `charging`, `suspended`, `discharging`, `faulted`, `unavailable`): `GET /v1/station-message-templates`, `PUT /v1/station-message-templates/{state}?language=en` with `{"body":"..."}`, preview with `POST /v1/station-message-templates/preview`, reset with `DELETE`.
3. Confirm: saving re-renders online stations within seconds. On a 2.1 station: `POST /v1/stations/{stationId}/display-messages/refresh`, then `GET /v1/stations/{stationId}/display-messages`. A slot counts as pushed only when the station answers `Accepted`, and every boot sends all slots again, so a station reboot fixes a stale screen.

2.1 uses slots 9000 to 9005. 1.6 gets only the Idle text as `DataTransfer` (`vendorId com.evtivity`, `messageId PricingDisplay`). A 1.6 station without that extension answers `UnknownVendorId`.
