# OCPP 1.6 vs 2.1

Part of the evtivity-conformance skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

| Topic | OCPP 1.6 | OCPP 2.1 |
|---|---|---|
| Remote start | `RemoteStartTransaction` with `idTag`, optional `connectorId` | `RequestStartTransaction` with `idToken` object and `remoteStartId`, optional `evseId` |
| Remote stop | `RemoteStopTransaction`, integer `transactionId` | `RequestStopTransaction`, string `transactionId` |
| Transaction id | The CSMS assigns an integer in the StartTransaction response | The station creates it in `TransactionEvent` `Started` |
| Transaction messages | `StartTransaction`, `MeterValues`, `StopTransaction` | `TransactionEvent` `Started`, `Updated`, `Ended` |
| Connector status | `StatusNotification` with 9 values (`Available`, `Preparing`, `Charging`, `SuspendedEV`, `SuspendedEVSE`, `Finishing`, `Reserved`, `Unavailable`, `Faulted`) | 5 values (`Available`, `Occupied`, `Reserved`, `Unavailable`, `Faulted`). Activity is `chargingState` on `TransactionEvent` |
| After a stop, cable still in | `Finishing` | `Occupied` with `chargingState` `EVConnected` |
| Refresh connector status | `TriggerMessage` `StatusNotification` | `TriggerMessage` `TransactionEvent` during a session, `StatusNotification` otherwise |
| EVSE model | No EVSEs. Connector N is stored as EVSE N | EVSEs with one or more connectors |
| Read configuration | `GetConfiguration` returns all keys | `GetVariables`, or `GetBaseReport` with data later in `NotifyReport` |
| Write configuration | `ChangeConfiguration`, one key per call | `SetVariables`, many items, per-item status |
| Reset | `Hard` or `Soft` | `Immediate`, `OnIdle` or `ImmediateAndResume`, optional `evseId` |
| Basic Auth password | `ChangeConfiguration` `AuthorizationKey` (hex), 16 to 20 characters | `SetVariables` `SecurityCtrlr.BasicAuthPassword`, 16 to 40 characters |
| Security profile upgrade | `ChangeConfiguration` `SecurityProfile`, then Reset | `SetNetworkProfile`, `NetworkConfigurationPriority`, then Reset OnIdle |

The `/v1/ocpp/commands/{version}/...` routes send the payload as written. They do not translate between versions.
