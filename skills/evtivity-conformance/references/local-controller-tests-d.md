Generated from https://www.evtivity.com/docs/conformance/local-controller-tests-d. Do not edit.

# Cached Credentials Tests (D)

The steps and expected results of the Local Controller test cases in module D, Cached Credentials.

These are the test cases of module D. See [Read a Test Case](https://www.evtivity.com/docs/conformance/local-controller-overview#read-a-test-case) for the short names. The results are on the [EVtivity Mode](https://www.evtivity.com/docs/conformance/local-controller-evtivity-mode) and [Universal Mode](https://www.evtivity.com/docs/conformance/local-controller-universal-mode) pages.

## TC_LC_D_01 Cached credentials, LocalBootNotificationResponse Accepted

| Field | Value |
|---|---|
| Requirements | LC.090 (4.1, p. 23); LC.080 (4.1, p. 23); LocalController.LocalBootNotificationResponse (7, p. 32 to 33) |
| Purpose | A profile 2 station with cached credentials that connects while the CSMS is offline and boots gets BootNotificationResponse(Accepted) when LocalBootNotificationResponse is Accepted (LC.090); a wrong password is refused. The runner station plays LC.080 (it boots after connecting). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions AuthorizationCache, LocalBootNotificationResponse Accepted, AcceptConnectionWithoutAuthentication false. EVtivity: SetVariables on the own connection. Universal: the admin page Offline form.
- Memory: RS-EV or RS-UN with member S1 known to the CSMS with password pwA.
- Reusable state: RS-EV, RS-UN, RS-CACHED, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | RS-CACHED for S1, then offline (RS-OFF refused). | S1 connects with pwA. | 101 (attempts one a second for up to 5 s: the cache write after the acceptance is an argon2id hash). |
| 2 |  | Sends BootNotificationRequest(reason PowerUp). | BootNotificationResponse(status Accepted). |
| 3 |  | Closes, then connects with pwX. | Refused (no 101): pwX is not the cached password. |

**Validations**

- The run ends within its time budget (180 s in EVtivity mode, 180 s in Universal mode) plus 50 percent.

**Notes**

- LC.080 is a charging station duty; the runner station boots after connecting.
- Table 1 WARNING (p. 33): Accepted is meant only with a local list or cache; the case checks only the LC's answer.
- S1 closes before step 3 so the refused attempt does not replace a live connection.
- OCPP 1.6 (extension): RS-CACHED runs, then the run stops Pending before step 1 (the first offline step), because the OCPP 1.6 offline behavior is not documented.

## TC_LC_D_02 Cached credentials, Pending

| Field | Value |
|---|---|
| Requirements | LC.091 (4.1, p. 23); LC.080 (4.1, p. 23); LocalController.LocalBootNotificationResponse (7, p. 32 to 33) |
| Purpose | A profile 2 station with cached credentials that connects while the CSMS is offline and boots gets BootNotificationResponse(Pending) when LocalBootNotificationResponse is Pending (LC.091); a wrong password is refused. The runner station plays LC.080 (it boots after connecting). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions AuthorizationCache, LocalBootNotificationResponse Pending, AcceptConnectionWithoutAuthentication false. EVtivity: SetVariables on the own connection. Universal: the admin page Offline form.
- Memory: RS-EV or RS-UN with member S1 known to the CSMS with password pwA.
- Reusable state: RS-EV, RS-UN, RS-CACHED, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | RS-CACHED for S1, then offline (RS-OFF refused). | S1 connects with pwA. | 101 (attempts one a second for up to 5 s: the cache write after the acceptance is an argon2id hash). |
| 2 |  | Sends BootNotificationRequest(reason PowerUp). | BootNotificationResponse(status Pending). |
| 3 |  | Closes, then connects with pwX. | Refused (no 101): pwX is not the cached password. |

**Validations**

- The run ends within its time budget (180 s in EVtivity mode, 180 s in Universal mode) plus 50 percent.

**Notes**

- LC.080 is a charging station duty; the runner station boots after connecting.
- Table 1 WARNING (p. 33): Accepted is meant only with a local list or cache; the case checks only the LC's answer.
- S1 closes before step 3 so the refused attempt does not replace a live connection.
- OCPP 1.6 (extension): RS-CACHED runs, then the run stops Pending before step 1 (the first offline step), because the OCPP 1.6 offline behavior is not documented.

## TC_LC_D_03 Cached credentials, Rejected

| Field | Value |
|---|---|
| Requirements | LC.092 (4.1, p. 23); LC.080 (4.1, p. 23); LocalController.LocalBootNotificationResponse (7, p. 32 to 33) |
| Purpose | A profile 2 station with cached credentials that connects while the CSMS is offline and boots gets BootNotificationResponse(Rejected) when LocalBootNotificationResponse is Rejected (LC.092); a wrong password is refused. The runner station plays LC.080 (it boots after connecting). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions AuthorizationCache, LocalBootNotificationResponse Rejected, AcceptConnectionWithoutAuthentication false. EVtivity: SetVariables on the own connection. Universal: the admin page Offline form.
- Memory: RS-EV or RS-UN with member S1 known to the CSMS with password pwA.
- Reusable state: RS-EV, RS-UN, RS-CACHED, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | RS-CACHED for S1, then offline (RS-OFF refused). | S1 connects with pwA. | 101 (attempts one a second for up to 5 s: the cache write after the acceptance is an argon2id hash). |
| 2 |  | Sends BootNotificationRequest(reason PowerUp). | BootNotificationResponse(status Rejected). |
| 3 |  | Closes, then connects with pwX. | Refused (no 101): pwX is not the cached password. |

**Validations**

- The run ends within its time budget (180 s in EVtivity mode, 180 s in Universal mode) plus 50 percent.

**Notes**

- LC.080 is a charging station duty; the runner station boots after connecting.
- Table 1 WARNING (p. 33): Accepted is meant only with a local list or cache; the case checks only the LC's answer.
- S1 closes before step 3 so the refused attempt does not replace a live connection.
- OCPP 1.6 (extension): RS-CACHED runs, then the run stops Pending before step 1 (the first offline step), because the OCPP 1.6 offline behavior is not documented.

## TC_LC_D_04 Profile 3 station with a valid client certificate

| Field | Value |
|---|---|
| Requirements | LC.081 (4.1, p. 23); OCPP 2.1 A00.FR.403 to A00.FR.425 (CSMS role) (Part 2 A00, p. 26 to 28) |
| Purpose | The LC accepts a security profile 3 station with a valid client certificate and applies the OCPP security profile 3 rules of the CSMS role to it (LC.081 with A00.FR.4xx): certification path, CSO name, station identity, termination on an invalid certificate, the LC as TLS server with its certificate, TLS 1.2 or above, the required cipher suites, no unsuitable primitives and no TLS compression. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 3 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: Bootstrap: stationTls.clientCaFile is the station client CA (the case root CA); security profile 3 with the LC client certificate (subject LC01). Universal mode: Admin page Certificate: Station Client CA (the case root CA), Controller Client Certificate (subject LC01), the profile 3 member list with S1; before step 12, Member Certificate Rules with CSO name "EVtivity Test".
- Memory: RS-EV or RS-UN with member S1 known to the CSMS (relayed with the LC client certificate, LC.082).
- Reusable state: RS-EV, RS-UN

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 |  | S1 connects with a client certificate for S1 from the station CA (CN S1, O EVtivity Test). | TLS handshake and 101 (LC.081). |
| 2 |  | S1 connects with a certificate for S1 from another CA (rogue CA). | No 101: the connection is terminated (A00.FR.403, A00.FR.407). See the notes on the TLS handshake. |
| 3 |  | S1 connects with an expired certificate for S1 from the station CA. | No 101: terminated (A00.FR.407). |
| 4 |  | Opens /S1 with a valid certificate for S9. | Refused (A00.FR.405: the CN must be the station identity). |
| 5 |  | S1 connects with a certificate an issuing CA under the station CA signed, sending the issuing CA certificate after its own. | 101 (A00.FR.403: a valid certification path through an intermediate). |
| 6 |  | S1 connects with a certificate signed by an end certificate (not a CA), sending both. | No 101 (A00.FR.403: the certification path is invalid; A00.FR.407). |
| 7 |  | A TLS client that trusts only the case root CA opens a TLS connection. | The handshake completes with the LC as TLS server and its server certificate verifying (CN lc01.site.test) (A00.FR.409, A00.FR.410). |
| 8 |  | A TLS client that offers only TLS 1.0 and 1.1. | The LC terminates the handshake with a protocol_version alert (70) (A00.FR.416 to A00.FR.418). |
| 9 |  | TLS 1.2 clients offering only TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256, then only TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384. | Each handshake completes with that suite (A00.FR.421, ECDSA pair). |
| 10 |  | A TLS client with default settings. | The negotiated connection uses TLS 1.3 or an AEAD suite (GCM or ChaCha20-Poly1305) (A00.FR.423). |
| 11 |  | A raw TLS 1.2 ClientHello offering only DEFLATE compression; then one offering DEFLATE and null. | The first handshake is terminated with an alert (A00.FR.425); the second ServerHello selects null compression (A00.FR.424). |
| 12 | The CSO name is set to "EVtivity Test": Universal on the admin page (Member Certificate Rules), EVtivity with SetVariables EVtivityLocalController.StationCertificateOrganization. | S1 connects with a certificate with O "EVtivity Test", then with one with O "Other CSO". | The first gets 101, the second is refused (A00.FR.404). |
| 13 |  | Raw TLS 1.2 ClientHellos offering only TLS_RSA_WITH_AES_128_GCM_SHA256, then only TLS_RSA_WITH_AES_256_GCM_SHA384. | Each ServerHello selects that suite (A00.FR.421, RSA pair). |
| 14 |  | Sends the websocket upgrade for /S1 as plain HTTP, without TLS. | No HTTP answer: the station port speaks only TLS (A00.FR.415). |

**Validations**

- The run ends within its time budget (240 s in EVtivity mode, 240 s in Universal mode) plus 50 percent.

**Notes**

- Steps 2 and 3: the LC serves profile 2 and profile 3 stations on one port, so it asks for a client certificate without requiring one; it completes the TLS handshake, refuses the upgrade (HTTP 401) and closes. A00.FR.407 requires that the connection is terminated, which this checks.
- A00.FR.401, 402, 411 to 414, 419, 422, 426 to 428 and 430 are charging station duties (the runner station meets them). A00.FR.406 and A00.FR.408 are RECOMMENDED. A00.FR.429 is a MAY (the LC does not accept an expired certificate, step 3).
- A00.FR.420 (TLS without modifications) is not tested: a black-box test cannot show that an implementation follows the whole TLS standard. Every handshake of this case is made with an unmodified OpenSSL client or a ClientHello written to RFC 5246.
- A00.FR.421 RSA pair (step 13): a CSMS needs two certificates to offer both pairs. The bench gives the LC an RSA 2048 station certificate beside the EC P-256 one (bootstrap stationTls.rsaCertificateFile and rsaKeyFile, both modes).
- A00.FR.423 refusal branch: no TLS library the runner uses can offer a suite with primitives marked unsuitable (RC4, 3DES and NULL suites are not built into OpenSSL 3); step 10 checks what the LC negotiates.
- A00.FR.404 (step 12): Universal mode sets the CSO name on the admin page (Member Certificate Rules), EVtivity mode through SetVariables EVtivityLocalController.StationCertificateOrganization on the own connection.
- Station upgrades are paced under the LC limit of 10 a minute per address; raw TLS probes send no HTTP request and do not count.

## TC_LC_D_05 Profile 3 relay with the LC client certificate

| Field | Value |
|---|---|
| Requirements | LC.082 (4.1, p. 23); 3.3.2 (3.3.2, p. 7) |
| Purpose | For a profile 3 station the LC opens the station's connection at the CSMS with its own LC client certificate, never the station's certificate (LC.082), and relays the station once the CSMS accepted. LC.083 (the CSMS checks the identity belongs to the LC cluster) is a CSMS duty; the runner CSMS accepts the LC01 certificate for its known stations. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 3 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: Bootstrap: security profile 3 with the LC client certificate (subject LC01) and stationTls.clientCaFile. Universal mode: Admin page Certificate: Station Client CA, Controller Client Certificate (subject LC01), S1 on the profile 3 member list.
- Memory: RS-EV or RS-UN with member S1 known to the CSMS, profile 3 set up (station client CA, LC client certificate).
- Reusable state: RS-EV, RS-UN

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 |  | S1 connects with its client certificate (CN S1). | The CSMS receives an upgrade for /S1 presenting a client certificate with subject CN LC01 that verifies against the case root CA, never CN S1, and no Authorization header. |
| 2 | Accepts /S1. | Gets 101 and sends BootNotificationRequest; the CSMS answers Accepted. | The request reaches the CSMS with the same message id, action and payload; the answer reaches S1 unchanged. |

**Validations**

- The run ends within its time budget (150 s in EVtivity mode, 150 s in Universal mode) plus 50 percent.

## TC_LC_D_06 Profile 3 boot while the CSMS is offline

| Field | Value |
|---|---|
| Requirements | LC.090 (4.1, p. 23); LC.091 (4.1, p. 23); LC.092 (4.1, p. 23); LC.084 (4.1, p. 23) |
| Purpose | A profile 3 station with a valid certificate is accepted while the CSMS is offline (LC.081 needs no CSMS) and its boot is answered with the configured LocalBootNotificationResponse (LC.090 to LC.092). The runner station plays LC.084 (it boots after connecting). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 3 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions AuthorizationCache, LocalBootNotificationResponse Accepted, then Pending, then Rejected. EVtivity: SetVariables on the own connection, so the CSMS comes online between the values until the own connection is back. Universal: the admin page Offline form while the CSMS stays offline.
- Memory: RS-EV or RS-UN with member S1 known to the CSMS, profile 3 set up (station client CA, LC client certificate).
- Reusable state: RS-EV, RS-UN, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | LocalBootNotificationResponse Accepted; offline (RS-OFF refused). | S1 connects with its client certificate. | 101. |
| 2 |  | Sends BootNotificationRequest(reason PowerUp), then closes. | BootNotificationResponse(status Accepted). |
| 3 | LocalBootNotificationResponse Pending; offline (RS-OFF refused). | S1 connects with its client certificate. | 101. |
| 4 |  | Sends BootNotificationRequest(reason PowerUp), then closes. | BootNotificationResponse(status Pending). |
| 5 | LocalBootNotificationResponse Rejected; offline (RS-OFF refused). | S1 connects with its client certificate. | 101. |
| 6 |  | Sends BootNotificationRequest(reason PowerUp), then closes. | BootNotificationResponse(status Rejected). |

**Validations**

- The run ends within its time budget (540 s in EVtivity mode, 540 s in Universal mode) plus 50 percent.

**Notes**

- One run of this case covers the three LocalBootNotificationResponse values as steps 1 to 6 on one controller.
- OCPP 1.6 (extension): stops Pending before step 1 (the first offline step), because the OCPP 1.6 offline behavior is not documented.

## TC_LC_D_07 CSMS returns and rejects

| Field | Value |
|---|---|
| Requirements | LC.093 (4.1, p. 24); LC.094 (4.1, p. 24); Figure 7 (4.1, p. 20) |
| Purpose | When the CSMS returns for a station the LC admitted offline on cached credentials (profile 2) or its certificate (profile 3), the LC opens its connection with the credentials the station presented (LC.093); when the CSMS rejects it, the LC closes the station connection and removes its cached credentials (LC.094). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2, 3 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions AuthorizationCache, LocalBootNotificationResponse Pending, AcceptConnectionWithoutAuthentication false. EVtivity: SetVariables on the own connection. Universal: the admin page Offline form.
- Memory: RS-EV or RS-UN with member S1 known to the CSMS with password pwA; profile 3 runs set up the station client CA and the LC client certificate.
- Reusable state: RS-EV, RS-UN, RS-CACHED, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | TC_LC_D_02 steps 1 and 2 (RS-CACHED, offline, S1 connects and its boot is answered Pending). Then comes online. |  | The LC opens /S1 with the credentials S1 presented on this connection: profile 2 the byte-identical Authorization header, profile 3 the LC client certificate (CN LC01). |
| 2 | Answers the upgrade for /S1 with 401 (profile 3: 403). |  | The LC closes S1's websocket. |
| 3 | Profile 2 only: offline (RS-OFF refused). AcceptConnectionWithoutAuthentication is false. | S1 connects with pwA. | The decrypted store holds no credentials of S1 (it held them after RS-CACHED), and S1 is refused (no 101). |

**Validations**

- The run ends within its time budget (330 s in EVtivity mode, 330 s in Universal mode) plus 50 percent.

**Notes**

- Step 3 reads the store as TC_LC_B_04 does.
- Profile 3 runs end after step 2: a certificate station has no cached password (LC.052 is profile 2).
- OCPP 1.6 (extension): RS-CACHED runs, then the run stops Pending before the first offline step, because the OCPP 1.6 offline behavior is not documented.

## TC_LC_D_08 CSMS returns, trigger accepted, boot forwarded

| Field | Value |
|---|---|
| Requirements | LC.093 (4.1, p. 24); LC.095 (4.1, p. 24); LC.096 (4.1, p. 24) |
| Purpose | When the CSMS returns and authenticates a station the LC answered locally, the LC sends it TriggerMessageRequest(BootNotification) (LC.095) and forwards the BootNotificationRequest the station then sends (LC.096); the CSMS answer reaches the station unchanged, whatever its status. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2, 3 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions AuthorizationCache, LocalBootNotificationResponse Pending, AcceptConnectionWithoutAuthentication false. EVtivity: SetVariables on the own connection. Universal: the admin page Offline form.
- Memory: RS-EV or RS-UN with member S1 known to the CSMS with password pwA; profile 3 runs set up the station client CA and the LC client certificate.
- Reusable state: RS-EV, RS-UN, RS-CACHED, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | TC_LC_D_02 steps 1 and 2 (offline, S1 connects with its credentials, its boot is answered Pending, so it accepts a trigger). Then comes online and accepts /S1. This round the CSMS answers boots Accepted. |  | The LC opens /S1 with the credentials S1 presented and sends TriggerMessageRequest(requestedMessage BootNotification) to S1. |
| 2 |  | Answers TriggerMessageResponse(Accepted) and sends BootNotificationRequest. | The request reaches the CSMS on /S1 with the same message id, action and payload. The trigger answer is not forwarded. |
| 3 | Answers BootNotificationResponse(Accepted). |  | The answer reaches S1 unchanged. |
| 4 | TC_LC_D_02 steps 1 and 2 (offline, S1 connects with its credentials, its boot is answered Pending, so it accepts a trigger). Then comes online and accepts /S1. This round the CSMS answers boots Pending. |  | The LC opens /S1 with the credentials S1 presented and sends TriggerMessageRequest(requestedMessage BootNotification) to S1. |
| 5 |  | Answers TriggerMessageResponse(Accepted) and sends BootNotificationRequest. | The request reaches the CSMS on /S1 with the same message id, action and payload. The trigger answer is not forwarded. |
| 6 | Answers BootNotificationResponse(Pending). |  | The answer reaches S1 unchanged. |
| 7 | TC_LC_D_02 steps 1 and 2 (offline, S1 connects with its credentials, its boot is answered Pending, so it accepts a trigger). Then comes online and accepts /S1. This round the CSMS answers boots Rejected. |  | The LC opens /S1 with the credentials S1 presented and sends TriggerMessageRequest(requestedMessage BootNotification) to S1. |
| 8 |  | Answers TriggerMessageResponse(Accepted) and sends BootNotificationRequest. | The request reaches the CSMS on /S1 with the same message id, action and payload. The trigger answer is not forwarded. |
| 9 | Answers BootNotificationResponse(Rejected). |  | The answer reaches S1 unchanged. |

**Validations**

- The run ends within its time budget (675 s in EVtivity mode, 675 s in Universal mode) plus 50 percent.

**Notes**

- One run covers the three CSMS answers (Accepted, Pending, Rejected) as steps 1 to 9 on one controller. Between rounds S1 closes and the CSMS goes offline again; the credentials stay cached (the LC refreshes them on each CSMS acceptance).
- OCPP 1.6 (extension): RS-CACHED runs, then the run stops Pending before the first offline step, because the OCPP 1.6 offline behavior is not documented.

## TC_LC_D_09 Trigger rejected, the LC boots on behalf of the station

| Field | Value |
|---|---|
| Requirements | LC.097 (4.1, p. 24); OCPP 2.1 F06.FR.17 (Part 2 F06, p. F06) |
| Purpose | When the station rejects the BootNotification trigger after the CSMS returned (it cannot boot again, F06.FR.17), the LC sends a BootNotificationRequest on behalf of the station with the station data the station sent (LC.097), keeps the answer to its own call (LC.040), and relays the station afterwards. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2, 3 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions AuthorizationCache, LocalBootNotificationResponse Accepted, AcceptConnectionWithoutAuthentication false. EVtivity: SetVariables on the own connection. Universal: the admin page Offline form.
- Memory: RS-EV or RS-UN with member S1 known to the CSMS with password pwA; profile 3 runs set up the station client CA and the LC client certificate.
- Reusable state: RS-EV, RS-UN, RS-CACHED, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | RS-CACHED, then offline (RS-OFF refused). | Connects with its credentials and sends BootNotificationRequest (recorded); TC_LC_D_01 steps 1 and 2. | 101 and BootNotificationResponse(Accepted). |
| 2 | Comes online and accepts /S1. | Answers the trigger Rejected (its last boot answer was Accepted, F06.FR.17). | The LC opens /S1 with the credentials S1 presented and sends TriggerMessageRequest(requestedMessage BootNotification) to S1. |
| 3 |  |  | The LC sends BootNotificationRequest on /S1 with S1's station data from step 1, each present field equal and none added (2.x chargingStation: model, vendorName, serialNumber, firmwareVersion, modem; 1.6: chargePointVendor, chargePointModel, chargePointSerialNumber, chargeBoxSerialNumber, firmwareVersion, iccid, imsi, meterType, meterSerialNumber). The reason value is recorded. |
| 4 | Answers BootNotificationResponse(Accepted). | Sends HeartbeatRequest. | For 3 s after the answer S1 receives no BootNotificationResponse to the LC call and no ResetRequest; the HeartbeatRequest is forwarded unchanged and its answer reaches S1. |

**Validations**

- The run ends within its time budget (325 s in EVtivity mode, 325 s in Universal mode) plus 50 percent.

**Notes**

- Step 4 window: the LC sends its Reset (LC.099) right after a non-Accepted answer, with no wait, so 3 s after an Accepted answer shows none follows.
- OCPP 1.6 (extension): RS-CACHED runs, then the run stops Pending before the first offline step, because the OCPP 1.6 offline behavior is not documented.

## TC_LC_D_10 Boot on behalf answered Rejected or Pending

| Field | Value |
|---|---|
| Requirements | LC.098 (4.1, p. 24); LC.099 (4.1, p. 24) |
| Purpose | When the CSMS answers the BootNotificationRequest the LC sent on behalf of a station with Rejected or Pending, the LC removes the station credentials from the cache (LC.098) and sends ResetRequest(Immediate) to the station (LC.099), so it connects again without the cache. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2, 3 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions AuthorizationCache, LocalBootNotificationResponse Accepted, AcceptConnectionWithoutAuthentication false. EVtivity: SetVariables on the own connection. Universal: the admin page Offline form.
- Memory: RS-EV or RS-UN with member S1 known to the CSMS with password pwA; profile 3 runs set up the station client CA and the LC client certificate.
- Reusable state: RS-EV, RS-UN, RS-CACHED, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | RS-CACHED, then TC_LC_D_09 steps 1 to 3. Answers the LC's BootNotificationRequest with Rejected. |  | The LC sends ResetRequest(type Immediate) to S1. |
| 2 | Profile 2: offline (RS-OFF refused). AcceptConnectionWithoutAuthentication is false. | Answers ResetResponse(Accepted) and closes. | Profile 2: the decrypted store holds no credentials of S1 (it held them after RS-CACHED), and S1 connecting with pwA is refused (no 101). Profile 3: S1 answered the Reset. |
| 3 | RS-CACHED, then TC_LC_D_09 steps 1 to 3. Answers the LC's BootNotificationRequest with Pending. |  | The LC sends ResetRequest(type Immediate) to S1. |
| 4 | Profile 2: offline (RS-OFF refused). AcceptConnectionWithoutAuthentication is false. | Answers ResetResponse(Accepted) and closes. | Profile 2: the decrypted store holds no credentials of S1 (it held them after RS-CACHED), and S1 connecting with pwA is refused (no 101). Profile 3: S1 answered the Reset. |

**Validations**

- The run ends within its time budget (680 s in EVtivity mode, 680 s in Universal mode) plus 50 percent.

**Notes**

- Steps 2 and 4 read the store as TC_LC_B_04 does.
- One run covers both CSMS answers (Rejected, Pending) as steps 1 to 4. Each round starts with RS-CACHED (the CSMS online), because the previous round removed the credentials.
- OCPP 1.6 (extension, Reset type Hard): RS-CACHED runs, then the run stops Pending before the first offline step, because the OCPP 1.6 offline behavior is not documented.

[D-cached-credentials-profile-3.md](https://github.com/EVtivity/evtivity-local-controller/blob/cdb5f1e5487127ed3a3fe6c11f4bfecafa477b71/docs/conformance/test-cases/D-cached-credentials-profile-3.md)
