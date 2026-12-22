Generated from https://www.evtivity.com/docs/conformance/local-controller-tests-i. Do not edit.

# Proxy Tests (I)

The steps and expected results of the Local Controller test cases in module I, Proxy.

These are the test cases of module I. See [Read a Test Case](https://www.evtivity.com/docs/conformance/local-controller-overview#read-a-test-case) for the short names. The results are on the [EVtivity Mode](https://www.evtivity.com/docs/conformance/local-controller-evtivity-mode) and [Universal Mode](https://www.evtivity.com/docs/conformance/local-controller-universal-mode) pages.

## TC_LC_I_01 Proxy: CSMS messages unaltered

| Field | Value |
|---|---|
| Requirements | LC03.FR.010 (5.3.1, p. 29); 5.3 (5.3, p. 29) |
| Purpose | With Functions Proxy the LC passes every message from the CSMS to the station without any alteration (LC03.FR.010), "as-is, without inspection or alteration" (section 5.3). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions Proxy (EVtivity: SetVariables; Universal: the admin page Offline form).
- Memory: RS-EV or RS-UN with member S1 known to the CSMS with password pwA.
- Reusable state: RS-EV, RS-UN, RS-ON

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 | Sends on /S1 every CSMS to CS request action of the version twice (minimal, and every optional field with each string at its maximum length) as raw frames of unusual valid JSON: extra whitespace and line breaks, keys in reverse order, the first character of each string as a \u escape, integers written 6.0 and 6e0. |  | S1 receives byte-identical frames with the same message ids. |
| 2 | Answers each with a raw frame of unusual valid JSON: CALLRESULT for every other request, CALLERROR GenericError with an escaped description and details for the rest. | Sends every CS to CSMS request action of the version (minimal). | S1 receives byte-identical CALLRESULT and CALLERROR frames. |
| 3 | Sends a request with an action the version does not define (ConformanceUnknownAction) and a ResetRequest with a schema-invalid payload, both marked outside the schema. |  | S1 receives both byte-identical ("without inspection", p. 29). |
| 4 |  |  | Over the case: S1 receives no request the CSMS did not send, except the connection-process calls the note defines (TriggerMessageRequest(BootNotification), LC.066, LC.095, LC.099). |

**Validations**

- The run ends within its time budget (200 s in EVtivity mode, 200 s in Universal mode) plus 50 percent.

**Notes**

- Each call waits for its reply before the next one is sent (OCPP-J 4.1.1); the bound per frame is 15 s.
- The step 3 frames are recorded as outside the schema on the CSMS and the station endpoints, like OCTT outsideSchema; S1 answers the unknown action with CALLERROR NotImplemented.

## TC_LC_I_02 Proxy: station messages unaltered

| Field | Value |
|---|---|
| Requirements | LC03.FR.020 (5.3.1, p. 29) |
| Purpose | With Functions Proxy the LC passes every message from the station to the CSMS without any alteration (LC03.FR.020). |
| Station versions | 2.1, 2.0.1, 1.6 (extension) |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: Functions Proxy (EVtivity: SetVariables; Universal: the admin page Offline form).
- Memory: RS-EV or RS-UN with member S1 known to the CSMS with password pwA.
- Reusable state: RS-EV, RS-UN, RS-ON

**Scenario**

| Step | CSMS | Charging Station | Expected result |
|---|---|---|---|
| 1 |  | Sends every CS to CSMS request action of the version twice (minimal, and every optional field with each string at its maximum length) as raw frames of unusual valid JSON (extra whitespace, keys in reverse order, \u escapes, integers written 6.0 and 6e0); on 2.1 also the SEND NotifyPeriodicEventStream. | The CSMS receives byte-identical frames with the same message ids. |
| 2 | Sends every CSMS to CS request action of the version (minimal) on /S1. | Answers each with a raw frame of unusual valid JSON: CALLRESULT for every other request, CALLERROR GenericError with an escaped description and details for the rest. | The CSMS receives byte-identical CALLRESULT and CALLERROR frames. |
| 3 |  | Sends a request with an action the version does not define (ConformanceUnknownAction) and a HeartbeatRequest with a schema-invalid payload, both marked outside the schema. | The CSMS receives both byte-identical ("without inspection", p. 29). |
| 4 |  |  | Over the case: the CSMS receives on /S1 no request S1 did not send. |

**Validations**

- The run ends within its time budget (200 s in EVtivity mode, 200 s in Universal mode) plus 50 percent.

**Notes**

- Each call waits for its reply before the next one is sent; the bound per frame is 15 s.
- The step 3 frames are recorded as outside the schema on both endpoints; the CSMS answers the unknown action with CALLERROR NotImplemented.

## TC_LC_I_03 Proxy never combined

| Field | Value |
|---|---|
| Requirements | LC03.FR.030 (5.3.1, p. 29); LocalController.Functions (7, p. 33) |
| Purpose | The value "Proxy" of LocalController.Functions is never used together with any other function (LC03.FR.030). |
| Station versions | 2.1 |
| Security profiles | 2 |
| EVtivity mode | Applies |
| Universal mode | Applies |

**Before**

- Configuration: EVtivity: SetVariables and GetBaseReport on the own connection. Universal: the admin page Offline form and Panel Layout page.
- Memory: RS-EV or RS-UN with member S1.
- Reusable state: RS-EV, RS-UN

**Scenario**

| Step | CSMS | Expected result |
|---|---|---|
| 1 | EVtivity: SetVariablesRequest LocalController.Functions = "Proxy,AuthorizationCache". Universal: the same value posted on the admin page Offline form. | EVtivity: Rejected, value unchanged. Universal: refused with a field error, value unchanged. |
| 2 | Functions "Proxy" (SetVariables or the admin page). | Accepted (EVtivity) or stored without a problem (Universal); the value reads Proxy. |
| 3 | Universal: a panel layout with S1 is stored on the admin page while Functions is Proxy. | Functions holds LocalLoadBalancing and no longer Proxy (never both). |
| 4 | EVtivity: GetBaseReportRequest(FullInventory) after step 1 and after step 2 (the TC_LC_A_02 report). | The Actual value of LocalController.Functions in the NotifyReportRequests never combines Proxy with another function. |

**Validations**

- The run ends within its time budget (150 s in EVtivity mode, 150 s in Universal mode) plus 50 percent.

**Notes**

- Step 3 is Universal only (EVtivity sets LocalLoadBalancing through SetVariables like any other value, covered by step 1 and 2). Step 4 is EVtivity only (Universal has no device model report, IS-02); in Universal step 4 reads the Offline page value after every step instead.
- Step 4 checks the reports this case requests itself. TC_LC_A_02 and TC_LC_A_03 own the other reports.
- Versions: one run, the function setting does not depend on the station version.

[I-proxy.md](https://github.com/EVtivity/evtivity-local-controller/blob/cdb5f1e5487127ed3a3fe6c11f4bfecafa477b71/docs/conformance/test-cases/I-proxy.md)
