Generated from https://www.evtivity.com/docs/csms/display-messages. Do not edit.

# Display Messages

Push pricing info and custom text to station screens via OCPP 2.x.

## Overview

Display messages push pricing information and custom text to station screens using the OCPP 2.x `SetDisplayMessage` command. Manage messages per station from the Station Detail page.

![Display messages tab](https://www.evtivity.com/screenshots/csms/station-messages-tab.png)

> **Note:**
>
> Display messages require OCPP 2.x. Stations running OCPP 1.6 do not support this feature.

## Managing Messages

Open the station and select the **Messages** tab. Operators can perform three actions:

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

The CSMS can push pricing and status messages to all connected OCPP 2.x stations automatically (OCPP 2.0.1 stations show the Suspended and Discharging screens in the Charging state, and OCPP 1.6 stations get the Idle screen as a vendor `DataTransfer`). Turn on **Enable Station Messages** (`stationMessage.enabled`) under Settings > Integrations & Features > Messages. Prices follow the company price display and the display language. See [Station display messages](https://www.evtivity.com/docs/basics/station-display-messages).

When enabled, stations display current pricing information without manual operator intervention.
