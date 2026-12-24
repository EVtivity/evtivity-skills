# Notifications

Part of the evtivity-guides skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/notifications.md`.

1. Channels first: SMTP and Twilio (Settings > Notification). The mail server saves only through `PUT /v1/settings/smtp`; a new host or port needs a signed-in user who confirms the sign-in and enters the password again (an API key gets 403 `SESSION_REQUIRED`). Test with `POST /v1/notifications/test` (`channel` `email` or `sms`, `recipient`); a failed email test answers 500 `EMAIL_SEND_FAILED`, and the API log holds the mail server's error.
2. OCPP events (email or webhook, every event off until configured, `ocpp.MessageLog` only for short investigations): `PUT /v1/ocpp-event-settings` with `eventType`, `channel`, `recipient`. Private-network webhook hosts must be allowed in Settings. Page: `references/notifications-ocpp-events.md`.
3. Driver events: turn a type on or off with `PUT /v1/driver-event-settings` (`eventType`, `isEnabled`). The four access-critical types refuse `false` with 400 `NOTIFICATION_EVENT_REQUIRED`. System events are always on and have no setting.
4. Templates for driver and system events (email and SMS): `PUT /v1/notification-templates` (`eventType`, `channel`, `language`, `subject`, `bodyHtml`). Languages: `en`, `de`, `es`, `zh`, `zh-TW`, with English fallback.
5. Confirm: `GET /v1/notifications` (history) shows each attempt with its status and failure reason.
