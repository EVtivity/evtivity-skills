Generated from https://www.evtivity.com/docs/conformance/local-controller-tests-e. Do not edit.

# Offline Tests (E)

The steps and expected results of the Local Controller test cases in module E, Offline.

These are the test cases of module E. See [Read a Test Case](https://www.evtivity.com/docs/conformance/local-controller-overview#read-a-test-case) for the short names. The results are on the [EVtivity Mode](https://www.evtivity.com/docs/conformance/local-controller-evtivity-mode) and [Universal Mode](https://www.evtivity.com/docs/conformance/local-controller-universal-mode) pages.

## TC_LC_E_01 Sockets stay open with load balancing

| Field | Value |
|---|---|
| Requirements | LC.110 (4.2, p. 25); LC.121 (4.2, p. 25) |
| Purpose | With local load balancing the LC keeps the websocket connections to its stations open while the CSMS is unreachable (LC.110) and keeps serving them (LC.121), for both ways the CSMS can go away: refused connections and a silent CSMS. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: RS-LB: SetVariables LocalController.Functions = LocalLoadBalancing, DataTransfer com.evtivity.lc ZoneConfig (S1, S2 on one circuit), SetChargingProfile ChargingStationMaxProfile 32 A on EVSE 0 of the own connection. OCPPCommCtrlr.WebSocketPingInterval 5, MessageTimeout[Default] 3. Universal mode: RS-LB: a panel layout with S1 and S2 stored on the admin page (Functions then contains LocalLoadBalancing). Timers keep their defaults: WebSocketPingInterval 30 s, MessageTimeout 30 s.
- Memory: RS-EV or RS-UN with members S1 (pwA) and S2 (pwB), both known to the CSMS. RS-LB with S1 and S2 in the zone or layout.
- Reusable state: RS-EV, RS-UN, RS-LB, RS-ON, RS-OFF(refused), RS-OFF(silent)

**Scenario**

| Step | CSMS | Local Controller | Charging Station | Expected result |
|---|---|---|---|---|
| 1 | Goes offline: refused (every socket reset, new connections refused). | Answers a StatusNotificationRequest of S1 and of S2 locally (RS-OFF reached). | S1 and S2 each send a websocket ping at the start of every ping interval, for 3 intervals. | RS-OFF reached; the S1 and S2 sockets stay open for 3 ping intervals after it and every ping gets its pong within its interval. |
| 2 |  |  | S1 sends TransactionEventRequest(Updated). | S1 receives TransactionEventResponse {} (LC.121): S1 is still served. |
| 3 | Comes back; the LC reopens /S1 and /S2. Then goes offline: silent (sockets frozen, no byte or pong passes). | Notices the missed pong on each member socket and answers a StatusNotificationRequest of S1 and of S2 locally (RS-OFF reached). | As step 1. | As step 1. |
| 4 |  |  | S1 sends TransactionEventRequest(Updated). | S1 receives TransactionEventResponse {}. |

**Validations**

- No frame on any connection breaks the strict schema of its version.
- The run ends within its time budget (373 s in EVtivity mode, 895 s in Universal mode) plus 50 percent.

**Notes**

- Hold windows: 3 x WebSocketPingInterval after RS-OFF (EVtivity 3 x 5 s = 15 s, Universal 3 x 30 s = 90 s); the window is the stimulus.
- Silent detection bound: (3 x ping + MessageTimeout) s + 15 s (EVtivity 33 s, Universal 135 s).
- OCPP 1.6 (extension): the run stops Pending before step 1 (PENDING_16_OFFLINE).

## TC_LC_E_02 Functions Proxy: sockets stay open and stations are served

| Field | Value |
|---|---|
| Requirements | LC.100 (4.2, p. 25); LC.110 (4.2, p. 25); LC.121 (4.2, p. 25); LC.200 (4.3, p. 26) |
| Purpose | An LC without local load balancing MAY close the websocket connections of its stations when the CSMS is unreachable (LC.100). This LC supports load balancing and does not use that (IS-09): also with Functions Proxy it keeps the sockets open (LC.110), answers and stores (LC.121), and delivers when the CSMS is back (LC.200). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions Proxy (EVtivity: SetVariables; Universal: the admin page Offline form). EVtivity: OCPPCommCtrlr.WebSocketPingInterval 5, MessageTimeout[Default] 3. Universal: timers keep their defaults.
- Memory: RS-EV or RS-UN with member S1 (pwA) known to the CSMS.
- Reusable state: RS-EV, RS-UN, RS-ON, RS-OFF(refused)

**Scenario**

| Step | CSMS | Local Controller | Charging Station | Expected result |
|---|---|---|---|---|
| 1 | Goes offline: refused (every socket reset, new connections refused). | Answers a StatusNotificationRequest of S1 locally (RS-OFF reached). | S1 sends a websocket ping at the start of every ping interval, for 3 intervals. | S1's socket stays open and every ping gets its pong within its interval. |
| 2 |  |  | S1 sends TransactionEventRequest Started and Ended of one transaction. | Each answered with TransactionEventResponse {}. |
| 3 | Comes back; the LC reopens /S1. |  |  | Both requests arrive on /S1 in the order sent, each payload byte for byte. |

**Validations**

- No frame on any connection breaks the strict schema of its version.
- The run ends within its time budget (325 s in EVtivity mode, 670 s in Universal mode) plus 50 percent.

**Notes**

- The other offline cases run with AuthorizationCache; TC_LC_H_01 step 3 covers an AuthorizeRequest with Proxy.
- OCPP 1.6 (extension): the run stops Pending before step 1 (PENDING_16_OFFLINE).

## TC_LC_E_03 Status and availability: only the latest kept

| Field | Value |
|---|---|
| Requirements | LC.120 (4.2, p. 25); LC.123 (4.2, p. 25); LC.200 (4.3, p. 26) |
| Purpose | Offline, the LC accepts StatusNotificationRequest and NotifyEventRequest(AvailabilityState) at once, keeps only the most recent per EVSE and connector, forwards it when the CSMS is back (LC.120, LC.200) and keeps the CSMS answers to itself (LC.123). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: RS-LB (Functions LocalLoadBalancing, ZoneConfig, ChargingStationMaxProfile 32 A on EVSE 0). WebSocketPingInterval 5, MessageTimeout[Default] 3. Universal mode: RS-LB (panel layout with S1, 2 EVSE). Timers keep their defaults.
- Memory: RS-EV or RS-UN with member S1 (pwA, 2 EVSE with one connector each) known to the CSMS. RS-LB with S1 (2 EVSE) in the zone or layout.
- Reusable state: RS-EV, RS-UN, RS-LB, RS-ON, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Goes offline: refused. | S1 sends StatusNotificationRequest EVSE 1 connector 1: Available (the RS-OFF probe, repeated once a second until answered), Occupied, Faulted; then EVSE 2 connector 1: Occupied, Available. | Each answered at once with an empty StatusNotificationResponse {}. |
| 2 |  | 2.x only: S1 sends NotifyEventRequest with one event, component EVSE (evse.id 1), variable AvailabilityState, actualValue Available, then Unavailable. | Each answered with NotifyEventResponse {}. |
| 3 | Comes back; the LC reopens /S1. | After the expected frames arrived, S1 sends a NotifyEventRequest (variable Problem) as a drain barrier. | On /S1 before the barrier: exactly two StatusNotificationRequests (EVSE 1 connector 1 Faulted, EVSE 2 connector 1 Available) and exactly one NotifyEventRequest(AvailabilityState) (Unavailable), each payload byte-equal to the station's last one, and no earlier one. |
| 4 | Answers each with its default response. |  | S1 receives none of those answers: every reply S1 received answers a call S1 sent, once. |

**Validations**

- No frame on any connection breaks the strict schema of its version.
- The run ends within its time budget (380 s in EVtivity mode, 500 s in Universal mode) plus 50 percent.

**Notes**

- Interpretation item: "only keep the most recent request" is read per EVSE and connector. The AvailabilityState event is on the EVSE (no connector), so it is a key of its own beside EVSE 1 connector 1.
- Reconnect bound: 2 x outage + 30 s (the LC retries with a doubling backoff).
- OCPP 1.6 (extension): the run stops Pending before step 1 (PENDING_16_OFFLINE).

## TC_LC_E_04 TransactionEvent answered empty and stored

| Field | Value |
|---|---|
| Requirements | LC.121 (4.2, p. 25); LC.123 (4.2, p. 25); LC.200 (4.3, p. 26) |
| Purpose | Offline, the LC answers every TransactionEventRequest with an empty TransactionEventResponse, stores it and forwards it unchanged and in order when the CSMS is back (LC.121, LC.200); the CSMS answers stay at the LC (LC.123). Both ways the CSMS can go away are run. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: SetVariables LocalController.Functions = AuthorizationCache. WebSocketPingInterval 5, MessageTimeout[Default] 3. Universal mode: Admin page Offline form: Functions AuthorizationCache. Timers keep their defaults.
- Memory: RS-EV or RS-UN with member S1 (pwA) known to the CSMS.
- Reusable state: RS-EV, RS-UN, RS-ON, RS-OFF(refused), RS-OFF(silent)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Goes offline: refused. RS-OFF reached by a StatusNotificationRequest probe of S1. | S1 sends TransactionEventRequest Started (seqNo 0), Updated (seqNo 1, 2, 3; seqNo 2 with triggerReason LimitSet, 2.0.1 ChargingRateChanged), Ended (seqNo 4) of transaction E04-R. | Each answered with an empty TransactionEventResponse {}. |
| 2 | Comes back; the LC reopens /S1. |  | All five arrive on /S1, in order, each payload byte-equal to the station's. |
| 3 | Answers each TransactionEventRequest with idTokenInfo {status: Accepted}. | Sends a NotifyEventRequest drain barrier and waits until it reached the CSMS. | S1 receives none of those answers: every reply S1 received answers a call S1 sent, once. |
| 4 | Goes offline: silent (sockets frozen). RS-OFF reached when the LC has closed every socket it had through the silent gate (lab.goOffline), then the LC answers the probe locally. | As step 1, transaction E04-S. | As step 1. |
| 5 | Comes back. |  | As step 2. |
| 6 | As step 3. |  | As step 3. |

**Validations**

- No frame on any connection breaks the strict schema of its version.
- The run ends within its time budget (569 s in EVtivity mode, 965 s in Universal mode) plus 50 percent.

**Notes**

- OCPP 2.0.1 has no LimitSet trigger reason (TriggerReasonEnumType); its run uses ChargingRateChanged for the limit event.
- Silent detection bound: (3 x ping + MessageTimeout) s + 15 s (EVtivity 33 s, Universal 135 s). Reconnect bound: 2 x outage + 30 s.
- OCPP 1.6 (extension: StartTransaction, MeterValues, StopTransaction): docs/architecture.md does not state the 1.6 offline transaction behavior, so the run stops Pending before step 1 (PENDING_16_OFFLINE).

## TC_LC_E_05 Other NotifyEvents within OfflineQueuingSeverity

| Field | Value |
|---|---|
| Requirements | LC.122 (4.2, p. 25); LC.123 (4.2, p. 25) |
| Purpose | Offline, a NotifyEventRequest whose variable is not AvailabilityState is answered and stored when its severity is within MonitoringCtrlr.OfflineQueuingSeverity, or always when that variable does not exist (LC.122), forwarded unchanged and in order when the CSMS is back, and its CSMS answer stays at the LC (LC.123). |
| Station versions | 2.1, 2.0.1 |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: SetVariables LocalController.Functions = AuthorizationCache. WebSocketPingInterval 5, MessageTimeout[Default] 3. Universal mode: Admin page Offline form: Functions AuthorizationCache. Timers keep their defaults.
- Memory: RS-EV or RS-UN with member S1 (pwA) known to the CSMS.
- Reusable state: RS-EV, RS-UN, RS-ON, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | EVtivity: GetVariablesRequest MonitoringCtrlr.OfflineQueuingSeverity on the own connection. Universal: IS-13 states it (no own connection). |  | The answer matches IS-13. IS-13 not supported: attributeStatus UnknownComponent or UnknownVariable (the variable does not exist). |
| 2 | Goes offline: refused. RS-OFF reached by a StatusNotificationRequest probe of S1. | S1 sends 10 NotifyEventRequests, component ChargingStation, variable Problem, seqNo 0 to 9; on 2.1 with severity 0 to 9 (2.0.1 has no severity field). Then one with two events: AvailabilityState of EVSE 1 and Problem with severity 0 (seqNo 10). | Variable absent: every one answered with NotifyEventResponse {}. Variable present with value s: those with severity &lt;= s answered, the others not answered (LC.125). The mixed one is answered {} too. |
| 3 | Comes back; the LC reopens /S1 and answers each NotifyEventRequest with its default. | Sends a drain barrier NotifyEventRequest. | The queued ones arrive on /S1 in order, payloads byte-equal; S1 receives none of their answers. |
| 4 | EVtivity: SetVariablesRequest MonitoringCtrlr.OfflineQueuingSeverity = 3. |  | Runs the repeat only when the variable exists and is writable. Variable absent (IS-13): the SetVariables item is answered UnknownComponent or UnknownVariable, and the repeat does not apply. Universal: no channel sets it; the repeat does not apply. |

**Validations**

- No frame on any connection breaks the strict schema of its version.
- The run ends within its time budget (380 s in EVtivity mode, 500 s in Universal mode) plus 50 percent.

**Notes**

- The mixed NotifyEventRequest holds an event LC.120 names and one LC.122 names. It is stored and forwarded whole: LC.122 asks to store the message (interpretation register).
- Versions 2.x only: OCPP 1.6 has no NotifyEvent.
- OCPP 2.0.1 EventDataType has no severity; with the variable absent every NotifyEvent is queued regardless.

## TC_LC_E_06 Messages the LC handles locally

| Field | Value |
|---|---|
| Requirements | LC.124 (4.2, p. 25) |
| Purpose | Offline, the LC answers and processes every message it can handle locally (LC.124). The actions are those the implementation statement lists (IS-14). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: SetVariables LocalController.Functions = AuthorizationCache. WebSocketPingInterval 5, MessageTimeout[Default] 3. Universal mode: Admin page Offline form: Functions AuthorizationCache. Timers keep their defaults.
- Memory: RS-EV or RS-UN with member S1 (pwA) known to the CSMS.
- Reusable state: RS-EV, RS-UN, RS-ON, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Goes offline: refused. RS-OFF reached by a StatusNotificationRequest probe of S1. | For each IS-14 action except Authorize (BootNotification, Heartbeat), S1 sends one request. | Each gets a CALLRESULT from the LC that meets the strict response schema of the action (BootNotificationResponse with status, interval and currentTime; HeartbeatResponse with currentTime). |

**Validations**

- No frame on any connection breaks the strict schema of its version (the runner validates every CALLRESULT against the action's response schema).
- The run ends within its time budget (180 s in EVtivity mode, 300 s in Universal mode) plus 50 percent.

**Notes**

- AuthorizeRequest (IS-14) is covered by TC_LC_H_01 and TC_LC_H_04: its local answer depends on the Authorization Cache or the Local Authorization List.
- OCPP 1.6 (extension): the run stops Pending before step 1 (PENDING_16_OFFLINE).

## TC_LC_E_07 Everything else is not answered

| Field | Value |
|---|---|
| Requirements | LC.125 (4.2, p. 25) |
| Purpose | Offline, the LC does not answer any station request it neither stores (LC.120 to LC.122) nor handles locally (LC.124, IS-14): it mimics a CSMS that is offline (LC.125). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: RS-LB with S1 to S10: LocalLoadBalancing is the only function, so the LC has no Authorization Cache and no Local Authorization List to answer AuthorizeRequest from. WebSocketPingInterval 5, MessageTimeout[Default] 3. Universal mode: RS-LB with S1 to S10 (panel layout), then Functions LocalLoadBalancing alone on the admin page Offline form (a new controller also has AuthorizationCache). Timers keep their defaults (MessageTimeout 30 s).
- Memory: RS-EV or RS-UN with members S1 to S10 (one password each) known to the CSMS, connected one after another (10 upgrades, the controller's limit per minute and address).
- Reusable state: RS-EV, RS-UN, RS-LB, RS-ON, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Goes offline: refused. RS-OFF reached by a StatusNotificationRequest probe of S1. | Every CS to CSMS request action of the version that is not StatusNotification, TransactionEvent, NotifyEvent, BootNotification or Heartbeat (IS-14) is sent once with its minimal schema-valid payload, spread over S1 to S10 in rounds so each station has one open call at a time (2.1: 34 actions, 2.0.1: 20, AuthorizeRequest among them). | No CALLRESULT or CALLERROR for any of them within the station call timeout of 3 s per round, nor within one MessageTimeout of the LC after the last round. |

**Validations**

- No frame on any connection breaks the strict schema of its version.
- The run ends within its time budget (305 s in EVtivity mode, 452 s in Universal mode) plus 50 percent.

**Notes**

- Absence windows: 3 s per round (the station call timeout), then MessageTimeout[Default] of the LC (EVtivity 3 s, Universal 30 s) over every call sent. The windows are the stimulus.
- OCPP 1.6 (extension): the run stops Pending before step 1 (PENDING_16_OFFLINE).

## TC_LC_E_08 Station replies to CSMS calls are not stored

| Field | Value |
|---|---|
| Requirements | LC.130 (4.2, p. 25) |
| Purpose | A station reply to a CSMS request that reaches the LC while the CSMS is offline is neither stored nor forwarded when the CSMS is back (LC.130). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: SetVariables LocalController.Functions = AuthorizationCache. WebSocketPingInterval 5, MessageTimeout[Default] 3. Universal mode: Admin page Offline form: Functions AuthorizationCache. Timers keep their defaults.
- Memory: RS-EV or RS-UN with member S1 (pwA) known to the CSMS.
- Reusable state: RS-EV, RS-UN, RS-ON, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Sends GetVariablesRequest (SmartChargingCtrlr.Enabled) on /S1. | Receives it and holds its answer. | S1 receives the GetVariablesRequest with the CSMS message id. |
| 2 | Goes offline: refused. RS-OFF reached by a StatusNotificationRequest probe of S1. | Then sends its GetVariablesResponse for that message id. | Nothing observable yet (the CSMS is offline). |
| 3 | Comes back; the LC reopens /S1. | Sends a NotifyEventRequest drain barrier and waits until it reached the CSMS. | No frame with the GetVariables message id arrives at the CSMS on any /S1 connection, before or after the barrier (the LC delivers what it stored before the barrier, LC.200). |

**Validations**

- No frame on any connection breaks the strict schema of its version.
- The run ends within its time budget (350 s in EVtivity mode, 470 s in Universal mode) plus 50 percent.

**Notes**

- OCPP 1.6 (extension, GetConfiguration): the run stops Pending before step 2 (PENDING_16_OFFLINE).

## TC_LC_E_09 Store full: only droppable events dropped

| Field | Value |
|---|---|
| Requirements | LC.140 (4.2, p. 25) |
| Purpose | When the LC runs low on memory it MAY drop TransactionEventRequest(Updated) messages that do not have triggerReason LimitSet, CostLimitReached, EnergyLimitReached, TimeLimitReached or SoCLimitReached, as E12.FR.04 and J02.FR.12 allow a station (LC.140). Everything else is still answered, kept and delivered. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Not applicable (IS-02): No own connection; the same settings are on the admin page. Note: "When LC is running low on memory: The LC MAY drop TransactionEventRequest (eventType = Updated) messages that do not have triggerReason LimitSet, CostLimitReached, EnergyLimitReached, TimeLimitReached or SoCLimitReached in the same way as described for charging stations in E12.FR.04 and J02.FR.12. (LC.140, p. 25)" |

**Before**

- Configuration: EVtivity mode: SetVariables EVtivityLocalController.StoreQuotaMB = 64 (its smallest value, IS-10) and LocalController.Functions = AuthorizationCache. WebSocketPingInterval 5, MessageTimeout[Default] 3. Universal mode: Not applicable: IS-02 (the store quota is a device model variable, set over the own connection).
- Memory: RS-EV with member S1 (pwA) known to the CSMS.
- Reusable state: RS-EV, RS-ON, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Goes offline: refused. RS-OFF reached by a StatusNotificationRequest probe of S1. | S1 sends TransactionEventRequest(Updated, triggerReason MeterValuePeriodic) frames of transaction E09-A, each padded with 256 KiB of customData, one after another until 120 percent of the quota (76.8 MiB) is sent; the frames after the quota mark are spread over 12 s. | Every one answered with TransactionEventResponse {}. |
| 2 |  | S1 sends Updated MeterValuePeriodic, then Updated with each kept trigger reason (2.1: LimitSet, CostLimitReached, EnergyLimitReached, TimeLimitReached, SoCLimitReached; 2.0.1: EnergyLimitReached, TimeLimitReached), then Started and Ended of transaction E09-B. | Every one answered with TransactionEventResponse {}. |
| 3 | Comes back; the LC reopens /S1. |  | Every Started, Ended and every Updated with a kept trigger reason of step 2 arrives on /S1, in the order sent. Only Updated frames without those reasons may be missing. |

**Validations**

- No frame on any connection breaks the strict schema of its version.
- The run ends within its time budget (740 s in EVtivity mode, 860 s in Universal mode) plus 50 percent.

**Notes**

- Fill arithmetic: 1.2 x 64 MiB / 256 KiB = 308 frames (customData is the schema's open extension object, so every frame stays schema-valid).
- The note conditions LC.140 on the LC "running low on memory", which the LC detects on its own schedule. The 12 s tail window lets a detector that checks at least every 10 s act while step 1 still sends.
- OCPP 2.0.1 has no LimitSet, CostLimitReached or SoCLimitReached; its run uses the two kept reasons it has.
- OCPP 1.6 (extension, the documented mapping): docs/architecture.md does not state it; the run stops Pending before step 1 (PENDING_16_OFFLINE).

## TC_LC_E_10 Availability sent after a long outage

| Field | Value |
|---|---|
| Requirements | LC.150 (4.2, p. 26) |
| Purpose | When the CSMS connection comes back after more than OCPPCommCtrlr.OfflineThreshold seconds, the LC sends a StatusNotificationRequest or NotifyEvent(AvailabilityState) with the current availability of every EVSE of every station attached to it (LC.150, for OCPP B04.FR.01). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: SetVariables LocalController.Functions = AuthorizationCache; OCPPCommCtrlr.OfflineThreshold 10, WebSocketPingInterval 5, MessageTimeout[Default] 3. Universal mode: Admin page Offline form: Functions AuthorizationCache. Timers keep their defaults (OfflineThreshold 60 s, ping 30 s).
- Memory: RS-EV or RS-UN with members S1 (pwA, 2 EVSE) and S2 (pwB, 1 EVSE) known to the CSMS.
- Reusable state: RS-EV, RS-UN, RS-ON, RS-OFF(refused), RS-OFF(silent)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Goes offline: refused. RS-OFF reached by probes (S1 EVSE 1 and S2 EVSE 1, each its current status again). The outage lasts until OfflineThreshold + 2 s past RS-OFF. | RS-ON for S1 and S2. S1 sends StatusNotificationRequest EVSE 1 connector 1 Available and EVSE 2 connector 1 Occupied; S2 EVSE 1 connector 1 Available; each forwarded and answered by the CSMS. | Statuses forwarded online; RS-OFF reached. |
| 2 | Comes back; the LC reopens /S1 and /S2. |  | For every EVSE and connector of S1 and S2 a StatusNotificationRequest or NotifyEventRequest(AvailabilityState) with its current status on its station's socket (S1: EVSE 1 Available, EVSE 2 Occupied; S2: EVSE 1 Available). S1 and S2 receive no answer to them. |
| 3 | Goes offline: refused; the outage lasts until OfflineThreshold + 2 s past RS-OFF. | During the outage S1 EVSE 2 changes to Available (answered locally). | After the CSMS came back: as step 2, with S1 EVSE 2 Available (the current status is the changed one). |
| 4 | Goes offline: silent; RS-OFF reached when the LC answers the probes of S1 and S2 locally (each member socket notices the silent CSMS on its own); the outage lasts until OfflineThreshold + 2 s past RS-OFF. | During the outage S2 EVSE 1 changes to Occupied. | After the CSMS came back: as step 2, with S2 EVSE 1 Occupied. |

**Validations**

- No frame on any connection breaks the strict schema of its version.
- The run ends within its time budget (617 s in EVtivity mode, 1399 s in Universal mode) plus 50 percent.

**Notes**

- Outage arithmetic: OfflineThreshold + 2 s past RS-OFF (EVtivity 12 s, Universal 62 s); the LC lost its sockets before RS-OFF, so the outage it measures is longer.
- The S1 and S2 statuses sent online are the only availability the LC can know (LC.150 note: the LC tracks availability).
- Reconnect bound: 2 x outage + 30 s. Silent detection bound: (3 x ping + MessageTimeout) s + 15 s.
- OCPP 1.6 (extension): the run stops Pending before step 1 goes offline (PENDING_16_OFFLINE).

[E-offline.md](https://github.com/EVtivity/evtivity-local-controller/blob/89df67330d775bd0f870901a99d479225f7c3831/docs/conformance/test-cases/E-offline.md)
