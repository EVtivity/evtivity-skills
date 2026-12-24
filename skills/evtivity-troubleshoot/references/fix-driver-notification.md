# A driver does not get a notification

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

From v0.1.51 three settings decide each channel, in this order:

1. Notifications > Driver Events: an event switched off is never sent, also when it is mandatory.
2. The Driver Choice card of the event: a Mandatory channel is sent to every driver, whatever they chose.
3. The driver's own choice in the portal or the app (Account > Notifications), else the driver's All switch of that channel.

Confirm: in Notifications > History, a row with `smtp_not_configured` or `twilio_not_configured` means the channel is not set up (Settings > Notifications); no row at all means a setting above stopped it. Account and security messages (password reset, sign-in codes) are always sent.

Detail: evtivity-csms (Driver Choice of Notifications, Sent Notifications), evtivity-portal (Notification Preferences).
