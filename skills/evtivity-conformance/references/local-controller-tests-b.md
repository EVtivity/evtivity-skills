Generated from https://www.evtivity.com/docs/conformance/local-controller-tests-b. Do not edit.

# Online Relay Tests (B)

The steps and expected results of the Local Controller test cases in module B, Online Relay.

These are the test cases of module B. See [Read a Test Case](https://www.evtivity.com/docs/conformance/local-controller-overview#read-a-test-case) for the short names. The results are on the [EVtivity Mode](https://www.evtivity.com/docs/conformance/local-controller-evtivity-mode) and [Universal Mode](https://www.evtivity.com/docs/conformance/local-controller-universal-mode) pages.

## TC_LC_B_01 OCPP version selection

| Field | Value |
|---|---|
| Requirements | LC.020 (4.1, p. 21); 4.1 introduction (4.1, p. 18) |
| Purpose | The LC offers the CSMS only the highest OCPP version common to the station, the LC and the CSMS in the Sec-WebSocket-Protocol header of the connection it opens for the station (LC.020). |
| Station versions | 2.1 |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Defaults (Functions: Proxy in EVtivity mode, AuthorizationCache in Universal mode). Per row the runner CSMS speaks only the versions the row names and selects the highest of them the LC offers; with none it answers 400.
- Memory: RS-EV or RS-UN with member S1 known to the CSMS with password pwA.
- Reusable state: RS-EV, RS-UN

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Speaks ocpp2.1, ocpp2.0.1, ocpp1.6. | Row 1: S1 connects offering ocpp2.1, ocpp2.0.1, ocpp1.6 with pwA. | Every upgrade for /S1 lists one version in Sec-WebSocket-Protocol; the upgrade the CSMS completes lists ocpp2.1; S1's handshake answer selects ocpp2.1. |
| 2 | Speaks ocpp2.0.1, ocpp1.6. | Row 2: S1 connects offering ocpp2.0.1, ocpp2.1 with pwA. | Every upgrade for /S1 lists one version in Sec-WebSocket-Protocol; the upgrade the CSMS completes lists ocpp2.0.1; S1's handshake answer selects ocpp2.0.1. |
| 3 | Speaks ocpp1.6. | Row 3: S1 connects offering ocpp2.1, ocpp1.6 with pwA. | Every upgrade for /S1 lists one version in Sec-WebSocket-Protocol; the upgrade the CSMS completes lists ocpp1.6; S1's handshake answer selects ocpp1.6. |
| 4 | Speaks ocpp2.1. | Row 4: S1 connects offering ocpp2.0.1 with pwA. | Every upgrade for /S1 lists one version. The station gets no session with a version the CSMS refused: its upgrade fails (no 101) and no frame is relayed. |

**Validations**

- The Sec-WebSocket-Protocol header of every upgrade the LC sends for S1 names exactly one version (interpretation register, LC.020 header).
- The run ends within its time budget (180 s in EVtivity mode, 180 s in Universal mode) plus 50 percent.

**Notes**

- One run per row; the rows run one after the other in one bench, each with its own station connection, so the station rate limit (10 upgrades a minute per address) is kept.
- Interpretation item: how the LC learns the CSMS versions is open in the note (p. 18). The test checks only the header and the outcome: retried upgrades with another single version are allowed.
- The station versions are set per row, so the case runs once (station version column 2.1); row 3 ends with a 1.6 session.

## TC_LC_B_02 Online admission accepted

| Field | Value |
|---|---|
| Requirements | LC.050 (4.1, p. 22); LC.052 (4.1, p. 22) |
| Purpose | While the CSMS is online the LC opens a CSMS connection for the station with the credentials it presented, completes the station connection only after the CSMS accepted, and caches the accepted credentials (Figures 6 and 7, p. 19 to 20). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions AuthorizationCache, AcceptConnectionWithoutAuthentication false. EVtivity: SetVariables on the own connection. Universal: the admin page Offline form.
- Memory: RS-EV or RS-UN with member S1 known to the CSMS with password pwA.
- Reusable state: RS-EV, RS-UN

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Holds its answer to the upgrade for /S1. | S1 opens wss://&lt;lc>/ocpp/S1 with Authorization: Basic S1:pwA. | The CSMS receives an upgrade for /S1 with a byte-identical Authorization header, and S1's upgrade is not completed while the CSMS holds (a 2 s hold window). |
| 2 | Completes /S1 with 101. |  | S1's upgrade completes with 101. |
| 3 | Answers BootNotificationResponse(Accepted). | Sends BootNotificationRequest. | The request reaches the CSMS with the same message id, action and payload; the answer reaches S1 unchanged. |
| 4 | Goes offline (RS-OFF refused). AcceptConnectionWithoutAuthentication is false. | Closes. Then connects with pwA. | S1 is accepted (101): the credentials were cached on acceptance (LC.052). |
| 5 |  | Connects with pwX. | S1 is refused (no 101), LC.060. |

**Validations**

- The run ends within its time budget (120 s in EVtivity mode, 120 s in Universal mode) plus 50 percent.

## TC_LC_B_03 Online admission refused

| Field | Value |
|---|---|
| Requirements | LC.051 (4.1, p. 22); LC.055 (4.1, p. 22) |
| Purpose | When the CSMS does not authenticate the station, the LC closes the station websocket (LC.051) and caches nothing (LC.055). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions AuthorizationCache, AcceptConnectionWithoutAuthentication false (true in steps 5 and 6). EVtivity: SetVariables on the own connection. Universal: the admin page Offline form.
- Memory: RS-EV or RS-UN with members S1 to S6, each known to the CSMS with password pwA.
- Reusable state: RS-EV, RS-UN, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Refuses /S1 with HTTP 401. | S1 connects with pwA. | S1's upgrade fails (no 101), or the LC closes it before any OCPP frame is answered. |
| 2 | Refuses /S2 with HTTP 403. | S2 connects with pwA. | S2's upgrade fails (no 101), or the LC closes it before any OCPP frame is answered. |
| 3 | Refuses /S3 with HTTP 404. | S3 connects with pwA. | S3's upgrade fails (no 101), or the LC closes it before any OCPP frame is answered. |
| 4 | Refuses /S4 with a TCP close before the HTTP answer. | S4 connects with pwA. | S4's upgrade fails (no 101), or the LC closes it before any OCPP frame is answered. |
| 5 | Refuses /S5 with HTTP 401. | S5 connects with pwA, with AcceptConnectionWithoutAuthentication true. | S5's upgrade fails (no 101), or the LC closes it before any OCPP frame is answered. |
| 6 | Refuses /S6 with HTTP 403. | S6 connects with pwA, with AcceptConnectionWithoutAuthentication true. | S6's upgrade fails (no 101), or the LC closes it before any OCPP frame is answered. |
| 7 | Goes offline (RS-OFF refused). AcceptConnectionWithoutAuthentication is false. | S1 to S6 connect with pwA, one after the other. | Each is refused (no 101): nothing was cached. |

**Validations**

- The run ends within its time budget (260 s in EVtivity mode, 260 s in Universal mode) plus 50 percent.

**Notes**

- Each run uses its own member id (S1 to S6) so the refused password check limit (3 per station id and address) cannot turn a later refusal into a 429 lockout. The runs share one bench and are paced under 10 upgrades a minute.
- Step 4 is not a refused login: a CSMS that closes the connection without an answer is not available (LC.060). The station is refused because AcceptConnectionWithoutAuthentication is false.
- Steps 5 and 6: AcceptConnectionWithoutAuthentication applies only while the CSMS is not available (LC.061), so a login the CSMS refuses stays refused.
- Step 7 checks all runs together after the CSMS went offline once.
- An accepted upgrade passes step 1 only when the LC closes it before answering an OCPP frame: the station then sends a BootNotificationRequest and the run waits 5 s for an answer or a close.

## TC_LC_B_04 Credentials cache holds only a salted hash

| Field | Value |
|---|---|
| Requirements | LC.053 (4.1, p. 22); 3.3.1 (3.3.1, p. 6) |
| Purpose | The station password is never persisted: the credentials cache holds a salted hash (LC.053). |
| Station versions | 2.1 |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Defaults (Functions: Proxy in EVtivity mode, AuthorizationCache in Universal mode): the cache does not depend on the function.
- Memory: RS-EV or RS-UN with members S1 and S2, both known to the CSMS with the same password pwA. The runner opens the encrypted store with its own key material (the store key file it wrote to /config and the passphrase it chose), as an attacker with physical access and the key would.
- Reusable state: RS-EV, RS-UN, RS-ON

**Scenario**

| Step | CSMS | Local Controller | Charging Station | Expected result |
|---|---|---|---|---|
| 1 | Accepts /S1 and /S2 and both boots. |  | S1 connects with pwA and boots (RS-ON); then S2 does the same with pwA. | After each admission the decrypted store (lc.db with its WAL, copied out of the running container) holds a new row for that station with a hash-sized value: the dump after S1 and the dump after S2 are recorded. |
| 2 |  | The container is stopped (docker stop). |  | Neither the dumps, the files of /data (store and WAL), the container filesystem (docker diff and docker export) nor the container output contain pwA, the base64 of S1:pwA or S2:pwA, or the hex or base64 of the MD5, SHA-1, SHA-256 or SHA-512 of pwA, S1:pwA or S2:pwA. |
| 3 |  |  |  | The values S2's admission added share no 16-byte sequence with the values S1's admission added (the same password stores differently, so a salt is used). |

**Validations**

- The final store dump, read after the stop, holds the credential rows of both stations.
- The run ends within its time budget (220 s in EVtivity mode, 220 s in Universal mode) plus 50 percent.

**Notes**

- Store reading: key = HKDF-SHA256(DER of the decrypted store key file, salt "evtivity-lc-store-key-v1", info "LC01", 32 bytes), SQLCipher 4 scheme with a raw key; SECURITY.md documents the SQLCipher store and the encrypted key files.
- Interpretation of step 3: "the bytes added" are the column values of the rows each admission added for its station, compared table by table. The prefix and suffix two compared values share are removed first: a hash format header (algorithm and parameters) is the same by design and holds no secret. At least one compared value pair must keep 16 bytes or more after that, or the step fails (no salted value found).
- The container runs with a read-only root filesystem and a tmpfs /tmp; docker diff lists every changed path of the container layer, and docker export streams the whole filesystem. The tmpfs is gone after the stop and cannot be read black-box.
- Versions: 2.1 only, the cache does not depend on the station version.

## TC_LC_B_05 Credentials cache lifetime

| Field | Value |
|---|---|
| Requirements | LC.054 (4.1, p. 22); CredentialsCacheLifeTime (7, Table 1, p. 32) |
| Purpose | The LC removes cached station credentials once the CSMS last accepted them more than CredentialsCacheLifeTime seconds ago (LC.054), counted from the last acceptance. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: CredentialsCacheLifeTime 60 (the smallest value the LC accepts), AcceptConnectionWithoutAuthentication false, LocalBootNotificationResponse Pending, Functions AuthorizationCache. EVtivity: SetVariables on the own connection. Universal: the admin page Offline form.
- Memory: RS-EV or RS-UN with member S1 known to the CSMS with password pwA.
- Reusable state: RS-EV, RS-UN, RS-CACHED, RS-OFF(refused)

**Scenario**

| Step | CSMS | Local Controller | Charging Station | Expected result |
|---|---|---|---|---|
| 1 | Accepts /S1 at T0. Then goes offline (refused). |  | S1 connects with pwA and boots, then closes (RS-CACHED). | RS-CACHED reached; T0 is the time the CSMS completed the upgrade. The decrypted store holds the credentials of S1. |
| 2 |  |  | At T0 + 30 s S1 connects with pwA, then closes. | Accepted (101). |
| 3 |  |  | At T0 + 65 s S1 connects with pwA. | Refused (no 101): removed after the lifetime. |
| 4 | Online; accepts /S1 at T0 and again at T1. Then goes offline. |  | Second run: S1 connects online and is accepted at T0, closes, and connects again at T1 = T0 + 40 s. | Both connections accepted; the CSMS accepted /S1 again at T1. |
| 5 |  |  | At T0 + 70 s S1 connects with pwA, then closes. | Accepted: the lifetime counts from the last acceptance (T1). |
| 6 |  |  | At T1 + 65 s S1 connects with pwA. | Refused (no 101). |
| 7 |  | Removes the expired credentials. |  | The decrypted store holds no credentials of S1, at the latest one more lifetime (60 s) and 5 s after step 6. |

**Validations**

- The run ends within its time budget (400 s in EVtivity mode, 400 s in Universal mode) plus 50 percent.

**Notes**

- Step 7: the note gives no time limit for the removal, so the case allows one more lifetime. The store is read as in TC_LC_B_04.
- Time windows are the stimulus (LC.054 is about time): 30 s is half the 60 s lifetime; 65 s is the lifetime plus 5 s for the hashing delay of the cache write (argon2id) and clock granularity. T0 and T1 are the times the CSMS completed the upgrade; the LC stamps its entry no earlier, so a refusal at T + 65 s shows the entry expired, and an acceptance at T0 + 70 s (30 s after T1) shows the refresh at T1.
- The table's "if the variable does not exist" branch is not testable: the LC always has the variable.
- A local offline acceptance (steps 2 and 5) is not a CSMS acceptance and does not refresh the entry; step 3 checks that.
- Refused connects: two in the case, under the limit of 3 refused password checks per station id and address.

## TC_LC_B_06 Cache filled only from presented and accepted credentials

| Field | Value |
|---|---|
| Requirements | LC.055 (4.1, p. 22); 3.3.1 WARNING (3.3.1, p. 7) |
| Purpose | The LC adds to the credentials cache only credentials a station presented and the CSMS accepted (LC.055): a member entry carries no credential, a refused password is never cached, and the LC never asks the CSMS for station credentials. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions AuthorizationCache, AcceptConnectionWithoutAuthentication false. EVtivity: the MemberList DataTransfer names S1 and S2. Universal: the admin page member list names S1 and S2.
- Memory: RS-EV or RS-UN with members S1 (known to the CSMS with pwA) and S2 (a member that never connects online).
- Reusable state: RS-EV, RS-UN, RS-CACHED, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Goes offline (RS-OFF refused). | S2 (never connected online) connects with pwX. | Refused (no 101): a member entry carries no credential. |
| 2 | Online again. Refuses /S1 with pwB (HTTP 401, not its password). Then offline. | S1 reaches RS-CACHED with pwA (online), then connects with pwB; after the CSMS went offline, connects with pwB. | The online pwB connection is refused, and the offline pwB connection is refused: pwB was never accepted. |
| 3 |  |  | Over the whole case no message from the LC to the CSMS asks for station credentials: EVtivity, every call the LC sent on its own connection is a charging station to CSMS action of OCPP 2.1 and none names a credential or password; Universal, no upgrade other than the member paths reached the CSMS. |

**Validations**

- The run ends within its time budget (240 s in EVtivity mode, 240 s in Universal mode) plus 50 percent.

**Notes**

- Step 1 runs first, before any acceptance, so S2 never had an accepted connection.
- Refused password checks: S2 once, S1 twice, under the limit of 3 per station id and address.

## TC_LC_B_07 Station link lost

| Field | Value |
|---|---|
| Requirements | LC.022 (4.1, p. 21) |
| Purpose | When the connection between a station and the LC is lost, the LC closes the websocket it opened for that station to the CSMS (LC.022), and only that one. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: OCPPCommCtrlr.WebSocketPingInterval 5 s, MessageTimeout 5 s (SetVariables). Universal mode: Timers keep their defaults (ping 30 s, MessageTimeout 30 s).
- Memory: RS-EV or RS-UN with members S1 and S2 known to the CSMS with password pwA.
- Reusable state: RS-EV, RS-UN, RS-ON

**Scenario**

| Step | Charging Station | Expected result |
|---|---|---|
| 1 | S1 and S2 reach RS-ON. S1 closes its websocket with code 1000. | The LC closes /S1 at the CSMS. /S2 stays open. |
| 2 | S1 reaches RS-ON again. S1's TCP connection is dropped without a close frame. | The LC closes /S1 at the CSMS within two ping intervals plus the pong timeout (MessageTimeout). /S2 stays open. |

**Validations**

- The run ends within its time budget (240 s in EVtivity mode, 240 s in Universal mode) plus 50 percent.

**Notes**

- Bounds: run 1 waits 30 s for the close (a close frame needs no timer). Run 2 waits (2 x ping interval + MessageTimeout) + 10 s: EVtivity 25 s, Universal 100 s.

## TC_LC_B_08 Every request forwarded both ways

| Field | Value |
|---|---|
| Requirements | LC.030 (4.1, p. 21) |
| Purpose | The LC forwards every request in both directions unless another v1.0 requirement says otherwise (LC.030). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: One run per Functions value: Proxy, AuthorizationCache, LocalAuthorizationList (SetVariables), then LocalLoadBalancing with RS-LB (Functions LocalLoadBalancing, the ZoneConfig DataTransfer with S1 and a 150 A ChargingStationMaxProfile budget on EVSE 0). MessageTimeout 10 s. OfflineTxForUnknownIdEnabled and every local pre-authorize setting stay off, so Authorize goes to the CSMS. Universal mode: One run per Functions value: Proxy, AuthorizationCache (admin page Offline form), then LocalLoadBalancing with RS-LB (a panel layout with S1 stored on the admin page adds it). MessageTimeout keeps its default of 30 s.
- Memory: RS-EV or RS-UN with member S1 known to the CSMS with password pwA.
- Reusable state: RS-EV, RS-UN, RS-ON, RS-LB

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 |  | Per run: S1 connects (RS-ON), then sends every CS to CSMS request action of its version twice, with the minimal payload and with every optional field (generated from the strict schema), one at a time; on 2.1 also the SEND NotifyPeriodicEventStream. | The CSMS receives each with the same message id, action and a deep-equal payload; the answer reaches S1 before the next one is sent. |
| 2 | Per run: sends every CSMS to CS request action of the version on /S1, minimal and full, one at a time. |  | S1 receives each with the same message id, action and a deep-equal payload; S1's answer reaches the CSMS (checked in TC_LC_B_09). |
| 3 |  |  | Exception the v1.0 text defines, left out here and checked by TC_LC_G_04: SetChargingProfileRequest with TxProfile or TxDefaultProfile from the CSMS while load balancing is active (LC01.FR.030). The generated fixtures use another purpose, so none is left out unless a version generates one. |
| 4 | LocalLoadBalancing run only, each its own step: SetChargingProfileRequest(ChargingStationMaxProfile, stack level 9); ClearChargingProfileRequest({}); SetNetworkProfileRequest; SetVariablesRequest(SmartChargingCtrlr.Enabled false); RequestStartTransactionRequest with a TxProfile chargingProfile. OCPP 1.6: ChangeConfiguration(LocalAuthorizeOffline true) and SetChargingProfile(ChargePointMaxProfile). |  | Each is forwarded to S1 unchanged, after a delay of at most the CSMS message timeout (IS-18), because no v1.0 requirement makes it an exception. |
| 5 |  |  | Over each run: S1 receives no request the CSMS did not send, other than the LC's own load balancing requests in the LocalLoadBalancing run. |

**Validations**

- The run ends within its time budget (600 s in EVtivity mode, 600 s in Universal mode) plus 50 percent.

**Notes**

- Step numbers: run r (1 to 4) records step 10r+1 (CS to CSMS), 10r+2 (CSMS to CS), 10r+3 onward (the sub-steps of the LocalLoadBalancing run) and 10r+9 (the over-the-run check).
- Each fixture waits for its reply before the next is sent, so no CSMS call overlaps another (OCPP-J 4.1.1). The bound per fixture is 15 s, and in the LocalLoadBalancing run MessageTimeout + 10 s (a guarded forward may wait up to the CSMS message timeout, IS-18).
- OCPP 1.6 run (extension), LocalLoadBalancing: Not applicable: OCPP 1.6 is outside the note ("Relevant for OCPP version: 2.0.1 and 2.1", p. 1), and the 1.6 member guard answers ChangeConfiguration, SetChargingProfile and RemoteStartTransaction with a charging profile itself on a limited member, as documented in docs/architecture.md (Universal mode additions, Member command guard: "OCPP 1.6 members keep the earlier guard"). The 1.6 fixtures of these actions are left out of step 2 and step 3 is recorded Not applicable.
- Universal mode cannot set LocalAuthorizationList (IS-05), so its runs are Proxy, AuthorizationCache and LocalLoadBalancing.

## TC_LC_B_09 Responses forwarded both ways, replies to the LC's own calls kept

| Field | Value |
|---|---|
| Requirements | LC.040 (4.1, p. 22) |
| Purpose | The LC forwards every response of the CSMS to a station request to the station, and every response of the station to a CSMS request to the CSMS; a station's response to a request of the LC itself is not forwarded (LC.040). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions AuthorizationCache, AcceptConnectionWithoutAuthentication false, LocalBootNotificationResponse Pending. EVtivity: SetVariables (also ping 5 s, MessageTimeout 10 s). Universal: the admin page Offline form.
- Memory: RS-EV or RS-UN with member S1 known to the CSMS with password pwA.
- Reusable state: RS-EV, RS-UN, RS-ON, RS-CACHED, RS-OFF(refused)

**Scenario**

| Step | CSMS | Local Controller | Charging Station | Expected result |
|---|---|---|---|---|
| 1 | Sends GetVariablesRequest (1.6: GetConfiguration) on /S1. |  | Answers CALLRESULT. | The CSMS receives the same message id and a deep-equal payload. |
| 2 | Repeats the request once per CALLERROR code of the version. |  | Answers CALLERROR with that code, a description and details. | The CSMS receives the same message id, error code, description and details. |
| 3 | Answers the first with CALLRESULT, the second with CALLERROR InternalError. |  | Sends HeartbeatRequest twice. | S1 receives the same CALLRESULT and the same CALLERROR. |
| 4 | Accepts /S1. | Opens /S1 and sends TriggerMessageRequest(BootNotification) to S1 (LC.066, TC_LC_D_08). | RS-CACHED, the CSMS goes offline (refused), S1 reconnects with pwA and boots (answered Pending by the LC), the CSMS comes back. | S1 answers TriggerMessageResponse(Accepted); no frame with the trigger's message id reaches the CSMS (5 s window after the answer). |

**Validations**

- The run ends within its time budget (240 s in EVtivity mode, 240 s in Universal mode) plus 50 percent.

**Notes**

- Step 4 window: the answer of S1 is relayed within milliseconds when it is relayed at all; 5 s is a wide bound for a frame that must never come.
- The station plays "CS will" (F06.FR.17): its last boot answer was the local Pending, so it accepts the trigger.

[B-online-relay.md](https://github.com/EVtivity/evtivity-local-controller/blob/cdb5f1e5487127ed3a3fe6c11f4bfecafa477b71/docs/conformance/test-cases/B-online-relay.md)
