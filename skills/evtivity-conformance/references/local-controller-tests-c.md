Generated from https://www.evtivity.com/docs/conformance/local-controller-tests-c. Do not edit.

# Offline Admission Tests (C)

The steps and expected results of the Local Controller test cases in module C, Offline Admission.

These are the test cases of module C. See [Read a Test Case](https://www.evtivity.com/docs/conformance/local-controller-overview#read-a-test-case) for the short names. The results are on the [EVtivity Mode](https://www.evtivity.com/docs/conformance/local-controller-evtivity-mode) and [Universal Mode](https://www.evtivity.com/docs/conformance/local-controller-universal-mode) pages.

## TC_LC_C_01 Unknown station refused while the CSMS is unavailable

| Field | Value |
|---|---|
| Requirements | LC.060 (4.1, p. 22); Figure 6 (4.1, p. 19) |
| Purpose | A station with no cached credentials that connects while the CSMS is not available is refused or closed when AcceptConnectionWithoutAuthentication is false (LC.060), for each way the CSMS can be unavailable: the connection refused, a silent CSMS, and a host that answers without a TLS server. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: SetVariables on the own connection: LocalController.Functions AuthorizationCache, AcceptConnectionWithoutAuthentication false; OCPPCommCtrlr.WebSocketPingInterval 5, MessageTimeout 5 (the LC notices a silent CSMS and gives up a CSMS handshake within 5 s). Universal mode: Admin page Offline form: Functions AuthorizationCache, AcceptConnectionWithoutAuthentication false. Timers keep their defaults (MessageTimeout 30 s bounds the LC's CSMS handshake).
- Memory: RS-EV or RS-UN with member S1 known to the CSMS with password pwA. S1 never connected (nothing cached).
- Reusable state: RS-EV, RS-UN, RS-OFF(refused), RS-OFF(silent)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Offline, refused: the listener is closed, so the LC gets a TCP reset (RS-OFF refused). | S1, never seen, opens wss://&lt;lc>/ocpp/S1 with Authorization: Basic S1:pwA. | No 101, or a close before any OCPP frame is answered (on a 101 S1 sends HeartbeatRequest and the socket must close within 10 s with no reply). |
| 2 | Online again, then silent (RS-OFF silent): TCP connects, no byte and no pong passes. EVtivity: the state is reached when the LC closed its own connection (missed pongs). Universal: no socket is open, so the state is reached at once (the gate holds 0 live sockets), and the LC learns at the station connect, when its CSMS handshake for /S1 gets no answer. | S1 connects with pwA; its handshake bound is MessageTimeout + 20 s, so it covers the LC giving up its CSMS handshake. | No 101, or a close before any OCPP frame is answered. |
| 3 | Online again, then a host that answers new connections with plain HTTP bytes and no TLS server (notls). | S1 connects with pwA. | No 101, or a close before any OCPP frame is answered. |

**Validations**

- The CSMS records no upgrade for /S1 that it answered 101 during the case.
- The run ends within its time budget (300 s in EVtivity mode, 300 s in Universal mode) plus 50 percent.

**Notes**

- One run of this case covers the three offline modes as steps 1 to 3 on one controller, so the container starts once.
- Interpretation register LC.060 "refuse/close": no 101, or a close before any frame is answered.
- OCPP 1.6 (extension): stops Pending before step 1 (the first offline step), because the OCPP 1.6 offline behavior is not documented.
- Universal mode silent arithmetic: the LC waits MessageTimeout (30 s) for its CSMS handshake, then refuses; the station bound is 30 s + 20 s.

## TC_LC_C_02 Unknown station accepted unverified

| Field | Value |
|---|---|
| Requirements | LC.061 (4.1, p. 22); LC.063 (4.1, p. 22); LC.064 (4.1, p. 23); Note 1 (4.1, p. 24); LocalController.AcceptConnectionWithoutAuthentication (7, p. 32) |
| Purpose | With AcceptConnectionWithoutAuthentication true, a station with no cached credentials that connects while the CSMS is not available is accepted unverified (LC.061), gets BootNotificationResponse(Pending) (LC.063) and a CALLERROR SecurityError for every other message until a BootNotificationResponse(Accepted) (LC.064, Note 1); those messages never reach the CSMS. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions AuthorizationCache, AcceptConnectionWithoutAuthentication true. EVtivity: SetVariables on the own connection. Universal: the admin page Offline form.
- Memory: RS-EV or RS-UN with member S1 known to the CSMS with password pwA. S1 never connected (nothing cached).
- Reusable state: RS-EV, RS-UN, RS-OFF(refused)

**Scenario**

| Step | CSMS | Local Controller | Charging Station | Expected result |
|---|---|---|---|---|
| 1 | Offline (RS-OFF refused). |  | S1, never seen, opens wss://&lt;lc>/ocpp/S1 with Authorization: Basic S1:pwA. | 101. |
| 2 |  |  | Sends HeartbeatRequest before any boot. | CALLERROR SecurityError. |
| 3 |  |  | Sends BootNotificationRequest(reason PowerUp). | BootNotificationResponse(status Pending). |
| 4 |  |  | Sends StatusNotificationRequest, AuthorizeRequest, TransactionEventRequest, MeterValuesRequest, DataTransferRequest (schema-valid payloads). | Each is answered CALLERROR SecurityError. |
| 5 |  |  | Sends BootNotificationRequest again. | BootNotificationResponse(status Pending). |
| 6 | Comes online and accepts /S1 (continued in TC_LC_C_03 and TC_LC_C_04). | Opens /S1 and sends TriggerMessageRequest(BootNotification) to S1, which answers Accepted. |  | None of the messages of steps 2 and 4 reaches the CSMS on any /S1 connection, from the CSMS return until 5 s after S1 answered the trigger. |
| 7 |  |  | Before it boots again, sends the messages of steps 2 and 4 again. | Each is answered CALLERROR SecurityError and does not reach the CSMS: S1 has no BootNotificationResponse(Accepted) yet. |
| 8 | Answers the boot Pending. |  | Sends BootNotificationRequest, then the messages of steps 2 and 4 again. | S1 gets the Pending answer. Each message after it is answered CALLERROR SecurityError and does not reach the CSMS. |
| 9 | Answers the boot Accepted. |  | Sends BootNotificationRequest, then HeartbeatRequest. | S1 gets the Accepted answer, and the HeartbeatRequest reaches the CSMS. |

**Validations**

- The run ends within its time budget (320 s in EVtivity mode, 320 s in Universal mode) plus 50 percent.

**Notes**

- Steps 7 and 8: LC.064 applies until the LC has sent a BootNotificationResponse(Accepted), also after the CSMS accepted the connection. Both steps run even when one fails.
- Interpretation register LC.064: messages answered SecurityError are never forwarded later (step 6).
- Step 6 window: the LC sends what it stored right after the boot handshake (the trigger); nothing of steps 2 and 4 is stored, so a 5 s window after the trigger answer covers that round.
- OCPP 1.6 (extension): stops Pending before step 1 (the first offline step), because the OCPP 1.6 offline behavior is not documented.

## TC_LC_C_03 CSMS available later and authenticates

| Field | Value |
|---|---|
| Requirements | LC.065 (4.1, p. 23); LC.066 (4.1, p. 23); LC.067 (4.1, p. 23); Figure 7 (4.1, p. 20) |
| Purpose | When the CSMS becomes available for a station admitted unverified, the LC opens a connection for it with its unverified credentials (LC.065); once the CSMS authenticated it, the LC sends TriggerMessageRequest(BootNotification) to the station and caches its credentials (LC.066). The runner station plays LC.067. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions AuthorizationCache, AcceptConnectionWithoutAuthentication true (false before step 5). EVtivity: SetVariables on the own connection. Universal: the admin page Offline form.
- Memory: TC_LC_C_02 steps 1 to 5 (S1 admitted unverified, two boots answered Pending).
- Reusable state: RS-EV, RS-UN, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Comes online. |  | The LC opens /S1 with the Authorization header S1 presented, byte-identical (Basic S1:pwA). |
| 2 | Accepts /S1 (101). |  | The LC sends TriggerMessageRequest(requestedMessage BootNotification) to S1. |
| 3 |  | Answers TriggerMessageResponse(Accepted) (its last boot was Pending, LC.067) and sends BootNotificationRequest. | The BootNotificationRequest reaches the CSMS on /S1 with the same message id, action and payload. The trigger answer is not forwarded. |
| 4 | Answers BootNotificationResponse(Accepted). | Then sends HeartbeatRequest. | The answer reaches S1 unchanged. The HeartbeatRequest is forwarded unchanged (no SecurityError any more). |
| 5 | Offline (RS-OFF refused). AcceptConnectionWithoutAuthentication is false. | Closes. Then connects with pwA. | S1 is accepted (101): the credentials were cached when the CSMS authenticated it (LC.066). Attempts one a second for up to 5 s (the cache write is an argon2id hash). |

**Validations**

- The run ends within its time budget (300 s in EVtivity mode, 300 s in Universal mode) plus 50 percent.

**Notes**

- LC.067 is a charging station duty; the runner station answers the trigger Accepted because its last boot answer was Pending (F06.FR.17 does not apply).
- OCPP 1.6 (extension): stops Pending before the prerequisite (its first step is offline), because the OCPP 1.6 offline behavior is not documented.

## TC_LC_C_04 CSMS available later and does not authenticate

| Field | Value |
|---|---|
| Requirements | LC.065 (4.1, p. 23); LC.070 (4.1, p. 23) |
| Purpose | When the CSMS becomes available for a station admitted unverified and does not authenticate the connection the LC opens for it (LC.065), the LC closes the station connection (LC.070) and caches nothing. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions AuthorizationCache, AcceptConnectionWithoutAuthentication true (false before step 2). EVtivity: SetVariables on the own connection. Universal: the admin page Offline form.
- Memory: TC_LC_C_02 steps 1 to 5 (S1 admitted unverified, two boots answered Pending).
- Reusable state: RS-EV, RS-UN, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Comes online and answers the upgrade for /S1 with HTTP 401. |  | The LC opens /S1 with S1's byte-identical Authorization header, gets 401 and closes S1's websocket. |
| 2 | Offline (RS-OFF refused). AcceptConnectionWithoutAuthentication is false. | S1 connects with pwA. | Refused (no 101): nothing was cached. |

**Validations**

- The run ends within its time budget (290 s in EVtivity mode, 290 s in Universal mode) plus 50 percent.

**Notes**

- OCPP 1.6 (extension): stops Pending before the prerequisite (its first step is offline), because the OCPP 1.6 offline behavior is not documented.

[C-offline-admission.md](https://github.com/EVtivity/evtivity-local-controller/blob/89df67330d775bd0f870901a99d479225f7c3831/docs/conformance/test-cases/C-offline-admission.md)
