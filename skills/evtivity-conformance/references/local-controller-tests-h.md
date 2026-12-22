Generated from https://www.evtivity.com/docs/conformance/local-controller-tests-h. Do not edit.

# Local Authorization Tests (H)

The steps and expected results of the Local Controller test cases in module H, Local Authorization.

These are the test cases of module H. See [Read a Test Case](https://www.evtivity.com/docs/conformance/local-controller-overview#read-a-test-case) for the short names. The results are on the [EVtivity Mode](https://www.evtivity.com/docs/conformance/local-controller-evtivity-mode) and [Universal Mode](https://www.evtivity.com/docs/conformance/local-controller-universal-mode) pages.

## TC_LC_H_01 Authorization Cache answers offline

| Field | Value |
|---|---|
| Requirements | LC02.FR.030 (5.2.1, p. 28); LC.124 (4.2, p. 25); LC.125 (4.2, p. 25) |
| Purpose | With an Authorization Cache, the LC answers AuthorizeRequest from the cache while the CSMS is offline, as described in use case C12 (LC02.FR.030, LC.124), and never accepts an unknown token (answered per IS-14 or not answered, LC.124, LC.125). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions AuthorizationCache, OfflineTxForUnknownIdEnabled false (an unknown token is then not accepted). EVtivity: SetVariables. Universal: the admin page Offline form. Step 3: Functions Proxy.
- Memory: RS-EV or RS-UN with member S1 known to the CSMS with password pwA.
- Reusable state: RS-EV, RS-UN, RS-ON, RS-OFF(refused)

**Scenario**

| Step | CSMS | Local Controller | Charging Station | Expected result |
|---|---|---|---|---|
| 1 | A: Accepted with cacheExpiryDateTime (1.6: expiryDate) in one hour. B: Blocked. C: Accepted with cacheExpiryDateTime 5 s ahead. |  | Online (RS-ON): sends AuthorizeRequest for tokens A, B and C. | Each request and each answer is forwarded unchanged. |
| 2 | Goes offline (RS-OFF refused). |  | Sends AuthorizeRequest for A, B, C (after C expired) and D (never seen). | A answered Accepted by the LC, B answered Blocked, C not answered Accepted, D answered per IS-14 without accepting it (Unknown) or not answered (LC.125). |
| 3 |  | Functions set to Proxy (EVtivity: with the CSMS back online, then offline again; Universal: on the admin page). | With the CSMS offline, S1 (kept open or reconnected) sends AuthorizeRequest for A, B, C and D. | No answer: Proxy has no list and no cache (LC.125). S1 stays connected. |

**Validations**

- The run ends within its time budget (260 s in EVtivity mode, 260 s in Universal mode) plus 50 percent.

**Notes**

- A local answer expected from the cache or list is probed once a second for up to 5 s: the LC stores the entry asynchronously after it relayed the CSMS answer (like the credentials cache write, lab.connectWithin). A probe that accepts a refused token fails at once.
- No-answer window: 3000 ms per token, sent right after an answered one on the same socket (the LC answers local calls in milliseconds).
- C expires 5 s after the CSMS answered; the offline probe for C is sent 1 s after that expiry.
- OCPP 1.6 (extension): step 1 runs; the run stops before the first offline step, because the OCPP 1.6 offline behavior is not documented.

## TC_LC_H_02 One cache for the cluster

| Field | Value |
|---|---|
| Requirements | LC02.FR.030 (5.2.1, p. 28); 5.2 (5.2, p. 27 to 28) |
| Purpose | The Authorization Cache of the LC serves the whole cluster: a token accepted through one station is valid at every other station while the CSMS is offline (section 5.2, LC02.FR.030). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions AuthorizationCache. EVtivity: SetVariables. Universal: the admin page Offline form.
- Memory: RS-EV or RS-UN with members S1 and S2 known to the CSMS with password pwA.
- Reusable state: RS-EV, RS-UN, RS-ON, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Answers Accepted with cacheExpiryDateTime in one hour. | S1 (OCPP 2.1) and S2 (the run version) reach RS-ON. S1 sends AuthorizeRequest(A). | Forwarded both ways unchanged. |
| 2 | Goes offline (RS-OFF refused). | S2 sends AuthorizeRequest(A). | The LC answers Accepted. |

**Validations**

- The run ends within its time budget (150 s in EVtivity mode, 150 s in Universal mode) plus 50 percent.

**Notes**

- A local answer expected from the cache or list is probed once a second for up to 5 s: the LC stores the entry asynchronously after it relayed the CSMS answer (like the credentials cache write, lab.connectWithin). A probe that accepts a refused token fails at once.
- S1 is a 2.1 station in every run, so the 1.6 extension run covers a token accepted through a 2.x station and then presented at a 1.6 station. That run stops before its offline step, because the OCPP 1.6 offline behavior is not documented.

## TC_LC_H_03 Authorization Cache while online

| Field | Value |
|---|---|
| Requirements | LC02.FR.030 (5.2.1, p. 28); OCPP 2.1 C12.FR.05 (C12, p. OCPP 2.1 Part 2) |
| Purpose | While the CSMS is online, a cached non-Accepted token is forwarded to the CSMS and the cache follows the new answer (C12.FR.05); a cached Accepted token may be answered locally or forwarded (IS-16). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions AuthorizationCache. EVtivity: SetVariables. Universal: the admin page Offline form.
- Memory: RS-EV or RS-UN with member S1 known to the CSMS with password pwA.
- Reusable state: RS-EV, RS-UN, RS-ON, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Answers the first Blocked (B cached as Blocked), the second Accepted with cacheExpiryDateTime in one hour. | Online: AuthorizeRequest(B), then AuthorizeRequest(B) again. | The second request is forwarded to the CSMS (C12.FR.05) and its Accepted answer is forwarded to S1. |
| 2 | Answers Accepted with cacheExpiryDateTime in one hour (A cached as Accepted). | Online: AuthorizeRequest(A), then AuthorizeRequest(A) again. | Per IS-16, the second request is either answered Accepted by the LC or forwarded with the CSMS answer forwarded. Both pass; the path is recorded. |
| 3 | Goes offline (RS-OFF refused). | AuthorizeRequest(B). | The LC answers Accepted: the cache took the online answer of step 1. |

**Validations**

- The run ends within its time budget (150 s in EVtivity mode, 150 s in Universal mode) plus 50 percent.

**Notes**

- A local answer expected from the cache or list is probed once a second for up to 5 s: the LC stores the entry asynchronously after it relayed the CSMS answer (like the credentials cache write, lab.connectWithin). A probe that accepts a refused token fails at once.
- The offline check of B runs last (step 3) so the online steps come first and the 1.6 run (extension) stops only before it, because the OCPP 1.6 offline behavior is not documented.

## TC_LC_H_04 Local Authorization List offline

| Field | Value |
|---|---|
| Requirements | LC02.FR.120 (5.2.1, p. 28); LC.124 (4.2, p. 25); OCPP 2.1 C13.FR.01 (Part 2 C13, p. 117) |
| Purpose | With a Local Authorization List, the LC answers AuthorizeRequest from the list while the CSMS is offline, as described in use case C13 (LC02.FR.120, LC.124); a token not on the list is never accepted (answered per IS-14 or not answered, LC.125). With an Authorization Cache active too, the list has priority (C13.FR.01). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Not applicable (IS-05): No SendLocalList can reach the controller without an own connection. Note: "When LC receives an AuthorizeRequest from CS AND LC has a Local Authorization List: LC SHALL respond with an AuthorizeResponse with idTokenInfo based on local Authorization List as described in use cases C13, C14. (LC02.FR.120, p. 28)" |

**Before**

- Configuration: Functions AuthorizationCache,LocalAuthorizationList, OfflineTxForUnknownIdEnabled false (SetVariables). The CSMS sends SendLocalListRequest(versionNumber 1, updateType Full, list: A Accepted, B Blocked, E Expired) on the own connection.
- Memory: RS-EV with member S1 known to the CSMS with password pwA.
- Reusable state: RS-EV, RS-ON, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Answers AuthorizeRequest for A Blocked, for B and C Accepted. Then SendLocalListRequest(1, Full, A Accepted, B Blocked, E Expired) on the own connection. | S1 reaches RS-ON and sends AuthorizeRequest for A, B and C. | The answers are forwarded, so the cache holds A Blocked, B Accepted and C Accepted. SendLocalListResponse Accepted. |
| 2 | Goes offline (RS-OFF refused). | Sends AuthorizeRequest for C, A, B, E and D. | C answered Accepted (from the cache), A Accepted, B Blocked, E Expired (from the list, against the cache for A and B); D answered per IS-14 without accepting it (Unknown) or not answered (LC.125). |

**Validations**

- The run ends within its time budget (150 s in EVtivity mode, 150 s in Universal mode) plus 50 percent.

**Notes**

- A local answer expected from the cache or list is probed once a second for up to 5 s: the LC stores the entry asynchronously after it relayed the CSMS answer (like the credentials cache write, lab.connectWithin). A probe that accepts a refused token fails at once.
- No-answer window: 3000 ms for D, sent after an answered token.
- OCPP 1.6 (extension): step 1 runs; the run stops before the offline step, because the OCPP 1.6 offline behavior is not documented.

## TC_LC_H_05 Local Authorization List online

| Field | Value |
|---|---|
| Requirements | LC02.FR.120 (5.2.1, p. 28); OCPP 2.1 C14 (C14, p. OCPP 2.1 Part 2) |
| Purpose | While the CSMS is online, a listed non-Accepted token is forwarded to the CSMS; a listed Accepted token may be answered locally or forwarded (IS-16, use case C14). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Not applicable (IS-05): No SendLocalList can reach the controller without an own connection. Note: "When LC receives an AuthorizeRequest from CS AND LC has a Local Authorization List: LC SHALL respond with an AuthorizeResponse with idTokenInfo based on local Authorization List as described in use cases C13, C14. (LC02.FR.120, p. 28)" |

**Before**

- Configuration: Functions LocalAuthorizationList (SetVariables). SendLocalListRequest(1, Full, A Accepted, B Blocked) on the own connection.
- Memory: RS-EV with member S1 known to the CSMS with password pwA.
- Reusable state: RS-EV, RS-ON

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Answers Accepted. | Online: AuthorizeRequest(B) (listed Blocked). | Forwarded to the CSMS; the answer is forwarded to S1. |
| 2 | Answers Accepted. | Online: AuthorizeRequest(A) (listed Accepted). | Per IS-16, either answered Accepted by the LC or forwarded with the CSMS answer forwarded. Both pass; the path is recorded. |

**Validations**

- The run ends within its time budget (130 s in EVtivity mode, 130 s in Universal mode) plus 50 percent.

## TC_LC_H_06 SendLocalList and GetLocalListVersion

| Field | Value |
|---|---|
| Requirements | LC02.FR.130 (5.2.1, p. 28); OCPP 2.1 D01, D02 (D01, D02, p. OCPP 2.1 Part 2) |
| Purpose | The LC updates its Local Authorization List from SendLocalListRequest on its own connection and answers (LC02.FR.130, D01), reports its version (D02), and forwards a SendLocalListRequest addressed to a station (LC.030). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Not applicable (IS-05): No SendLocalList can reach the controller without an own connection. Note: "When LC receives an AuthorizeRequest from CS AND LC has a Local Authorization List: LC SHALL respond with an AuthorizeResponse with idTokenInfo based on local Authorization List as described in use cases C13, C14. (LC02.FR.120, p. 28)" |

**Before**

- Configuration: Functions LocalAuthorizationList, OfflineTxForUnknownIdEnabled false (SetVariables).
- Memory: RS-EV with member S1 known to the CSMS with password pwA.
- Reusable state: RS-EV, RS-ON, RS-OFF(refused)

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | SendLocalListRequest(versionNumber 1, Full, A and B Accepted) on the own connection; then GetLocalListVersionRequest. |  | SendLocalListResponse Accepted; GetLocalListVersionResponse versionNumber 1. |
| 2 | SendLocalListRequest(versionNumber 2, Differential, add C Accepted, remove B); GetLocalListVersionRequest; then goes offline. | Offline: AuthorizeRequest for A, C and B. | Accepted, version 2; offline A and C answered Accepted (listed), B unknown: answered per IS-14 without accepting it, or not answered (LC.125). |
| 3 | Back online: SendLocalListRequest(versionNumber 1, Differential, add D). |  | SendLocalListResponse VersionMismatch; GetLocalListVersion still 2 (list unchanged). |
| 4 | SendLocalListRequest(versionNumber 3, Full, empty list). |  | Accepted; GetLocalListVersion 3. |
| 5 | SendLocalListRequest on /S1 (the station's own list, with A Accepted). |  | Forwarded to S1 unaltered (LC.030); the answer of S1 reaches the CSMS. |
| 6 | Goes offline. | AuthorizeRequest for A and C. | Neither is accepted (answered per IS-14 without accepting, or not answered): the list is empty after step 4, and step 5's station list did not change the LC's list. |

**Validations**

- The run ends within its time budget (360 s in EVtivity mode, 360 s in Universal mode) plus 50 percent.

**Notes**

- A local answer expected from the cache or list is probed once a second for up to 5 s: the LC stores the entry asynchronously after it relayed the CSMS answer (like the credentials cache write, lab.connectWithin). A probe that accepts a refused token fails at once.
- Step 6 is the offline check of step 4 ("list empty"); it runs after step 5 so one more offline phase also shows the forwarded station list did not reach the LC list.
- Step 3 checks "list unchanged" through the version: the list content after step 3 is checked offline only at step 6 (after step 4 replaced it).
- No-answer window: 3000 ms per token. The own connection returns within 120 s after a short outage (reconnect backoff).
- OCPP 1.6 (extension): step 1 runs; the run stops before the first offline step, because the OCPP 1.6 offline behavior is not documented.

[H-local-authorization.md](https://github.com/EVtivity/evtivity-local-controller/blob/cdb5f1e5487127ed3a3fe6c11f4bfecafa477b71/docs/conformance/test-cases/H-local-authorization.md)
