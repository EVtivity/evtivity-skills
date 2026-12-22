Generated from https://www.evtivity.com/docs/conformance/local-controller-tests-g. Do not edit.

# Power Sharing Tests (G)

The steps and expected results of the Local Controller test cases in module G, Power Sharing.

These are the test cases of module G. See [Read a Test Case](https://www.evtivity.com/docs/conformance/local-controller-overview#read-a-test-case) for the short names. The results are on the [EVtivity Mode](https://www.evtivity.com/docs/conformance/local-controller-evtivity-mode) and [Universal Mode](https://www.evtivity.com/docs/conformance/local-controller-universal-mode) pages.

## TC_LC_G_01 CSMS ChargingStationMaxProfile on the LC

| Field | Value |
|---|---|
| Requirements | LC01.FR.020 (5.1.1, p. 27) |
| Purpose | A ChargingStationMaxProfile the CSMS sets on the LC is allocated among the members as Tx(Default)Profiles, and the sum of their limits stays within it. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Not applicable (IS-01): Configuration through the admin page, the separate channel the note allows (section 2, p. 3). Universal mode has no own connection. Note: "When EMS sets a ChargingStationExternalConstraints on LC OR: When CSMS sets a ChargingStationMaxProfile on LC OR: When LC is configured with a maximum capacity: LC allocates this capacity among CSs as Tx(Default)Profiles. (LC01.FR.020, p. 27)" |

**Before**

- Configuration: EVtivity mode: RS-LB: Functions LocalLoadBalancing, the ZoneConfig DataTransfer (vendorId com.evtivity.lc) with S1 to S3 under a 33 kW root, the budget as the EVtivity CSMS load management profile (id 1000000000, stack level 1).
- Memory: RS-EV, members S1, S2, S3 with one 11 kW AC EVSE each (16 A, three-phase 230 V).
- Reusable state: RS-EV, RS-ON, RS-LB

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | SetChargingProfileRequest on the own connection: evseId 0, ChargingStationMaxProfile, schedule in W, one period 22000 W. |  | SetChargingProfileResponse(Accepted). |
| 2 |  | S1, S2, S3 start transactions (2.x TransactionEvent Started, 1.6 StartTransaction). | The LC sends each member charging profiles whose purpose is TxProfile or TxDefaultProfile (each 2.x member a TxProfile for its transaction), every charging member gets a share above 0 W, and the sum of the effective limits stays within 22000 W past the reaction allowance. |
| 3 | Replaces the profile with a two-period schedule: 22000 W, then 11000 W after 60 s. |  | The sum follows each period within the allowance. |
| 4 | Step 1 again with the schedule in A (31.8 A, numberPhases 3). |  | Accepted. |
| 5 |  |  | Step 2 again: the transactions keep running, the sum within the budget. |
| 6 | Step 3 again in A (31.8 A, then 15.9 A after 60 s). |  | As step 3. |

**Validations**

- Effective limit of a member: the runner composite schedule calculator (OCPP 2.1 K08 rules for 2.x, OCPP 1.6 3.13 rules for 1.6) over the profiles the station holds, capped at its 11 kW rating. Sampled every 100 ms.
- Reaction allowance (IS-17): 3 zone cycles of 10 s = 30 s after each budget change, period start and session start; samples inside it are not judged.
- The run ends within its time budget (540 s in EVtivity mode, 540 s in Universal mode) plus 50 percent.

**Notes**

- Not judged: the first 30 s after each budget change, period start and session start (IS-17). A sum above the budget in that time does not fail the case.
- Interpretation item: the purpose check of step 2 is the literal reading of LC01.FR.020. Each member share goes out as the controller TxProfile, with the station maximum at the top stack level as the backstop.
- OCPP 1.6 extension: the note covers 2.x; the purpose check is not applied to 1.6 members, whose documented allocation is the ChargePointMaxProfile (docs/architecture.md, Shares as Tx profiles), and only the sum is judged.
- Interpretation (step 2): every charging member gets a share above 0 W. Basis, LC01.FR.020 (5.1.1, p. 27): "LC allocates this capacity among CSs as Tx(Default)Profiles." A sum of 0 W would meet the budget without allocating anything.
- Runner stations of the G cases: EVSEs rated 15.9 A (10.97 kW) under an 11 kW station maximum (the admin page refuses an EVSE above its station maximum); a charging station sends a 0 W power reading at its start and every 30 s; the runner CSMS gives each OCPP 1.6 StartTransaction its own transactionId.
- The CSMS budget is sent as the EVtivity CSMS load management profile (ChargingStationMaxProfile, id 1000000000, stack level 1, IS-20).
- Station behavior: a charging runner station sends a 0 W power reading at the start and every 30 s (2.x TransactionEvent Updated, 1.6 MeterValues).
- Window arithmetic: each judged window is 2 x the allowance (60 s); the two-period step lasts 60 s + 60 s.

## TC_LC_G_02 Configured maximum capacity

| Field | Value |
|---|---|
| Requirements | LC01.FR.020 (5.1.1, p. 27); Section 5.1 (5.1, p. 26 to 27) |
| Purpose | A maximum capacity configured on the LC is allocated among the members as Tx(Default)Profiles, and the sum of their limits stays within it. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: Functions LocalLoadBalancing and the ZoneConfig DataTransfer with S1 to S3 under a 22 kW root; no CSMS budget profile. Universal mode: A panel layout on the admin page: a 22 kVA service transformer (power factor 1, loading limit 100 %) feeding one panel and one circuit with S1 to S3.
- Memory: RS-EV or RS-UN, members S1, S2, S3 with one 11 kW AC EVSE each.
- Reusable state: RS-EV, RS-UN, RS-ON, RS-LB

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Configures the 22 kW capacity (EVtivity: ZoneConfig; Universal: panel layout). | S1, S2, S3 start transactions. | The LC sends each member charging profiles whose purpose is TxProfile or TxDefaultProfile (each 2.x member a TxProfile for its transaction), every charging member gets a share above 0 W, and the sum of the effective limits stays within 22000 W past the reaction allowance. |
| 2 | Lowers the capacity to 11 kW through the same channel (EVtivity: a new ZoneConfig with an 11 kW root; Universal: the layout with an 11 kVA transformer). |  | The sum follows within the allowance: at or below 11000 W. |

**Validations**

- Effective limits by the runner composite schedule calculator, capped at 11 kW per member, sampled every 100 ms; reaction allowance IS-17 (3 zone cycles of 10 s).
- The run ends within its time budget (360 s in EVtivity mode, 360 s in Universal mode) plus 50 percent.

**Notes**

- Not judged: the first 30 s after each capacity change and session start (IS-17). A sum above the capacity in that time does not fail the case.
- Interpretation item: the literal purpose check, as TC_LC_G_01 step 2; not applied to OCPP 1.6 members (extension, see TC_LC_G_01).
- Window arithmetic: each judged window is 2 x the allowance (60 s).
- Every charging member gets a share above 0 W, as TC_LC_G_01. Basis, LC01.FR.020 (5.1.1, p. 27): "LC allocates this capacity among CSs as Tx(Default)Profiles."

## TC_LC_G_03 External constraints from an EMS

| Field | Value |
|---|---|
| Requirements | LC01.FR.020 (first alternative) (5.1.1, p. 27) |
| Purpose | A ChargingStationExternalConstraints profile an EMS sets on the LC is allocated among the members. |
| Station versions | 2.1 |
| Security profiles | 2 |
| EVtivity mode | Not applicable (IS-12): The controller has no EMS input; no ChargingStationExternalConstraints profile. Note: "When EMS sets a ChargingStationExternalConstraints on LC OR: When CSMS sets a ChargingStationMaxProfile on LC OR: When LC is configured with a maximum capacity: LC allocates this capacity among CSs as Tx(Default)Profiles. (LC01.FR.020, p. 27)" |
| Universal mode | Not applicable (IS-12): The controller has no EMS input; no ChargingStationExternalConstraints profile. Note: "When EMS sets a ChargingStationExternalConstraints on LC OR: When CSMS sets a ChargingStationMaxProfile on LC OR: When LC is configured with a maximum capacity: LC allocates this capacity among CSs as Tx(Default)Profiles. (LC01.FR.020, p. 27)" |

**Before**

- Configuration: None beyond the reusable state.
- Memory: An EMS input on the LC (IS-12).
- Reusable state: None.

**Scenario**

| Step | Expected result |
|---|---|
| 1 | Not applicable in both modes: the LC has no EMS input (IS-12). The three alternatives of LC01.FR.020 are joined by OR, so TC_LC_G_01 and TC_LC_G_02 cover the requirement. |

**Validations**

- The run ends within its time budget (1 s in EVtivity mode, 1 s in Universal mode) plus 50 percent.

## TC_LC_G_04 CSMS Tx(Default)Profile for a member

| Field | Value |
|---|---|
| Requirements | LC01.FR.030 (5.1.1, p. 27); LC.030 (4.1, p. 21); LC.040 (4.1, p. 22); LC03.FR.010 (5.3.1, p. 29) |
| Purpose | A CSMS Tx(Default)Profile for a member of a load balancing LC is not forwarded, and the LC keeps the power allocation of that member within it. A CSMS read of the profiles goes to the station and shows every profile it holds, those of the LC included (LC.030, LC.040), and the held one. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: Functions LocalLoadBalancing and a ZoneConfig with S1 under a 22 kW root. Step 6: a second controller with Functions Proxy (no zone). Universal mode: A panel layout with S1 under a 22 kVA transformer. Step 6: a second controller without a layout, Functions Proxy.
- Memory: RS-LB with member S1 charging (transaction T1).
- Reusable state: RS-EV, RS-UN, RS-ON, RS-LB

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | On /S1: SetChargingProfileRequest(evseId 1, TxProfile id 501, transactionId T1, 5000 W). |  | S1 never receives this request or a profile with id 501. The CSMS receives SetChargingProfileResponse(Accepted). |
| 2 |  |  | S1's effective limit from the LC's profiles stays at or below 5000 W for the rest of T1. |
| 3 | SetChargingProfileRequest(evseId 0, TxDefaultProfile id 502, 7000 W). | S1 ends T1 and starts T2. | Not forwarded, Accepted. S1's effective limit at or below 7000 W. |
| 4 | GetChargingProfilesRequest three times: without criteria, with chargingProfilePurpose TxDefaultProfile, and with ChargingStationMaxProfile (1.6: Not applicable). | S1 answers and reports the profiles it holds. | Each request forwarded to S1. The CSMS receives Accepted and every profile S1 reported, those of the LC included. The held profile 502 follows in the first two reads; the last report has tbc false. |
| 5 | ClearChargingProfileRequest(chargingProfileCriteria {chargingProfilePurpose TxDefaultProfile}) (1.6: chargingProfilePurpose TxDefaultProfile). |  | Forwarded to S1, answered Accepted (the LC's store removed it); S1's effective limit rises above 7000 W within the allowance. |
| 6 | Steps 1 and 3 against a controller with Functions Proxy. |  | Each SetChargingProfileRequest forwarded unaltered and its answer forwarded unaltered (LC03.FR.010). |

**Validations**

- Effective limits by the runner composite schedule calculator, capped at 11 kW, sampled every 100 ms; reaction allowance IS-17 (3 zone cycles of 10 s) after each change.
- The run ends within its time budget (600 s in EVtivity mode, 600 s in Universal mode) plus 50 percent.

**Notes**

- Interpretation item: the note defines no answer status and no later Clear or Get. Step 1 expects Accepted because the LC "SHALL ensure" adherence.
- Step 5: a later CSMS clear of that profile is forwarded and applied to the LC store, answered Accepted when the store removed it. The clear goes by criteria: docs/architecture.md (Deviations from the OCA note, LC.030) answers a clear that names a held id from the store without forwarding it (OCPP 2.1 K10.FR.03), so a clear by id would not test the forward.
- OCPP 1.6 extension: the same steps with the 1.6 messages (csChargingProfiles, connectorId).

## TC_LC_G_05 Safe minimum TxDefaultProfile

| Field | Value |
|---|---|
| Requirements | LC01.FR.040 (5.1.1, p. 27); IS-11 (implementation statement, p. -) |
| Purpose | Where the LC takes the MAY of LC01.FR.040, it sets a TxDefaultProfile on EVSE 0 at or below the declared safe minimum before any transaction. |
| Station versions | 2.1, 2.0.1 |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: Functions LocalLoadBalancing and a ZoneConfig with S1 under a 22 kW root. Universal mode: A panel layout with S1 under a 22 kVA transformer.
- Memory: RS-EV or RS-UN with load balancing (RS-LB) for S1; IS-11 supported (0 W on EVSE 0).
- Reusable state: RS-EV, RS-UN, RS-LB, RS-ON

**Scenario**

| Step | Charging Station | Expected result |
|---|---|---|
| 1 | S1 joins (connects and boots, RS-ON), no transaction. | Before any transaction the LC sends S1 SetChargingProfileRequest(evseId 0, TxDefaultProfile) whose limits are all at or below the safe minimum IS-11 declares (0 W, or 0 A). |

**Validations**

- The run ends within its time budget (300 s in EVtivity mode, 300 s in Universal mode) plus 50 percent.

**Notes**

- OCPP 1.6 members are not run: IS-11 and docs/architecture.md (Shares as Tx profiles) declare the safe minimum for OCPP 2.x members only, and the note covers 2.x.

## TC_LC_G_06 Allocation continues offline

| Field | Value |
|---|---|
| Requirements | LC01.FR.020 (5.1.1, p. 27); LC.110 (4.2, p. 25); Section 5.1 (5.1, p. 26) |
| Purpose | Local load balancing keeps allocating within the last budget while the CSMS is offline. |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity mode: As TC_LC_G_01: Functions LocalLoadBalancing, a ZoneConfig under a 33 kW root and the 22000 W budget profile on EVSE 0 of the own connection. Universal mode: As TC_LC_G_02: a panel layout under a 22 kVA transformer.
- Memory: RS-LB, members S1, S2, S3 with one 11 kW AC EVSE each, all connected (RS-ON).
- Reusable state: RS-EV, RS-UN, RS-ON, RS-LB, RS-OFF

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 |  | S1 and S2 start transactions (TC_LC_G_01 or TC_LC_G_02 step 2). | The sum of the effective limits within 22000 W past the reaction allowance. |
| 2 | Goes offline (RS-OFF refused). |  | The station sockets stay open (LC.110). |
| 3 |  | S3 starts a transaction. | The sum stays within the last budget (22000 W), and S3 gets profiles while the CSMS is away (a 2.x member a TxProfile for its transaction). |

**Validations**

- Effective limits by the runner composite schedule calculator, capped at 11 kW, sampled every 100 ms; reaction allowance IS-17 (3 zone cycles of 10 s).
- The run ends within its time budget (360 s in EVtivity mode, 360 s in Universal mode) plus 50 percent.

**Notes**

- Not judged: the first 30 s after each session start (IS-17). A sum above the budget in that time does not fail the case.
- The LC keeps the member sockets open offline (LC.110).
- OCPP 1.6 extension: the run stops Pending before the offline step, because the OCPP 1.6 offline behavior is not documented.

[G-load-balancing.md](https://github.com/EVtivity/evtivity-local-controller/blob/cdb5f1e5487127ed3a3fe6c11f4bfecafa477b71/docs/conformance/test-cases/G-load-balancing.md)
