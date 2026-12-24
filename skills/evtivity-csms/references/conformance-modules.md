Generated from https://www.evtivity.com/docs/csms/conformance-modules. Do not edit.

# Conformance Test Modules

The OCPP functional modules of the conformance tests and the messages each one covers.

OCPP 2.0.1 and 2.1 tests are organized by OCPP functional module:

| Module | Coverage |
|---|---|
| A - Security | SecurityEventNotification, SignCertificate, CertificateSigned |
| B - Provisioning | BootNotification, GetVariables, SetVariables, GetBaseReport, Reset |
| C - Authorization | Authorize, ClearCache |
| D - Local Authorization List | SendLocalList, GetLocalListVersion |
| E - Transactions | TransactionEvent, GetTransactionStatus |
| F - Remote Control | RequestStartTransaction, RequestStopTransaction, UnlockConnector, TriggerMessage |
| G - Availability | ChangeAvailability, StatusNotification, Heartbeat |
| H - Reservation | ReserveNow, CancelReservation |
| I - Tariff and Cost | CostUpdated, SetDefaultTariff |
| J - Meter Values | MeterValues |
| K - Smart Charging | SetChargingProfile, GetCompositeSchedule, ClearChargingProfile |
| L - Firmware Management | UpdateFirmware, FirmwareStatusNotification |
| M - Certificate Management | InstallCertificate, GetInstalledCertificateIds, DeleteCertificate |
| N - Diagnostics | GetLog, LogStatusNotification, SetVariableMonitoring |
| O - Display Message | SetDisplayMessage, GetDisplayMessages |
| P - Data Transfer | DataTransfer |
| Q - Bidirectional Power Transfer | NotifyAllowedEnergyTransfer |
| R - DER Control | SetDERControl, GetDERControl |
| S - Battery Swapping | BatterySwap |

OCPP 1.6 tests have their own modules, such as cold boot, core, firmware, reservation and security.
