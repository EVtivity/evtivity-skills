Generated from https://www.evtivity.com/docs/csms/notifications-ocpp-events. Do not edit.

# OCPP Events

Get an email or a webhook call when a station sends a certain OCPP message.

OCPP events are station-level notifications triggered by OCPP protocol messages. Each event type can be independently toggled on or off per channel. When an event type has no row in the settings table, it is inactive.

## Before You Start

- You need `notifications:write` and access to every site.
- For email, SMTP is set up.

## Turn On an Event

1. Select an event type from the list.
2. Toggle the channel (email or webhook) to active.
3. Enter the recipient email address or webhook URL.
4. Optionally customize the HTML template.
5. Click **Save**.

The API checks the format when you save, so a wrong recipient fails then and not silently at dispatch time. It returns a `400 VALIDATION_ERROR` if the email channel has no real email address, or the webhook channel no real `http(s)://` URL.

To disable, toggle the channel to inactive. This removes the settings row and stops notifications for that event type and channel.

## The Events

OCPP events cover station connectivity, status changes, transaction events, meter values, firmware updates, certificate events, and more. The list groups them as **Common (1.6, 2.0.1 and 2.1)**, **OCPP 1.6 Only**, **OCPP 2.x (2.0.1 and 2.1)** and **OCPP 2.1 Only**. Each entry has a plain name in the list, for example **RFID Card Checked** for `ocpp.Authorize` and **Connector Status Changed** for `ocpp.StatusNotification`.

- **Common (1.6, 2.0.1 and 2.1)**: `station.Connected`, `station.Disconnected`, `ocpp.Authorize`, `ocpp.BootNotification`, `ocpp.DataTransfer`, `ocpp.FirmwareStatusNotification`, `ocpp.Get15118EVCertificate`, `ocpp.GetCertificateStatus`, `ocpp.Heartbeat`, `ocpp.LogStatusNotification`, `ocpp.MessageLog`, `ocpp.MeterValues`, `ocpp.SecurityEventNotification`, `ocpp.SignCertificate`, `ocpp.StatusNotification`, `ocpp.TransactionEvent`
- **OCPP 1.6 Only**: `ocpp.DiagnosticsStatus`
- **OCPP 2.x (2.0.1 and 2.1)**: `ocpp.ClearedChargingLimit`, `ocpp.NotifyChargingLimit`, `ocpp.NotifyCustomerInformation`, `ocpp.NotifyDisplayMessages`, `ocpp.NotifyEVChargingNeeds`, `ocpp.NotifyEVChargingSchedule`, `ocpp.NotifyEvent`, `ocpp.NotifyMonitoringReport`, `ocpp.NotifyReport`, `ocpp.PublishFirmwareStatusNotification`, `ocpp.ReportChargingProfiles`, `ocpp.ReservationStatusUpdate`
- **OCPP 2.1 Only**: `ocpp.BatterySwap`, `ocpp.GetCertificateChainStatus`, `ocpp.NotifyAllowedEnergyTransfer`, `ocpp.NotifyDERAlarm`, `ocpp.NotifyDERStartStop`, `ocpp.NotifyPeriodicEventStream`, `ocpp.NotifyPriorityCharging`, `ocpp.NotifySettlement`, `ocpp.PullDynamicScheduleUpdate`, `ocpp.ReportDERControl`, `ocpp.VatNumberValidation`

Every OCPP event is off until you enable it. `ocpp.MessageLog` fires for every OCPP message the CSMS logs, in both directions, so enable it only for a short investigation.

Channels: email and webhook. An email shows only the last four characters of an RFID card number. The data of a webhook keeps the full number, see [Payload Format](https://www.evtivity.com/docs/integrations/webhooks#payload-format).

![The OCPP Events tab with the list of events by OCPP version.](https://www.evtivity.com/screenshots/csms/notifications-ocpp-events-tab.png)

## Next Steps

- [Sent Notifications](https://www.evtivity.com/docs/csms/notifications-sent)
- [Edit a Notification Template](https://www.evtivity.com/docs/csms/notifications-edit-template)
- [System Events](https://www.evtivity.com/docs/csms/notifications-system-events)
