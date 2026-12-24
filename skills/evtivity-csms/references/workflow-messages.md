# Notifications and display messages

Part of the evtivity-csms skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/notifications.md`, `references/settings-notifications.md`, `references/display-messages.md`.

- Set up SMTP and Twilio first (Settings > Notification) and use **Send Test**.
- Notifications page: edit Driver and System event templates (Handlebars). Driver events have an **Active** switch per type; four access types are locked on (400 `NOTIFICATION_EVENT_REQUIRED`, `references/notifications-driver-events.md`). System events are always on. OCPP events are off until you set a channel (email or webhook) and recipient (`references/notifications-ocpp-events.md`). Webhooks to private addresses are blocked unless listed in **Allowed private webhook hosts**.
- History tab: a `failed` row shows the reason (`references/notifications-sent.md`).
- Display messages (OCPP 2.0.1 and 2.1): Station > Display Messages. Per-state screens: **Enable Station Messages** (Settings > Integrations & Features > Messages; `references/station-message-templates.md`, `references/settings-station-messages.md`).
