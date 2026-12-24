Generated from https://www.evtivity.com/docs/csms/display-messages. Do not edit.

# Display Messages

Push pricing info and custom text to station screens via OCPP 2.x.

Display messages push pricing information and custom text to station screens using the OCPP 2.x `SetDisplayMessage` command. Manage messages per station from the Station Detail page.

> **Note:**
>
> You can send your own messages to OCPP 2.x stations only. The **Messages** tab does not show for OCPP 1.6 stations, and the API answers `400 NOT_SUPPORTED`. An OCPP 1.6 station can still show some automatic messages. See [Automated Pricing Messages](#automated-pricing-messages).

## Before You Start

- You have the `stations:write` permission.
- The station runs OCPP 2.x and has a display.
- The station is online.

## Send a Message

1. Open the station and select the **Messages** tab.
2. Click **Send Message**.
3. Enter the content, and pick the priority, the format and the display state. The other fields are optional.
4. Send the message. Its status changes from pending to accepted when the station confirms it.

![Messages tab of a station with the message list and its actions](https://www.evtivity.com/screenshots/csms/station-messages-tab.png)

## Managing Messages

The **Messages** tab has these actions:

| Action | Description |
|--------|-------------|
| Create and send | Compose a message with its content, priority and display state, and send it to the station. A transaction or an EVSE is optional |
| Clear | Remove an accepted message from the station |
| Refresh | Query the station via `GetDisplayMessages` to update the message list |

### Offline Stations

**Send Message** and **Refresh from Station** need a connected station. **Clear Message** (the trash icon of an accepted message) also works while the station is offline: the CSMS queues the clear and shows "Station offline. The command is queued and sent when the station reconnects." The message keeps its status until the station reconnects and answers. An accepted clear then marks it cleared. The same happens when a station disconnects while a message is being sent or refreshed.

![Clear queued for an offline station](https://www.evtivity.com/screenshots/csms/station-messages-queued.png)

## Message Fields

| Field | Description |
|-------|-------------|
| Priority | Priority of the message |
| Format | ASCII, HTML, URI, UTF8 or QRCODE |
| Content | The message shown on the station screen |
| Language | Optional. Language of the message |
| Display State | Optional. The station state in which the message shows: charging, faulted, idle, unavailable, suspended or discharging |
| Start Time | Optional. When the message starts to show |
| End Time | Optional. When the message stops showing |
| Transaction ID | Optional. Show the message for one transaction |
| EVSE ID | Optional. Show the message on one EVSE |

## Status Lifecycle

Each display message has a status that tracks its lifecycle:

| Status | Description |
|--------|-------------|
| pending | Sent to the station but not yet confirmed |
| accepted | Station confirmed receipt and will display the message |
| rejected | Station refused the message |
| cleared | The station removed the message |
| expired | The message is past its end time |

## Automated Pricing Messages

The CSMS can push pricing and status messages to all connected stations automatically. Turn on **Enable Station Messages** (`stationMessage.enabled`) under Settings > Integrations & Features > Messages. Prices follow the company price display and the display language. See [Station Message Templates](https://www.evtivity.com/docs/csms/station-message-templates).

What a station gets depends on its OCPP version:

| OCPP version | Automatic messages |
|---|---|
| 2.1 | Every screen, with `SetDisplayMessage` |
| 2.0.1 | Every screen, with `SetDisplayMessage`. The Suspended and Discharging screens show in the Charging state |
| 1.6 | The Idle screen, and the short texts for a payment terminal and a refused start. They go out as a vendor `DataTransfer` with the vendor ID `com.evtivity`, so the station firmware must support it |

## Next Steps

- [Station Message Templates](https://www.evtivity.com/docs/csms/station-message-templates) to change the automatic texts
- [Maintenance Mode](https://www.evtivity.com/docs/csms/maintenance) to show a message during a maintenance window
