Generated from https://www.evtivity.com/docs/csms/notifications. Do not edit.

# Notifications

Configure notification templates, channels, and delivery settings for OCPP, driver, and system events.

## Overview

The notification system dispatches messages to operators and drivers via email, SMS, and webhooks. You configure which events trigger notifications, customize message templates with a WYSIWYG editor, and review sent notifications. The notification page has five tabs: Driver Events, System Events, OCPP Events, Sent Notifications, and History. The History tab lists notification template changes and **Driver Choice** changes.

![The Notifications page with the list of driver events by group.](https://www.evtivity.com/screenshots/csms/notifications.png)

## In This Section

- [Driver Choice of Notifications](https://www.evtivity.com/docs/csms/notifications-driver-choice): Set per channel whether drivers choose a notification or always get it, and see how the CSMS decides.
- [Edit a Notification Template](https://www.evtivity.com/docs/csms/notifications-edit-template): Change the text of a notification and the layout around every email, and see which template the CSMS uses.
- [Driver Events](https://www.evtivity.com/docs/csms/notifications-driver-events): Every notification the CSMS sends to drivers, by group, and which ones are always on.
- [System Events](https://www.evtivity.com/docs/csms/notifications-system-events): Every notification the CSMS sends to operators, billing contacts and site hosts, and who gets it.
- [OCPP Events](https://www.evtivity.com/docs/csms/notifications-ocpp-events): Get an email or a webhook call when a station sends a certain OCPP message.
- [Sent Notifications](https://www.evtivity.com/docs/csms/notifications-sent): The log of every notification the CSMS sent or could not send, with the reason of each failure.

## Operator Notification Preferences

Operators can opt out of SMS notifications from their Profile page. The `smsEnabled` preference defaults to true (opt-out model). Operators must set their phone number in Profile to receive SMS notifications. Two-factor codes always go out by SMS, whatever this preference says.

## Next Steps

- [Driver Events](https://www.evtivity.com/docs/csms/notifications-driver-events)
- [Driver Choice of Notifications](https://www.evtivity.com/docs/csms/notifications-driver-choice)
- [Edit a Notification Template](https://www.evtivity.com/docs/csms/notifications-edit-template)
