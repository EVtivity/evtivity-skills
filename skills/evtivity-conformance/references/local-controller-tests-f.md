Generated from https://www.evtivity.com/docs/conformance/local-controller-tests-f. Do not edit.

# Reconnection Tests (F)

The steps and expected results of the Local Controller test cases in module F, Reconnection.

These are the test cases of module F. See [Read a Test Case](https://www.evtivity.com/docs/conformance/local-controller-overview#read-a-test-case) for the short names. The results are on the [EVtivity Mode](https://www.evtivity.com/docs/conformance/local-controller-evtivity-mode) and [Universal Mode](https://www.evtivity.com/docs/conformance/local-controller-universal-mode) pages.

## TC_LC_F_01 All stored messages sent

| Field | Value |
|---|---|
| Requirements | LC.200 (4.3, p. 26) |
| Purpose | When the CSMS connection is restored, the LC sends every stored and unsent station message to the CSMS (LC.200), each on its own station's connection, also for a station that left meanwhile. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2, 3 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: RS-LB (Functions LocalLoadBalancing, ZoneConfig, ChargingStationMaxProfile 32 A on EVSE 0). WebSocketPingInterval 5, MessageTimeout[Default] 3. Universal mode: RS-LB (panel layout with S1, S2, S3). Timers keep their defaults.
- Memory: RS-EV or RS-UN with members S1 (pwA), S2 (pwB) and S3 (pwX) known to the CSMS. RS-LB with S1, S2 and S3.
- Reusable state: RS-EV, RS-UN, RS-LB, RS-ON, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Goes offline: refused. RS-OFF reached by a StatusNotificationRequest probe of S1. | S1, S2 and S3 in turn each send StatusNotificationRequest EVSE 1 Available, TransactionEventRequest Started (seqNo 0), NotifyEventRequest (variable Problem), StatusNotificationRequest EVSE 1 Occupied, TransactionEventRequest Updated (seqNo 1), TransactionEventRequest Ended (seqNo 2), interleaved station by station. | Each answered with an empty response {}. |
| 2 |  | S3 closes its socket. | S3 is closed before the CSMS returns. |
| 3 | Comes back; the LC reopens /S1 and /S2. | S1 and S2 each send a NotifyEventRequest drain barrier. | On /S1 and /S2 before the barrier: the station's last StatusNotificationRequest (EVSE 1 Occupied) once, and its TransactionEvent and NotifyEvent requests in the order sent, none twice, none missing, none on another station's socket. |
| 4 |  | S3 reconnects (profile 2 with pwX, profile 3 with its client certificate; the CSMS is online and accepts it) and sends a drain barrier. | The same for S3 on its new /S3, at the latest after it reconnected (interpretation item). |

**Validations**

- No frame on any connection breaks the strict schema of its version.
- The run ends within its time budget (560 s in EVtivity mode, 680 s in Universal mode) plus 50 percent.

**Notes**

- Interpretation item: for S3, which left before the CSMS returned, the stored messages arrive at the latest when S3 reconnects. LC.200 gives no deadline, and LC.022 has the LC close the CSMS connection of a station that is gone (docs/conformance/README.md, Interpretation register).
- Order reading: the order is checked among the messages the note says to store in full (TransactionEvent, NotifyEvent, LC.121, LC.122). A StatusNotificationRequest is kept as the most recent per EVSE and connector (LC.120); the note gives it no position among the others, so only its presence, once, is checked.
- Texts relied on for the order reading (strict order only if the note or OCPP asks for it; neither does): the note, LC.200 (4.3, p. 26): "LC SHALL send all stored and unsent CS messages to CSMS." (no order). OCPP 2.1 Edition 2 Part 2, E04.FR.02 and E12.FR.02: "The Charging Station MUST send queued TransactionEventRequest messages" (no order across message types). Part 2, E. Transactions 1.3.2 Sequence numbers: "TransactionEventRequest messages may arrive in the CSMS in a different order from the one in which the transaction events occurred at the Charging Station", which the seqNo field resolves. The per-station order among stored TransactionEvent and NotifyEvent messages is still checked.
- OCPP 1.6 (extension): the run stops Pending before step 1 (PENDING_16_OFFLINE).

## TC_LC_F_02 TransactionEvent retried after a CALLERROR

| Field | Value |
|---|---|
| Requirements | LC.220 (4.3, p. 26) |
| Purpose | A TransactionEventRequest from the offline queue that the CSMS answers with a CALLERROR is retried as OCPP E13 defines: after MessageAttemptInterval times the transmissions so far, at most MessageAttempts times, before the next message of the station (LC.220; E13.FR.02 to E13.FR.04). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: SetVariables LocalController.Functions = AuthorizationCache; OCPPCommCtrlr.MessageAttempts[TransactionEvent] 3, MessageAttemptInterval[TransactionEvent] 2, MessageTimeout[Default] 3, WebSocketPingInterval 5. Universal mode: Admin page Offline form: Functions AuthorizationCache. Timers keep their defaults (MessageAttempts 3, MessageAttemptInterval 60 s, MessageTimeout 30 s): the waits below scale with them.
- Memory: RS-EV or RS-UN with member S1 (pwA) known to the CSMS.
- Reusable state: RS-EV, RS-UN, RS-ON, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Goes offline: refused. RS-OFF reached by a StatusNotificationRequest probe of S1. | S1 sends TransactionEventRequest Started (seqNo 0) and Updated (seqNo 1) of one transaction. | Each answered {}. Then the CSMS comes back and the LC reopens /S1. |
| 2 | Answers the first forwarded Started with CALLERROR InternalError. |  | The same Started is resent 1 x interval after the CALLERROR (EVtivity 2 s, Universal 60 s), not before. |
| 3 | Answers it with CALLERROR InternalError again. |  | Resent 2 x interval after the second CALLERROR (EVtivity 4 s, Universal 120 s). |
| 4 | Answers the third with CALLERROR InternalError. |  | The Started is given up (E13.FR.04), then the Updated is sent; the Updated never arrives before the third Started was resolved, and no fourth Started follows within MessageAttempts x interval + 2 s (EVtivity 8 s, Universal 182 s). |

**Validations**

- No frame on any connection breaks the strict schema of its version.
- The run ends within its time budget (374 s in EVtivity mode, 859 s in Universal mode) plus 50 percent.

**Notes**

- Waits are measured from the time the CSMS sent its CALLERROR: 1 x interval, then 2 x interval (E13.FR.03).
- Timing allowances: "not before" 150 ms (timer granularity); "not much later" 3 s + 10 percent of the wait.
- After the last attempt the LC takes the message out of the queue (E13.FR.04). It keeps a copy for the operator and sends it again only when the CSMS or the operator asks for it: a new request, not a retry.
- OCPP 1.6 (extension): the run stops Pending before step 1 (PENDING_16_OFFLINE).

## TC_LC_F_03 TransactionEvent retried after a timeout

| Field | Value |
|---|---|
| Requirements | LC.220 (4.3, p. 26) |
| Purpose | A TransactionEventRequest from the offline queue that the CSMS does not answer within MessageTimeout[Default] is retried as OCPP E13 defines, at most MessageAttempts times, before the next message of the station (LC.220). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: SetVariables LocalController.Functions = AuthorizationCache; OCPPCommCtrlr.MessageAttempts[TransactionEvent] 3, MessageAttemptInterval[TransactionEvent] 2, MessageTimeout[Default] 3, WebSocketPingInterval 5. Universal mode: Admin page Offline form: Functions AuthorizationCache. Timers keep their defaults (MessageAttempts 3, MessageAttemptInterval 60 s, MessageTimeout 30 s): the waits below scale with them.
- Memory: RS-EV or RS-UN with member S1 (pwA) known to the CSMS.
- Reusable state: RS-EV, RS-UN, RS-ON, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Goes offline: refused. RS-OFF reached by a StatusNotificationRequest probe of S1. | S1 sends TransactionEventRequest Started (seqNo 0) and Updated (seqNo 1) of one transaction. | Each answered {}. Then the CSMS comes back and the LC reopens /S1. |
| 2 | Does not answer the first forwarded Started. |  | The same Started is resent MessageTimeout + 1 x interval after the first send (EVtivity 3 + 2 = 5 s, Universal 30 + 60 = 90 s), not before. |
| 3 | Does not answer it again. |  | Resent MessageTimeout + 2 x interval after the second send (EVtivity 7 s, Universal 150 s). |
| 4 | Does not answer the third. |  | The Started is given up after the third timeout (E13.FR.04), then the Updated is sent, never before; no fourth Started follows within MessageAttempts x interval + 2 s (EVtivity 8 s, Universal 182 s). |

**Validations**

- No frame on any connection breaks the strict schema of its version.
- The run ends within its time budget (384 s in EVtivity mode, 958 s in Universal mode) plus 50 percent.

**Notes**

- Waits are measured from the previous send: the timeout, then the E13.FR.03 wait of interval x transmissions so far. The Updated may follow once the third send timed out (EVtivity 3 s, Universal 30 s).
- Timing allowances: "not before" 150 ms (timer granularity); "not much later" 3 s + 10 percent of the wait.
- After the last attempt the LC takes the message out of the queue (E13.FR.04). It keeps a copy for the operator and sends it again only when the CSMS or the operator asks for it: a new request, not a retry.
- OCPP 1.6 (extension): the run stops Pending before step 1 (PENDING_16_OFFLINE).

## TC_LC_F_04 Other requests dropped after a timeout

| Field | Value |
|---|---|
| Requirements | LC.230 (4.3, p. 26) |
| Purpose | A request from the offline queue that is not a TransactionEventRequest and gets no answer within MessageTimeout[Default] is dropped, not resent, and the next stored message follows (LC.230). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: SetVariables LocalController.Functions = AuthorizationCache; OCPPCommCtrlr.MessageTimeout[Default] 3, WebSocketPingInterval 5. Universal mode: Admin page Offline form: Functions AuthorizationCache. Timers keep their defaults (MessageTimeout 30 s).
- Memory: RS-EV or RS-UN with member S1 (pwA) known to the CSMS.
- Reusable state: RS-EV, RS-UN, RS-ON, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Goes offline: refused. | S1 sends StatusNotificationRequest EVSE 1 connector 1 Available (the RS-OFF probe, answered locally), then NotifyEventRequest (variable Problem). | Each answered {}. |
| 2 | Comes back; the LC reopens /S1. The CSMS does not answer the StatusNotificationRequest. |  | The StatusNotificationRequest arrives once; the NotifyEventRequest follows MessageTimeout after it (EVtivity 3 s, Universal 30 s), not before; the StatusNotificationRequest is never resent within 2 x MessageTimeout after that. |

**Validations**

- No frame on any connection breaks the strict schema of its version.
- The run ends within its time budget (362 s in EVtivity mode, 590 s in Universal mode) plus 50 percent.

**Notes**

- The LC sends the kept status before the queued messages; the NotifyEventRequest is therefore the next message after the StatusNotificationRequest.
- Timing allowances: "not before" 150 ms; "not much later" 3 s + 10 percent of the timeout. Absence window: 2 x MessageTimeout (EVtivity 6 s, Universal 60 s).
- OCPP 1.6 (extension): the run stops Pending before step 1 (PENDING_16_OFFLINE).

## TC_LC_F_05 Queue survives a controller restart (extension)

| Field | Value |
|---|---|
| Purpose | Informative, beyond the note: TransactionEvents queued offline survive a restart of the controller container and are delivered once and in order when the CSMS returns. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| Scope | Extension: outside v1.0, informative |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: SetVariables LocalController.Functions = AuthorizationCache (offline admission with cached credentials and offline answers). WebSocketPingInterval 5, MessageTimeout[Default] 3. Universal mode: Admin page Offline form: Functions AuthorizationCache. Timers keep their defaults.
- Memory: RS-EV or RS-UN with member S1 (pwA) known to the CSMS.
- Reusable state: RS-EV, RS-UN, RS-ON, RS-OFF(refused)

**Scenario**

| Step | CSMS | Local Controller | Charging Station | Expected result |
|---|---|---|---|---|
| 1 | Goes offline: refused. RS-OFF reached by a StatusNotificationRequest probe of S1. |  | S1 sends TransactionEventRequest Started (seqNo 0), Updated (seqNo 1, 2), Ended (seqNo 3). | Each answered {}. |
| 2 |  | The container is restarted (docker restart) while the CSMS stays offline. | S1 reconnects with pwA (cached credentials, one attempt a second). | S1 is accepted (101) by the restarted LC. |
| 3 | Comes back; the LC opens /S1. |  | Sends a NotifyEventRequest drain barrier. | Every queued message arrives on /S1 before the barrier, once, in order, unchanged. |

**Validations**

- No frame on any connection breaks the strict schema of its version.
- The run ends within its time budget (620 s in EVtivity mode, 740 s in Universal mode) plus 50 percent.

**Notes**

- No requirement of v1.0 covers persistence across a restart; the result is an extension result.
- OCPP 1.6 (extension): the run stops Pending before step 1 (PENDING_16_OFFLINE).

[F-restoring.md](https://github.com/EVtivity/evtivity-local-controller/blob/cdb5f1e5487127ed3a3fe6c11f4bfecafa477b71/docs/conformance/test-cases/F-restoring.md)
