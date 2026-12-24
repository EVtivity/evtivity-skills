Generated from https://www.evtivity.com/docs/csms/notifications-driver-choice. Do not edit.

# Driver Choice of Notifications

Set per channel whether drivers choose a notification or always get it, and see how the CSMS decides.

This page shows you how to let drivers choose a notification, or send it to every driver.

## Before You Start

- You need `notifications:write` and access to every site.
- The channel has its provider: SMTP for email, Twilio for SMS.

## Driver Choice

The **Driver Choice** card shows below the settings of an event that is on, next to its template. It has one row per channel: **Email**, **SMS** and **Push**.

1. Open the **Driver Events** tab and select an event that is on.
2. In the **Driver Choice** card, set each channel to **Optional** or **Mandatory**.

The two values mean:

- **Optional**: each driver decides in the portal and the mobile app.
- **Mandatory**: every driver gets the event on that channel, whatever they chose. Drivers see it checked and locked, marked as required by you.

No event is mandatory until you set it. A channel without its provider shows **Not configured: nothing is sent on this channel.** Email needs SMTP and SMS needs Twilio. Push needs no setup.

Account and security notices, such as password resets, sign-in codes, email verification, the portal invitation, security notices and the welcome email, have no choice. Their card says **Drivers always get this notification.** An event that is off shows that drivers get it on no channel, mandatory or not.

Each change applies at once and shows in the **History** tab.

![The Driver Choice card with one row per channel.](https://www.evtivity.com/screenshots/csms/notifications-driver-choice.png)

## Driver Notification Preferences

Drivers choose their notifications per event and channel: in the portal under **Account > Notifications** (email and SMS), and in the mobile app (email, SMS and push). See [Notification Preferences](https://www.evtivity.com/docs/portal/notification-preferences#notification-preferences) and [Notifications in the mobile app](https://www.evtivity.com/docs/mobile-app/guide/account-and-settings#notifications). Drivers see only the events that are on and the channels you configured. The always-on event types listed under Driver Events are sent anyway.

## How It Decides

For each driver event and channel, the CSMS decides in this order:

1. **Active switch.** An event that is off is never sent, even when a channel is mandatory. Off wins.
2. **Driver Choice.** A mandatory channel sends the event to every driver, whatever they chose, as long as the channel is configured. Account and security notices are always sent.
3. **The driver's choice.** Otherwise the driver's choice for the event and channel applies. An event without its own choice follows the driver's switch for the whole channel.

When a driver tries to turn off a mandatory channel, the API refuses with `400 NOTIFICATION_EVENT_MANDATORY`.

## Next Steps

- [Driver Events](https://www.evtivity.com/docs/csms/notifications-driver-events)
- [Edit a Notification Template](https://www.evtivity.com/docs/csms/notifications-edit-template)
- [Sent Notifications](https://www.evtivity.com/docs/csms/notifications-sent)
