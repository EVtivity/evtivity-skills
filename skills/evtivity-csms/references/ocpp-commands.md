Generated from https://www.evtivity.com/docs/csms/ocpp-commands. Do not edit.

# OCPP Commands

Send OCPP commands to a station by hand or through the API, and read the result.

The **OCPP Commands** tab of a station sends OCPP commands and shows the real-time OCPP message log. Available commands include Reset, UnlockConnector, ChangeAvailability, TriggerMessage, GetBaseReport (2.0.1 and 2.1), GetConfiguration (1.6), and more.

The tab offers only the commands the station's OCPP version defines. For an OCPP 2.0.1 station it hides the commands that exist only in OCPP 2.1, and the command forms follow the OCPP 2.0.1 schema. Some values exist only in OCPP 2.1, such as some charging profile purposes and display message formats. A command that carries one to an OCPP 2.0.1 station is refused with `400 OCPP_VERSION_MISMATCH`, and nothing is sent to the station.

For what each command does, see the [OCPP Command List](https://www.evtivity.com/docs/csms/ocpp-command-list).

## Before You Start

- You have the `stations:write` permission.
- Some commands also need the permission of their feature, for example `settings.firmware:write` for UpdateFirmware.
- To get an answer at once, the station is online. For an offline station the CSMS queues the command.

## Sending a Command

1. Open a station detail page.
2. Go to the **OCPP Commands** tab.
3. Click the quick button of a command, or open **Advanced Command** and select the command under **Action**.
4. Fill in the required parameters (connector ID, transaction ID, etc.).
5. Click **Send**.

![OCPP Commands tab with the quick buttons and the message log](https://www.evtivity.com/screenshots/csms/station-commands.png)

The send button stays enabled when the station is offline. The CSMS queues the command, shows it as queued, and delivers it when the station reconnects.

The command response appears in a dialog showing the station's response status and any returned data.

## Confirmation, Queue and Audit

**Destructive commands require confirmation.** The quick buttons for Reset, ChangeAvailability, and ClearCache each open a confirmation dialog before dispatching. A misclick can wipe runtime state, disable a revenue-generating EVSE, or force every cached idToken to re-authorize. **Advanced Command** sends without a confirmation.

**Offline stations queue the command.** When the target station is not connected to any OCPP pod, the API returns `202 Accepted` with code `COMMAND_QUEUED` and the UI shows a yellow **Queued** badge on the response card. The command is held in the offline queue and dispatched on the next reconnect. The command dialog then shows no **Send** button, so the same command cannot be queued twice from it.

![A command queued for an offline station](https://www.evtivity.com/screenshots/csms/station-command-queued.png)

**Every dispatch is audited.** Each command dispatched through the OCPP Commands tab writes a row to the per-station audit log. The row holds `action: 'command_dispatched'`, the actor, the OCPP action name, the outcome (`accepted`, `queued (station offline)`, `timeout`, or `error: <msg>`), and a payload snapshot. Payloads are capped at 16 KB to keep audit rows lean. Oversized payloads are replaced with a `_truncated` marker referencing the original size. View the audit trail under the **History** tab on the station detail page or globally at `/audit`.

## Read the Message Log

The **OCPP Message Log** shows all OCPP messages exchanged between the station and the CSMS, and the commands queued for it while it is offline. The **Type** column shows CALL, RESULT, or ERROR. The **Status** column shows **Processed** for a message exchanged with the station and **Queued** for a command that waits in the offline queue. Hover **Queued** to read "Sent when the station reconnects".

RFID card values in the messages show as `[redacted]` without `tokens:read`, and costs, prices, and display message text without `sessions:read`. Station configuration values that can hold an RFID card value or price text are hidden the same way.

![OCPP message log with a queued command](https://www.evtivity.com/screenshots/csms/station-ocpp-log-queued.png)

## Send Commands Through the API

The same commands are available through the API at `/v1/ocpp/commands/v21/<Action>` and `/v1/ocpp/commands/v16/<Action>`. The HTTP status tells you whether the station answered:

| HTTP | Code | Meaning |
|------|------|---------|
| 200 | - | The station answered. Its reply is in `response`. A `Rejected` answer also returns 200, so read `response.status`. |
| 202 | `COMMAND_QUEUED` | The station is offline. The command is queued and delivered when the station reconnects. |
| 502 | `COMMAND_ERROR` | The station answered with an OCPP error (CALLERROR), did not answer within 30 seconds, or the command could not be delivered. `error` holds the reason. |
| 504 | `COMMAND_TIMEOUT` | No result reached the API within 35 seconds. |

## Next Steps

- [OCPP Command List](https://www.evtivity.com/docs/csms/ocpp-command-list) for every command and its purpose
- [Configuration Templates](https://www.evtivity.com/docs/csms/station-configuration-templates) to change settings on many stations at once
