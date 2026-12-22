Generated from https://www.evtivity.com/docs/conformance/local-controller-tests-a. Do not edit.

# Own Connection Tests (A)

The steps and expected results of the Local Controller test cases in module A, Own Connection.

These are the test cases of module A. See [Read a Test Case](https://www.evtivity.com/docs/conformance/local-controller-overview#read-a-test-case) for the short names. The results are on the [EVtivity Mode](https://www.evtivity.com/docs/conformance/local-controller-evtivity-mode) and [Universal Mode](https://www.evtivity.com/docs/conformance/local-controller-universal-mode) pages.

## TC_LC_A_01 Own connection with its own identity

| Field | Value |
|---|---|
| Requirements | LC.010 (4.1, p. 20); Section 2 (2, p. 2 to 3) |
| Purpose | The LC opens a websocket to the CSMS with its own identity, which the CSMS can use to configure it. |
| Station versions | 2.1 |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Not applicable (IS-01): Configuration through the admin page, the separate channel the note allows (section 2, p. 3). Universal mode has no own connection. Note: "LC IS RECOMMENDED to create a websocket connection to CSMS with its own identity that CSMS can use to configure and control the LC. (LC.010, p. 20)" |

**Before**

- Configuration: EVtivity mode: Bootstrap of RS-EV (identity LC01, profile 2 own credentials).
- Memory: Container started, CSMS online, no station connected.
- Reusable state: RS-EV

**Scenario**

| Step | CSMS | Local Controller | Expected result |
|---|---|---|---|
| 1 |  | Opens a websocket to the CSMS. | Path /ocpp/LC01 (the bootstrap identity LC01 appended to the bootstrap csmsUrl, no station identity), subprotocol ocpp2.1 offered and selected, Authorization: Basic LC01:&lt;bootstrap own password>. |
| 2 |  | Sends BootNotificationRequest. | A valid OCPP 2.1 BootNotificationRequest with chargingStation.model and chargingStation.vendorName present. |
| 3 | Answers BootNotificationResponse(status Accepted, interval 300), then sends GetVariablesRequest(LocalController.Functions) on the same connection. |  | No second BootNotificationRequest in the 10 s window after the Accepted answer (the interval is 300 s, and after Accepted no new boot is due), and a GetVariablesResponse with attributeStatus Accepted for Functions (the CSMS can configure the LC). |

**Validations**

- The run ends within its time budget (150 s in EVtivity mode, 150 s in Universal mode) plus 50 percent.

**Notes**

- Window arithmetic, step 3: the Accepted answer is the start, the window is 10 s, far below the 300 s interval, so any BootNotificationRequest in it breaks B01.

## TC_LC_A_02 Device model report shows a Local Controller

| Field | Value |
|---|---|
| Requirements | LC.011 (4.1, p. 21); LC.012 (4.1, p. 21); Section 7 (7, p. 31) |
| Purpose | The report carries the LocalController component with Functions and no ChargingStation, EVSE or Connector component (context of LC.014, p. 21). |
| Station versions | 2.1 |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Not applicable (IS-01): Configuration through the admin page, the separate channel the note allows (section 2, p. 3). Universal mode has no own connection. Note: "LC.011 condition: "LC.010 AND ..." (p. 21): the rows that build on LC.010." |

**Before**

- Configuration: EVtivity mode: RS-EV, no station.
- Memory: RS-EV.
- Reusable state: RS-EV

**Scenario**

| Step | CSMS | Local Controller | Expected result |
|---|---|---|---|
| 1 | GetBaseReportRequest(requestId 1, reportBase FullInventory). |  | GetBaseReportResponse(status Accepted). |
| 2 |  | NotifyReportRequest frames until tbc is false. | requestId 1, seqNo from 0 without gaps; no reportData with component name ChargingStation, EVSE or Connector, and no component with an evse field. |
| 3 |  |  | Component LocalController with variable Functions: an Actual variableAttribute with a value, variableCharacteristics.dataType MemberList, valuesList non-empty and a subset of LocalLoadBalancing, AuthorizationCache, LocalAuthorizationList, Proxy, and the Actual value a subset of the valuesList. |
| 4 | Steps 1 to 3 again with ConfigurationInventory (requestId 2) and SummaryInventory (requestId 3). |  | Accepted, gapless sequences, no ChargingStation, EVSE or Connector component in either. Functions appears in ConfigurationInventory as in step 3. |
| 5 | GetReportRequest(requestId 4, componentVariable [{component {name ChargingStation}}]). |  | GetReportResponse(status EmptyResultSet). |

**Validations**

- The run ends within its time budget (240 s in EVtivity mode, 240 s in Universal mode) plus 50 percent.

## TC_LC_A_03 LocalController variables

| Field | Value |
|---|---|
| Requirements | Section 7, Table 1 (7, p. 31 to 32); Functions values (7, p. 33) |
| Purpose | Each LocalController variable has the type, access and values the note defines. |
| Station versions | 2.1 |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Not applicable (IS-02): No own connection; the same settings are on the admin page. Note: "There may be situations where a Local Controller does not have its own websocket connection to CSMS, and configuration of the Local Controller is done via a different, proprietary channel. (section 2, p. 3)" |

**Before**

- Configuration: EVtivity mode: RS-EV, no station.
- Memory: RS-EV.
- Reusable state: RS-EV

**Scenario**

| Step | CSMS | Expected result |
|---|---|---|
| 1 | GetVariablesRequest for LocalController Enabled, Functions, LocalBootNotificationResponse, AcceptConnectionWithoutAuthentication, CredentialsCacheLifeTime, OcppLcUrl, OcppLcPort, OcppLcTlsPort. | Functions and OcppLcUrl Accepted (required). Each optional variable Accepted or UnknownVariable. OcppLcPort UnknownVariable (IS-06). Enabled, when reported, is true. |
| 2 | GetBaseReportRequest(FullInventory). | For each reported variable: Enabled boolean ReadOnly; Functions MemberList ReadWrite; LocalBootNotificationResponse OptionList ReadWrite with valuesList "Accepted,Pending,Rejected"; AcceptConnectionWithoutAuthentication boolean ReadWrite; CredentialsCacheLifeTime integer ReadWrite with unit seconds ("s") where reported; OcppLcUrl string ReadWrite; OcppLcTlsPort integer ReadWrite. |
| 3 | SetVariablesRequest: LocalBootNotificationResponse Accepted, AcceptConnectionWithoutAuthentication true, CredentialsCacheLifeTime 120, OcppLcUrl wss://lc01b.test.example/ocpp, OcppLcTlsPort 8444. Then GetVariablesRequest for them. | Accepted, or RebootRequired for OcppLcTlsPort. The read returns the new values. |
| 4 | SetVariablesRequest: LocalBootNotificationResponse Maybe, AcceptConnectionWithoutAuthentication yes, CredentialsCacheLifeTime -1, Functions Proxy,Billing. Then GetVariablesRequest for them. | Rejected each; the values read back unchanged. |
| 5 | SetVariablesRequest: Enabled false. | Rejected (ReadOnly); the value unchanged. |

**Validations**

- The run ends within its time budget (180 s in EVtivity mode, 180 s in Universal mode) plus 50 percent.

**Notes**

- Step 2: the OCPP 2.1 Appendix unit for seconds is "s".

## TC_LC_A_04 Own BootNotification Rejected

| Field | Value |
|---|---|
| Requirements | LC.015 (4.1, p. 21) |
| Purpose | On Rejected the LC closes every CSMS socket and opens none until a boot answer that is not Rejected. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Not applicable (IS-01): Configuration through the admin page, the separate channel the note allows (section 2, p. 3). Universal mode has no own connection. Note: "LC.010 AND If LC receives a BootNotificationResponse with status = Rejected on its own connection to CSMS: LC SHALL disconnect all websocket connections to CSMS and not open any new websockets to CSMS until a BootNotificationResponse has been received that is not Rejected. (LC.015, p. 21)" |

**Before**

- Configuration: EVtivity mode: RS-EV with members S1, S2, S3.
- Memory: RS-EV, RS-ON for S1 and S2. S3 is a member known to the CSMS.
- Reusable state: RS-EV, RS-ON

**Scenario**

| Step | CSMS | Local Controller | Charging Station | Expected result |
|---|---|---|---|---|
| 1 | Restarts the controller (docker restart) and holds its answer to the own BootNotificationRequest until S1 and S2 are relayed (RS-ON), then answers Rejected (interval 10). | Reconnects after the restart and sends BootNotificationRequest. |  | The LC closes /S1 and /S2 at the CSMS. |
| 2 | Answers the next own BootNotificationRequest Rejected again. |  | S3 connects to the LC, and again after the second Rejected. | No upgrade for any station path reaches the CSMS until the third own BootNotificationRequest (two windows of the 10 s interval, each bounded at 30 s). |
| 3 | Answers Pending, now and later. | Sends BootNotificationRequest again. | S1, S2 and S3 reconnect where their sockets closed. | An upgrade per station path with its own Authorization header; each is relayed. |
| 4 | A fresh container whose first own boot is answered Rejected, then Accepted; the member list follows the Accepted boot (RS-EV). |  | S1 connects during the Rejected window, and again after Accepted where its socket closed. | As steps 2 and 3. |

**Validations**

- The run ends within its time budget (360 s in EVtivity mode, 360 s in Universal mode) plus 50 percent.

**Notes**

- Window arithmetic, steps 2 and 4: the window opens at the Rejected answer and ends at the next own BootNotificationRequest, due after the 10 s interval; the bound is 10 s + 20 s for the reconnect.
- LC.015 makes the LC close its CSMS sockets; whether the station sockets stay open is not stated, so step 3 reconnects a station only where its socket closed.
- The LC boots once per process start (as a charging station does after power-up, OCPP B01) and only continues after a reconnect, so closing the own connection triggers no new boot. The case restarts the container instead and holds the boot answer until the stations are relayed, which keeps the expected result of step 1 meaningful.
- The own connection itself is how the LC sends the next boot; it is not counted as one of the CSMS sockets the LC closes or a "new websocket" of step 2 (interpretation register, LC.015).

## TC_LC_A_05 Own BootNotification Pending

| Field | Value |
|---|---|
| Requirements | LC.016 (4.1, p. 21) |
| Purpose | Pending on the own connection leaves station connections alone. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Not applicable (IS-01): Configuration through the admin page, the separate channel the note allows (section 2, p. 3). Universal mode has no own connection. Note: "LC.010 AND If LC receives a BootNotificationResponse with status = Pending on its own connection to CSMS: This SHALL NOT affect connections from CSs to LC or from LC to CSMS other than LC’s own connection to CSMS. (LC.016, p. 21)" |

**Before**

- Configuration: EVtivity mode: RS-EV with members S1 and S2.
- Memory: RS-EV, RS-ON for S1. S2 is a member known to the CSMS.
- Reusable state: RS-EV, RS-ON

**Scenario**

| Step | CSMS | Local Controller | Charging Station | Expected result |
|---|---|---|---|---|
| 1 | Restarts the controller (docker restart), holds its answer to the own BootNotificationRequest until S1 is relayed (RS-ON), then answers Pending (interval 10), and keeps answering Pending until step 5. | Reconnects after the restart and sends BootNotificationRequest. |  | The S1 socket and /S1 stay open. |
| 2 | Answers. |  | S1 sends HeartbeatRequest (1.6 Heartbeat). | Forwarded on /S1 unchanged; the CSMS answer forwarded to S1 unchanged. |
| 3 | Sends GetVariablesRequest(SmartChargingCtrlr.Enabled) (1.6 GetConfiguration(ChargeProfileMaxStackLevel)) on /S1. |  |  | Forwarded to S1 unchanged; S1's answer forwarded unchanged. |
| 4 |  |  | S2 connects. | The LC opens /S2 with S2's Authorization header, the CSMS accepts, S2 is relayed. |
| 5 | Answers the next own BootNotificationRequest with Accepted. |  |  | S1 and S2 unchanged: their sockets and /S1, /S2 open. |

**Validations**

- The run ends within its time budget (240 s in EVtivity mode, 240 s in Universal mode) plus 50 percent.

**Notes**

- The LC boots once per process start (OCPP B01) and only continues after a reconnect, so closing the own connection triggers no new boot. The case restarts the container and holds the boot answer until S1 is relayed.
- The CSMS keeps answering Pending (each boot follows the 10 s interval) until steps 2 to 4 are done, so they run while the own connection is Pending.

## TC_LC_A_06 Active management: updates and credentials

| Field | Value |
|---|---|
| Requirements | LC.017 (4.1, p. 21); Section 3, second assumption (3, p. 3) |
| Purpose | An update request reaches the LC and goes to the host updater, and the LC credentials can be changed. EVtivity mode: the update over the own connection, the credentials in the bootstrap file on the host with a restart. Universal mode: both on the admin page. |
| Station versions | 2.1 |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: RS-EV, update spool /updates, default image repository ghcr.io/evtivity/evtivity-local-controller. Universal mode: RS-UN, update spool /updates, default image repository.
- Memory: RS-EV or RS-UN, /updates mounted and named in the bootstrap file (updates.spoolDir).
- Reusable state: RS-EV, RS-UN

**Scenario**

| Step | CSMS | Expected result |
|---|---|---|
| 1 | EVtivity: UpdateFirmwareRequest(requestId 7, firmware.location ghcr.io/evtivity/evtivity-local-controller@sha256:&lt;digest>, retrieveDateTime now). Universal: the runner requests an update with that location on the admin page Updates form. | EVtivity: UpdateFirmwareResponse(Accepted); request.json in /updates names the location; once the runner, as host updater, writes the status line Downloading for request 7, a FirmwareStatusNotificationRequest(Downloading, requestId 7) follows. Universal: request.json in /updates names the location. |
| 2 | EVtivity: UpdateFirmwareRequest naming another repository. Universal: the runner uploads a new station-facing server certificate and key (issued by the case CA) on the admin page Certificate form. | EVtivity: Rejected (or InvalidCertificate), request.json unchanged (no request for the other repository). Universal: the next station TLS handshake presents the new certificate. |
| 3 | EVtivity: the runner replaces the own credentials in the bootstrap file and restarts the container. Universal: the runner changes the admin password on the Account form while a second session is signed in. | EVtivity: the next own upgrade carries the new Authorization header, and no upgrade after the change carries the old one. Universal: sign-in with the old password fails, with the new one succeeds, and the second session ends (redirected to sign-in). |

**Validations**

- The run ends within its time budget (330 s in EVtivity mode, 330 s in Universal mode) plus 50 percent.

**Notes**

- The case checks the update request and its status report. It installs no update.
- The host updater (a host service outside the container, docs/operators/updates.md) is played by the runner: it reads request.json and appends a status line to status.jsonl.

## TC_LC_A_07 Protection of keys and stored secrets

| Field | Value |
|---|---|
| Requirements | LC.018 (4.1, p. 21); Section 3.1 mitigations (3.1, p. 4 to 5) |
| Purpose | What software can show of LC.018: encrypted storage and protected key files. Secure boot and a TPM are host properties, declared in IS-19. |
| Station versions | 2.1 |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: RS-EV or RS-UN; steps 2 and 3 change the key material of the bootstrap file.
- Memory: The container image and the case PKI.
- Reusable state: RS-EV, RS-UN, RS-ON

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | The runner stops the container and copies /data/lc.db (and lc.db-wal when present) out. | CONF-A07-STATION-0001 is admitted (RS-ON). | The store file does not begin with the SQLite header "SQLite format 3", and contains neither CONF-A07-STATION-0001 nor a subject of the case certificates (EVtivity Test, lc01.site.test, Test CSMS Root CA) in plain text. |
| 2 | Start a container whose station TLS key file (stationTls.keyFile) is an unencrypted PKCS#8 key. |  | The container exits with a non-zero code and never opens the station or admin listener. |
| 3 | Start a container with keys.provider pkcs11 and a module path that does not exist. |  | Non-zero exit, no listener. |

**Validations**

- The run ends within its time budget (360 s in EVtivity mode, 360 s in Universal mode) plus 50 percent.

**Notes**

- Step 1 uses a long station identity: a short one such as S1 would appear by chance in kilobytes of ciphertext.

## TC_LC_A_08 LCCertificate signing request

| Field | Value |
|---|---|
| Requirements | LC.019 (4.1, p. 21); Section 3.4 (3.4, p. 8 to 9); Section 3.3.3 (3.3.3, p. 7) |
| Purpose | The LC reports the customization and requests a server certificate whose DNS name is its own address from OcppLcUrl. |
| Station versions | 2.1 |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Not applicable (IS-15): No own connection: the station-facing certificate comes from the bootstrap file or the admin page, never from a SignCertificateRequest. Note: "When LC sends a SignCertificateRequest for an LCCertificate: The DNS name in the CSR SHALL be unique to this LC and match the address in OcppLcUrl. (LC.019, p. 21)" |

**Before**

- Configuration: EVtivity mode: RS-EV; bootstrap publicUrl wss://lc01.site.test:8443/ocpp.
- Memory: RS-EV.
- Reusable state: RS-EV

**Scenario**

| Step | CSMS | Expected result |
|---|---|---|
| 1 | GetVariablesRequest for CustomizationCtrlr.CustomImplementationEnabled, instance org.openchargealliance.othercertificate. | Accepted, value true. |
| 2 | Reads LocalController.OcppLcUrl. | A wss URL. Its host is H. |
| 3 | TriggerMessageRequest(requestedMessage SignChargingStationCertificate, customData {vendorId org.openchargealliance.othercertificate, otherCertificateType LCCertificate}). | Accepted, then a SignCertificateRequest with csr, customData.vendorId org.openchargealliance.othercertificate, customData.otherCertificateType LCCertificate and no certificateType. |
| 4 | The runner parses the CSR (openssl req -noout -text). | Exactly one DNS name in the subjectAltName, equal to H. |
| 5 | Answers SignCertificateResponse(Accepted), signs the CSR with the CSMS root for H and sends CertificateSignedRequest(certificateChain, customData as in step 3). | CertificateSignedResponse(Accepted). The next station TLS handshake presents this certificate. |
| 6 | Sets OcppLcUrl to wss://lc01b.site.test:8443/ocpp (host H2) and repeats steps 3 and 4. | The DNS name is H2. |

**Validations**

- The run ends within its time budget (200 s in EVtivity mode, 200 s in Universal mode) plus 50 percent.

**Notes**

- LC.019 asks for a DNS name that matches OcppLcUrl and is unique to this LC. The case checks the match. Uniqueness depends on the address the operator assigns and is not tested.

## TC_LC_A_09 Smart charging reporting

| Field | Value |
|---|---|
| Requirements | LC01.FR.010 (5.1.1, p. 27) |
| Purpose | A load balancing LC reports SmartChargingCtrlr.Enabled true and LocalLoadBalancing in Functions. |
| Station versions | 2.1 |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Not applicable (IS-01): Configuration through the admin page, the separate channel the note allows (section 2, p. 3). Universal mode has no own connection. Note: "When LC supports local load-balancing AND LC receives a GetBaseReportRequest on its own websocket connection to CSMS: LC SHALL report SmartChargingCtrlr.Enabled as true and LocalController.Functions SHALL contain "LocalLoadBalancing". (LC01.FR.010, p. 27)" |

**Before**

- Configuration: EVtivity mode: RS-EV; Functions set on the own connection (SetVariables) before each report.
- Memory: RS-EV.
- Reusable state: RS-EV, RS-LB

**Scenario**

| Step | CSMS | Expected result |
|---|---|---|
| 1 | With Functions Proxy (the default), GetBaseReportRequest(FullInventory). | SmartChargingCtrlr.Enabled reported true; the Functions valuesList contains LocalLoadBalancing. |
| 2 | Sets Functions LocalLoadBalancing (RS-LB: SetVariables, the ZoneConfig DataTransfer with S1 and a 22 kW root, the 22000 W budget ChargingStationMaxProfile on EVSE 0). GetBaseReportRequest(FullInventory) again. | SmartChargingCtrlr.Enabled true; the Functions actual value contains LocalLoadBalancing. |

**Validations**

- The run ends within its time budget (170 s in EVtivity mode, 170 s in Universal mode) plus 50 percent.

**Notes**

- Interpretation item: step 1 reads "supports" as "the build supports it", so Enabled is true and the function is offered while it is not active.

## TC_LC_A_10 Authorization Cache reporting

| Field | Value |
|---|---|
| Requirements | LC02.FR.010 (5.2.1, p. 28); LC02.FR.020 (5.2.1, p. 28) |
| Purpose | An LC with an authorization cache reports AuthCacheCtrlr.Available true, and Enabled true with AuthorizationCache in Functions once it is enabled. |
| Station versions | 2.1 |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Not applicable (IS-01): Configuration through the admin page, the separate channel the note allows (section 2, p. 3). Universal mode has no own connection. Note: "When LC receives a GetBaseReportRequest on its own websocket connection to CSMS AND LC supports an authorization cache: LC SHALL report AuthCacheCtrlr.Available as true. (LC02.FR.010, p. 28)" |

**Before**

- Configuration: EVtivity mode: RS-EV; Functions set on the own connection (SetVariables) before each report.
- Memory: RS-EV.
- Reusable state: RS-EV

**Scenario**

| Step | CSMS | Expected result |
|---|---|---|
| 1 | GetBaseReportRequest(FullInventory). | AuthCacheCtrlr.Available true. |
| 2 | Sets Functions AuthorizationCache. GetBaseReportRequest(FullInventory). | AuthCacheCtrlr.Enabled true; the Functions actual value contains AuthorizationCache. |
| 3 | Sets Functions LocalLoadBalancing,AuthorizationCache. GetBaseReportRequest(FullInventory). | As step 2. |

**Validations**

- The run ends within its time budget (210 s in EVtivity mode, 210 s in Universal mode) plus 50 percent.

## TC_LC_A_11 Local Authorization List reporting

| Field | Value |
|---|---|
| Requirements | LC02.FR.100 (5.2.1, p. 28); LC02.FR.110 (5.2.1, p. 28) |
| Purpose | An LC with a local authorization list reports LocalAuthListCtrlr.Available true, and Enabled true with LocalAuthorizationList in Functions once it is enabled. |
| Station versions | 2.1 |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Not applicable (IS-01): Configuration through the admin page, the separate channel the note allows (section 2, p. 3). Universal mode has no own connection. Note: "When LC receives a GetBaseReportRequest on its own websocket connection to CSMS AND LC supports a local authorization list: LC SHALL report LocalAuthListCtrlr.Available as true. (LC02.FR.100, p. 28)" |

**Before**

- Configuration: EVtivity mode: RS-EV; Functions set on the own connection (SetVariables) before each report.
- Memory: RS-EV.
- Reusable state: RS-EV

**Scenario**

| Step | CSMS | Expected result |
|---|---|---|
| 1 | GetBaseReportRequest(FullInventory). | LocalAuthListCtrlr.Available true. |
| 2 | Sets Functions LocalAuthorizationList. GetBaseReportRequest(FullInventory). | LocalAuthListCtrlr.Enabled true; the Functions actual value contains LocalAuthorizationList. |
| 3 | Sets Functions LocalLoadBalancing,LocalAuthorizationList. GetBaseReportRequest(FullInventory). | As step 2. |

**Validations**

- The run ends within its time budget (210 s in EVtivity mode, 210 s in Universal mode) plus 50 percent.

[A-own-connection.md](https://github.com/EVtivity/evtivity-local-controller/blob/89df67330d775bd0f870901a99d479225f7c3831/docs/conformance/test-cases/A-own-connection.md)
