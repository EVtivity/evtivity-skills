Generated from https://www.evtivity.com/docs/csms/ocpp-commands. Do not edit.

# OCPP Commands

Send OCPP commands to a station by hand or through the API, and read the result.

## Available Commands

Commands vary by OCPP version. Common commands available for both 1.6 and 2.1:

| Command | Purpose |
|---|---|
| Reset | Restart the station (Immediate or OnIdle; Hard or Soft on OCPP 1.6) |
| UnlockConnector | Remotely unlock a connector |
| TriggerMessage | Request the station to send a specific message (StatusNotification, MeterValues, etc.) |
| GetConfiguration / GetVariables | Read the station's current configuration |
| ChangeConfiguration / SetVariables | Update a station configuration variable |
| RemoteStartTransaction / RequestStartTransaction | Start a charging session remotely |
| RemoteStopTransaction / RequestStopTransaction | Stop an active charging session |
| ClearCache | Clear the station's authorization cache |
| ChangeAvailability | Set a connector or station to available or unavailable |

## OCPP 2.0.1 and 2.1 Additional Commands

An OCPP 2.0.1 station gets these commands too. Its **OCPP Commands** tab hides the commands that exist only in OCPP 2.1, such as the tariff and DER commands.

| Command | Purpose |
|---|---|
| GetBaseReport | Request a full configuration report from the station |
| SetChargingProfile | Push a charging power limit profile |
| GetChargingProfiles | Query active charging profiles on the station |
| ClearChargingProfile | Remove charging profiles |
| GetCompositeSchedule | Get the merged charging schedule |
| SendLocalList | Push the local authorization list |
| InstallCertificate | Install a CA certificate |
| GetInstalledCertificateIds | Query installed certificates |
| SetDisplayMessage | Push a message to the station display |
| GetDisplayMessages | Query current display messages |
| UpdateFirmware | Initiate a firmware update |

## Sending a Command

1. Open a station detail page.
2. Go to the **OCPP Commands** tab.
3. Click the quick button of a command, or open **Advanced Command** and select the command under **Action**.
4. Fill in the required parameters (connector ID, transaction ID, etc.).
5. Click **Send**.

The send button stays enabled when the station is offline. The CSMS queues the command, shows it as queued, and delivers it when the station reconnects.

The command response appears in a dialog showing the station's response status and any returned data.

## Command Results

The same commands are available through the API at `/v1/ocpp/commands/v21/<Action>` and `/v1/ocpp/commands/v16/<Action>`. The HTTP status tells you whether the station answered:

| HTTP | Code | Meaning |
|------|------|---------|
| 200 | - | The station answered. Its reply is in `response`. A `Rejected` answer also returns 200, so read `response.status`. |
| 202 | `COMMAND_QUEUED` | The station is offline. The command is queued and delivered when the station reconnects. |
| 502 | `COMMAND_ERROR` | The station answered with an OCPP error (CALLERROR), did not answer within 30 seconds, or the command could not be delivered. `error` holds the reason. |
| 504 | `COMMAND_TIMEOUT` | No result reached the API within 35 seconds. |
