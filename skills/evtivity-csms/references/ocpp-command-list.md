Generated from https://www.evtivity.com/docs/csms/ocpp-command-list. Do not edit.

# OCPP Command List

The OCPP commands you can send to a station, and what each one does.

Commands vary by OCPP version. Common commands available for both 1.6 and 2.1:

[OCPP Commands](https://www.evtivity.com/docs/csms/ocpp-commands) explains how to send a command and read its result.

## Available Commands

| Command | Purpose |
|---|---|
| Reset | Restart the station (Immediate or OnIdle; Hard or Soft on OCPP 1.6) |
| UnlockConnector | Remotely unlock a connector |
| TriggerMessage | Request the station to send a specific message (StatusNotification, MeterValues, etc.) |
| GetConfiguration / GetVariables | Read the station's current configuration |
| ChangeConfiguration / SetVariables | Update a station configuration variable |
| RemoteStartTransaction / RequestStartTransaction | Start a charging session remotely (**Start Session**) |
| RemoteStopTransaction / RequestStopTransaction | Stop an active charging session (**Stop Session**) |
| GetDiagnostics / GetLog | Upload the log of the station to your own server (**Get Log**) |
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
