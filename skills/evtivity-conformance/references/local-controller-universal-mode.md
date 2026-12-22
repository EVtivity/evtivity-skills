Generated from https://www.evtivity.com/docs/conformance/local-controller-universal-mode. Do not edit.

# Local Controller in Universal Mode

Test cases and release results of the EVtivity Local Controller in Universal mode.

## Overview

These are the test cases for the EVtivity Local Controller in Universal mode, where you set the controller up on its admin page and it works with any OCPP CSMS. See [Local Controller Conformance](https://www.evtivity.com/docs/conformance/local-controller-overview) for how the tests run and what each status means.

## Test Cases

No release has published results yet. The results appear here with the next release of the Local Controller.

### A - Own connection, device model and management

| Test ID | Name | Status |
|---|---|---|
| TC_LC_A_01 | Own connection with its own identity (IS-01: Configuration through the admin page, the separate channel the note allows (section 2, p. 3). Universal mode stays without an own connection.) | Not applicable |
| TC_LC_A_02 | Device model report shows a Local Controller (IS-01: Configuration through the admin page, the separate channel the note allows (section 2, p. 3). Universal mode stays without an own connection.) | Not applicable |
| TC_LC_A_03 | LocalController variables (IS-02: No own connection; the same settings are on the admin page.) | Not applicable |
| TC_LC_A_04 | Own BootNotification Rejected (IS-01: Configuration through the admin page, the separate channel the note allows (section 2, p. 3). Universal mode stays without an own connection.) | Not applicable |
| TC_LC_A_05 | Own BootNotification Pending (IS-01: Configuration through the admin page, the separate channel the note allows (section 2, p. 3). Universal mode stays without an own connection.) | Not applicable |
| TC_LC_A_06 | Active management: updates and credentials | Applies |
| TC_LC_A_07 | Protection of keys and stored secrets | Applies |
| TC_LC_A_08 | LCCertificate signing request (IS-15: No own connection: the station-facing certificate comes from the bootstrap file or the admin page, never from a SignCertificateRequest.) | Not applicable |
| TC_LC_A_09 | Smart charging reporting (IS-01: Configuration through the admin page, the separate channel the note allows (section 2, p. 3). Universal mode stays without an own connection.) | Not applicable |
| TC_LC_A_10 | Authorization Cache reporting (IS-01: Configuration through the admin page, the separate channel the note allows (section 2, p. 3). Universal mode stays without an own connection.) | Not applicable |
| TC_LC_A_11 | Local Authorization List reporting (IS-01: Configuration through the admin page, the separate channel the note allows (section 2, p. 3). Universal mode stays without an own connection.) | Not applicable |

### B - Station connection while the CSMS is online, and relay

| Test ID | Name | Status |
|---|---|---|
| TC_LC_B_01 | OCPP version selection | Applies |
| TC_LC_B_02 | Online admission accepted | Applies |
| TC_LC_B_03 | Online admission refused | Applies |
| TC_LC_B_04 | Credentials cache holds only a salted hash | Applies |
| TC_LC_B_05 | Credentials cache lifetime | Applies |
| TC_LC_B_06 | Cache filled only from presented and accepted credentials | Applies |
| TC_LC_B_07 | Station link lost | Applies |
| TC_LC_B_08 | Every request forwarded both ways | Applies |
| TC_LC_B_09 | Responses forwarded both ways, replies to the LC's own calls kept | Applies |

### C - Offline admission without cached credentials

| Test ID | Name | Status |
|---|---|---|
| TC_LC_C_01 | Unknown station refused while the CSMS is unavailable | Applies |
| TC_LC_C_02 | Unknown station accepted unverified | Applies |
| TC_LC_C_03 | CSMS available later and authenticates | Applies |
| TC_LC_C_04 | CSMS available later and does not authenticate | Applies |

### D - Cached credentials and security profile 3

| Test ID | Name | Status |
|---|---|---|
| TC_LC_D_01 | Cached credentials, LocalBootNotificationResponse Accepted | Applies |
| TC_LC_D_02 | Cached credentials, Pending | Applies |
| TC_LC_D_03 | Cached credentials, Rejected | Applies |
| TC_LC_D_04 | Profile 3 station with a valid client certificate | Applies |
| TC_LC_D_05 | Profile 3 relay with the LC client certificate | Applies |
| TC_LC_D_06 | Profile 3 boot while the CSMS is offline | Applies |
| TC_LC_D_07 | CSMS returns and rejects | Applies |
| TC_LC_D_08 | CSMS returns, trigger accepted, boot forwarded | Applies |
| TC_LC_D_09 | Trigger rejected, the LC boots on behalf of the station | Applies |
| TC_LC_D_10 | Boot on behalf answered Rejected or Pending | Applies |

### E - Offline

| Test ID | Name | Status |
|---|---|---|
| TC_LC_E_01 | Sockets stay open with load balancing | Applies |
| TC_LC_E_02 | Without load balancing the LC MAY close sockets | Applies |
| TC_LC_E_03 | Status and availability: only the latest kept | Applies |
| TC_LC_E_04 | TransactionEvent answered empty and stored | Applies |
| TC_LC_E_05 | Other NotifyEvents within OfflineQueuingSeverity | Applies |
| TC_LC_E_06 | Messages the LC handles locally | Applies |
| TC_LC_E_07 | Everything else is not answered | Applies |
| TC_LC_E_08 | Station replies to CSMS calls are not stored | Applies |
| TC_LC_E_09 | Store full: only droppable events dropped (IS-10: The MAY of LC.140 is not taken. At the store quota the controller protects the messages it has stored: it drops none, refuses new offline stations and closes the stations it answers locally, so they keep their own messages.) | Not applicable |
| TC_LC_E_10 | Availability sent after a long outage | Applies |

### F - Restoring the CSMS connection

| Test ID | Name | Status |
|---|---|---|
| TC_LC_F_01 | All stored messages sent | Applies |
| TC_LC_F_02 | TransactionEvent retried after a CALLERROR | Applies |
| TC_LC_F_03 | TransactionEvent retried after a timeout | Applies |
| TC_LC_F_04 | Other requests dropped after a timeout | Applies |
| TC_LC_F_05 | Queue survives a controller restart (extension) (Goes beyond the OCA document) | Applies |

### G - LC01 local load balancing

| Test ID | Name | Status |
|---|---|---|
| TC_LC_G_01 | CSMS ChargingStationMaxProfile on the LC (IS-01: Configuration through the admin page, the separate channel the note allows (section 2, p. 3). Universal mode stays without an own connection.) | Not applicable |
| TC_LC_G_02 | Configured maximum capacity | Applies |
| TC_LC_G_03 | External constraints from an EMS (IS-12: The controller has no EMS input; no ChargingStationExternalConstraints profile.) | Not applicable |
| TC_LC_G_04 | CSMS Tx(Default)Profile for a member | Applies |
| TC_LC_G_05 | Safe minimum TxDefaultProfile | Applies |
| TC_LC_G_06 | Allocation continues offline | Applies |

### H - LC02 local authorization

| Test ID | Name | Status |
|---|---|---|
| TC_LC_H_01 | Authorization Cache answers offline | Applies |
| TC_LC_H_02 | One cache for the cluster | Applies |
| TC_LC_H_03 | Authorization Cache while online | Applies |
| TC_LC_H_04 | Local Authorization List offline (IS-05: No SendLocalList can reach the controller without an own connection.) | Not applicable |
| TC_LC_H_05 | Local Authorization List online (IS-05: No SendLocalList can reach the controller without an own connection.) | Not applicable |
| TC_LC_H_06 | SendLocalList and GetLocalListVersion (IS-05: No SendLocalList can reach the controller without an own connection.) | Not applicable |

### I - LC03 Proxy

| Test ID | Name | Status |
|---|---|---|
| TC_LC_I_01 | Proxy: CSMS messages unaltered | Applies |
| TC_LC_I_02 | Proxy: station messages unaltered | Applies |
| TC_LC_I_03 | Proxy never combined | Applies |
