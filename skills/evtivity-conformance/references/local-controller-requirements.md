Generated from https://www.evtivity.com/docs/conformance/local-controller-requirements. Do not edit.

# Local Controller Requirements

Every requirement of the Open Charge Alliance document Local Controllers in OCPP 2.x with the EVtivity test cases that cover it.

## Overview

This table lists every numbered requirement and every variable of the Open Charge Alliance (OCA) application note **Local Controllers in OCPP 2.x**, version 1.0. It also names the test cases that cover each one. The note has more than one kind of item. Some bind the controller, and some are duties of the charging station or the CSMS. **Type** gives the wording of the note, such as SHALL or MAY.

Click a test case to read its steps. See [Local Controller Conformance](https://www.evtivity.com/docs/conformance/local-controller-overview) for how the tests run.

## Requirement Table

Results of release v0.1.55, run on 2026-12-23.

| Requirement | Section, page | Type | Test cases | EVtivity mode | Universal mode |
|---|---|---|---|---|---|
| LC.010 | 4.1, p. 20 | RECOMMENDED | A_01 | Passed | Not applicable (IS-01) |
| LC.011 | 4.1, p. 21 | SHALL NOT | A_02 | Passed | Not applicable (IS-01) |
| LC.012 | 4.1, p. 21 | SHALL | A_02 | Passed | Not applicable (IS-01) |
| LC.014 | 4.1, p. 21 | CSMS duty | none (A_02 shows Functions is always reported) | Not a duty of the controller | Not a duty of the controller |
| LC.015 | 4.1, p. 21 | SHALL | A_04 | Passed | Not applicable (IS-01) |
| LC.016 | 4.1, p. 21 | SHALL NOT | A_05 | Passed | Not applicable (IS-01) |
| LC.017 | 4.1, p. 21 | SHALL | A_06 | Passed | Passed |
| LC.018 | 4.1, p. 21 | RECOMMENDED | A_07 | Partly met | Partly met |
| LC.019 | 4.1, p. 21; 3.4, p. 9 | SHALL | A_08 | Passed | Not applicable (IS-15) |
| LC.020 | 4.1, p. 21 | RECOMMENDED | B_01 | Passed | Passed |
| LC.022 | 4.1, p. 21 | SHALL | B_07 | Passed | Passed |
| LC.030 | 4.1, p. 21 | SHALL | B_08, G_04 | Passed | Passed |
| LC.040 | 4.1, p. 22 | SHALL | B_09, G_04 | Passed | Passed |
| LC.050 | 4.1, p. 22 | SHALL | B_02 | Passed | Passed |
| LC.051 | 4.1, p. 22 | SHALL | B_03 | Passed | Passed |
| LC.052 | 4.1, p. 22 | SHALL | B_02 | Passed | Passed |
| LC.053 | 4.1, p. 22 | SHALL, SHALL NOT | B_04 | Passed | Passed |
| LC.054 | 4.1, p. 22 | SHALL | B_05 | Passed | Passed |
| LC.055 | 4.1, p. 22; 3.3.1, p. 7 | SHALL | B_03, B_06 | Passed | Passed |
| LC.060 | 4.1, p. 22 | SHALL | C_01 | Passed | Passed |
| LC.061 | 4.1, p. 22 | SHALL | C_02 | Passed | Passed |
| LC.063 | 4.1, p. 22 | SHALL | C_02 | Passed | Passed |
| LC.064 | 4.1, p. 23 | SHALL | C_02 | Passed | Passed |
| LC.065 | 4.1, p. 23 | SHALL | C_03, C_04 | Passed | Passed |
| LC.066 | 4.1, p. 23 | SHALL | C_03 | Passed | Passed |
| LC.067 | 4.1, p. 23 | CS will | C_03 (runner station plays it) | Not a duty of the controller | Not a duty of the controller |
| LC.070 | 4.1, p. 23 | SHALL | C_04 | Passed | Passed |
| LC.080 | 4.1, p. 23 | CS will | D_01 to D_03 (precondition) | Not a duty of the controller | Not a duty of the controller |
| LC.081 | 4.1, p. 23 | SHALL | D_04 | Passed | Passed |
| LC.082 | 4.1, p. 23 | SHALL | D_05 | Passed | Passed |
| LC.083 | 4.1, p. 23 | CSMS duty | none | Not a duty of the controller | Not a duty of the controller |
| LC.084 | 4.1, p. 23 | CS will | D_06 (precondition) | Not a duty of the controller | Not a duty of the controller |
| LC.090 | 4.1, p. 23 | SHALL | D_01, D_06 | Passed | Passed |
| LC.091 | 4.1, p. 23 | SHALL | D_02, D_06 | Passed | Passed |
| LC.092 | 4.1, p. 23 | SHALL | D_03, D_06 | Passed | Passed |
| LC.093 | 4.1, p. 24 | SHALL | D_07, D_08 | Passed | Passed |
| LC.094 | 4.1, p. 24 | SHALL | D_07 | Passed | Passed |
| LC.095 | 4.1, p. 24 | SHALL | D_08 | Passed | Passed |
| LC.096 | 4.1, p. 24 | SHALL | D_08 | Passed | Passed |
| LC.097 | 4.1, p. 24 | SHALL | D_09 | Passed | Passed |
| LC.098 | 4.1, p. 24 | LC removes | D_10 | Passed | Passed |
| LC.099 | 4.1, p. 24 | LC sends | D_10 | Passed | Passed |
| LC.100 | 4.2, p. 25 | MAY | E_02 | Passed (Depends on IS-09) | Passed (Depends on IS-09) |
| LC.110 | 4.2, p. 25 | SHALL | E_01, E_02 | Passed | Passed |
| LC.120 | 4.2, p. 25 | SHALL | E_03 | Passed | Passed |
| LC.121 | 4.2, p. 25 | SHALL | E_04 (also E_02) | Passed | Passed |
| LC.122 | 4.2, p. 25 | SHALL | E_05 | Passed | Passed |
| LC.123 | 4.2, p. 25 | SHALL | E_03, E_04, E_05 | Passed | Passed |
| LC.124 | 4.2, p. 25 | SHALL | E_06, H_01, H_04 | Passed | Passed (E_06 and H_01 apply. H_04 N/A (IS-05)) |
| LC.125 | 4.2, p. 25 | SHALL NOT | E_07 | Passed | Passed |
| LC.130 | 4.2, p. 25 | SHALL NOT | E_08 | Passed | Passed |
| LC.140 | 4.2, p. 25 | MAY | E_09 | Passed (Depends on IS-10) | Not applicable (IS-02) |
| LC.150 | 4.2, p. 26 | SHALL | E_10 | Passed | Passed |
| LC.200 | 4.3, p. 26 | SHALL | F_01 (also E_02 to E_05) | Passed | Passed |
| LC.220 | 4.3, p. 26 | SHALL | F_02, F_03 | Passed | Passed |
| LC.230 | 4.3, p. 26 | SHALL | F_04 | Passed | Passed |
| LC01.FR.010 | 5.1.1, p. 27 | SHALL | A_09 | Passed | Not applicable (IS-01) |
| LC01.FR.020 | 5.1.1, p. 27 | LC allocates | G_01, G_02, G_03, G_06 | Passed (applies (G_03 N/A, IS-12)) | Passed (G_02, G_06 apply. G_01 N/A (IS-01), G_03 N/A (IS-12)) |
| LC01.FR.030 | 5.1.1, p. 27 | SHALL NOT, SHALL | G_04 | Passed | Passed |
| LC01.FR.040 | 5.1.1, p. 27 | MAY | G_05 | Passed (Depends on IS-11) | Passed (Depends on IS-11) |
| LC02.FR.010 | 5.2.1, p. 28 | SHALL | A_10 | Passed | Not applicable (IS-01) |
| LC02.FR.020 | 5.2.1, p. 28 | SHALL | A_10 | Passed | Not applicable (IS-01) |
| LC02.FR.030 | 5.2.1, p. 28 | SHALL | H_01, H_02, H_03 | Passed | Passed |
| LC02.FR.100 | 5.2.1, p. 28 | SHALL | A_11 | Passed | Not applicable (IS-01) |
| LC02.FR.110 | 5.2.1, p. 28 | SHALL | A_11 | Passed | Not applicable (IS-01) |
| LC02.FR.120 | 5.2.1, p. 28 | SHALL | H_04, H_05 | Passed | Not applicable (IS-05) |
| LC02.FR.130 | 5.2.1, p. 28 | SHALL | H_06 | Passed | Not applicable (IS-05) |
| LC03.FR.010 | 5.3.1, p. 29 | SHALL | I_01 | Passed | Passed |
| LC03.FR.020 | 5.3.1, p. 29 | SHALL | I_02 | Passed | Passed |
| LC03.FR.030 | 5.3.1, p. 29 | SHALL NOT | I_03 | Passed | Passed |
| LocalController.Enabled | 7, p. 31 | optional, RO | A_03 | Passed | Not applicable (IS-02) |
| LocalController.Functions | 7, p. 31, 33 | required, RW RO, MemberList | A_02, A_03, I_03 | Passed | Passed (I_03 applies (admin page). A_02, A_03 N/A (IS-02)) |
| LocalController.LocalBootNotificationResponse | 7, p. 32 | optional, RW RO, OptionList | A_03, D_01 to D_03 | Passed | Passed (D cases apply. A_03 N/A (IS-02)) |
| LocalController.AcceptConnectionWithoutAuthentication | 7, p. 32 | optional, RW | A_03, C_01, C_02 | Passed | Passed (C cases apply. A_03 N/A (IS-02)) |
| LocalController.CredentialsCacheLifeTime | 7, p. 32 | optional, RW | A_03, B_05 | Passed | Passed (B_05 applies. A_03 N/A (IS-02)) |
| LocalController.OcppLcUrl | 7, p. 32 | required, RW | A_03, A_08 | Passed | Not applicable (IS-02) |
| LocalController.OcppLcPort | 7, p. 32 | optional, RW | A_03 (UnknownVariable expected, IS-06) | Passed | Not applicable (IS-02) |
| LocalController.OcppLcTlsPort | 7, p. 32 | optional, RW | A_03 | Passed | Not applicable (IS-02) |
| CustomizationCtrlr.CustomImplementationEnabled[org.openchargealliance.othercertificate] | 3.4, p. 9 | true when supported | A_08 | Passed | Not applicable (IS-15) |
| Functions values LocalLoadBalancing, AuthorizationCache, LocalAuthorizationList, Proxy | 7, p. 33 | valuesList | A_03, G, H, I | Passed | Passed (applies except LocalAuthorizationList (IS-05)) |

## Partly Met

The controller meets these requirements only in part. When all their test cases pass, the table shows **Partly met**, never **Passed**. The reasons are in English.

| Requirement | Reason |
|---|---|
| LC.018 | The controller encrypts its store and needs encrypted key files. It does not check secure boot and does not keep its keys in a TPM or secure element. |

## Implementation Statement

The implementation statement lists what the controller supports in each mode. EVtivity mode works only with the EVtivity CSMS. The table above names its items, such as `IS-01`. The text is in English.

| Id | Item | EVtivity mode | Universal mode |
|---|---|---|---|
| IS-01 | Own connection to the CSMS (LC.010) | Supported. | Not supported. Configuration through the admin page, the separate channel the note allows (section 2, p. 3). Universal mode has no own connection. |
| IS-02 | Device model reachable over OCPP | Supported. | Not supported. No own connection; the same settings are on the admin page. |
| IS-03 | Local load balancing | Supported. | Supported. |
| IS-04 | Authorization Cache | Supported. | Supported. |
| IS-05 | Local Authorization List | Supported. | Not supported. No SendLocalList can reach the controller without an own connection. |
| IS-06 | Security profile 1 for stations (OcppLcPort) | Not supported. The station port is TLS only (bootstrap file `stationListen`, no ws:// switch); OcppLcPort is not a variable of the controller. | Not supported. The station port is TLS only (bootstrap file `stationListen`, no ws:// switch); OcppLcPort is not a variable of the controller. |
| IS-07 | Member security profiles 2 and 3 | Supported. | Supported. |
| IS-08 | Member OCPP versions 2.1, 2.0.1, 1.6 | Supported. | Supported. |
| IS-09 | Closes member sockets offline without load balancing (LC.100) | Not supported. The MAY of LC.100 is not taken. The controller supports load balancing, so it keeps the member sockets open with every function (LC.110). Only when the disk is full does it close one station whose TransactionEvent it cannot store, so the station keeps the event itself. | Not supported. The MAY of LC.100 is not taken. The controller supports load balancing, so it keeps the member sockets open with every function (LC.110). Only when the disk is full does it close one station whose TransactionEvent it cannot store, so the station keeps the event itself. |
| IS-10 | Drops droppable TransactionEvents at the store quota (LC.140) | Supported. Value: thinned from the middle of each transaction (OCPP 2.1 E12.FR.05). At the store quota (EVtivityLocalController.StoreQuotaMB) the controller drops stored Updated events without a limit trigger reason, never the first one of a transaction, and stores every new event. Stations stay connected. | Supported. Value: thinned from the middle of each transaction (OCPP 2.1 E12.FR.05). At the store quota (EVtivityLocalController.StoreQuotaMB) the controller drops stored Updated events without a limit trigger reason, never the first one of a transaction, and stores every new event. Stations stay connected. |
| IS-11 | Safe minimum TxDefaultProfile (LC01.FR.040) | Supported. Value: 0 W on EVSE 0. | Supported. Value: 0 W on EVSE 0. |
| IS-12 | EMS ChargingStationExternalConstraints input (LC01.FR.020) | Not supported. The controller has no EMS input; no ChargingStationExternalConstraints profile. | Not supported. The controller has no EMS input; no ChargingStationExternalConstraints profile. |
| IS-13 | MonitoringCtrlr.OfflineQueuingSeverity | Not supported. As implemented: the variable does not exist, so every NotifyEvent is answered and queued offline (LC.122, "if the variable does not exist"). | Not supported. As implemented: the variable does not exist, so every NotifyEvent is answered and queued offline (LC.122, "if the variable does not exist"). |
| IS-14 | Request actions answered locally offline (LC.124) | Supported. Value: BootNotification, Heartbeat, Authorize. Beside StatusNotification, TransactionEvent and NotifyEvent (LC.120 to LC.122): BootNotification (LC.063, LC.090 to LC.092), Heartbeat (the controller clock), Authorize (from the Authorization Cache or the Local Authorization List, or the unknown-token option: while one of them is active, a token it does not hold is answered Unknown; with none active, Authorize is not answered, LC.125). | Supported. Value: BootNotification, Heartbeat, Authorize. Beside StatusNotification, TransactionEvent and NotifyEvent (LC.120 to LC.122): BootNotification (LC.063, LC.090 to LC.092), Heartbeat (the controller clock), Authorize (from the Authorization Cache or the Local Authorization List, or the unknown-token option: while one of them is active, a token it does not hold is answered Unknown; with none active, Authorize is not answered, LC.125). |
| IS-15 | LCCertificate customization (section 3.4) | Supported. | Not supported. No own connection: the station-facing certificate comes from the bootstrap file or the admin page, never from a SignCertificateRequest. |
| IS-16 | Answers a cached or listed Accepted token locally while online | Not supported. As implemented: online, every AuthorizeRequest is forwarded to the CSMS. | Not supported. As implemented: online, every AuthorizeRequest is forwarded to the CSMS. |
| IS-17 | Limit reaction allowance for load balancing checks | Supported. Value: 3. Zone cycles after a budget or session change before the sum of member limits must be within the new budget (a lowered limit counts three cycles before it starts, the architecture notes). | Supported. Value: 3. Zone cycles after a budget or session change before the sum of member limits must be within the new budget (a lowered limit counts three cycles before it starts, the architecture notes). |
| IS-18 | Delay before a guarded forward that could lift the LC limit | Supported. Value: up to MessageTimeout less a margin. A call that could lift the controller limit goes out once the zone counts that member at its rating, at the latest by the CSMS deadline (the architecture notes, Member command guard). | Supported. Value: up to MessageTimeout less a margin. A call that could lift the controller limit goes out once the zone counts that member at its rating, at the latest by the CSMS deadline (the architecture notes, Member command guard). |
| IS-19 | Host security: secure boot and hardware-backed key storage (LC.018) | Not supported. Secure boot and a TPM are host properties. The controller encrypts its store and needs encrypted key files; it does not use a TPM or check secure boot (the architecture notes, Deviations). | Not supported. Secure boot and a TPM are host properties. The controller encrypts its store and needs encrypted key files; it does not use a TPM or check secure boot (the architecture notes, Deviations). |
| IS-20 | CSMS ChargingStationMaxProfile taken as the zone budget (LC01.FR.020) | Supported. Value: id 1000000000, stack level 1 (the EVtivity CSMS load management profile). | Not supported. No own connection: the budget is the panel layout capacity on the admin page. |
