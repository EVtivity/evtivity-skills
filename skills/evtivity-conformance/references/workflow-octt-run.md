# Run the OCTT conformance runner

Part of the evtivity-conformance skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/run-tests.md`, `references/conformance-testing.md`.

- Check the CSMS or the simulator quickly, no source checkout: dashboard or API (`sutType` `csms` or `cs`).
- TLS reconnect steps, one module or selected tests: command line from a CSMS checkout.

Dashboard: **Settings**, **Conformance** tab. In **System Under Test** choose **CSMS** or **Charging Station Simulator**, then **OCPP 2.1**, **OCPP 2.0.1**, **OCPP 1.6** or **Run All Tests**, click **Run Tests**. Click a run for the per-module breakdown and each step's expected and actual result.

```bash
RUN=$(curl -s "${H[@]}" "$EVTIVITY_API/v1/octt/runs" -d '{"ocppVersion":"ocpp2.1","sutType":"csms"}' | jq -r .id)
curl -s "${H[@]}" "$EVTIVITY_API/v1/octt/runs?limit=5" | jq '.data[] | {id, status, totalTests, passed, failed, skipped, errors, notApplicable}'
curl -s "${H[@]}" "$EVTIVITY_API/v1/octt/runs/$RUN/summary"
curl -s "${H[@]}" "$EVTIVITY_API/v1/octt/runs/$RUN?status=failed" | jq '.results[] | {testId, module, error, steps}'
```

- `ocppVersion`: `ocpp2.1`, `ocpp2.0.1`, `ocpp1.6` or `all`, for either `sutType`. A `cs` run tests the Charging Station Simulator with the charging station cases and needs no running CSMS. Run `status`: `pending`, `running`, `completed`, `failed`. Test `status` filter: `passed`, `failed`, `skipped`, `error`, `notApplicable`.
- The worker runs the job. If runs stay `pending`, check the worker.
- Dashboard and API runs have no TLS server URL, so TLS reconnect steps report skipped. The OCSP tests run when the worker has `OCTT_OCSP_RESPONDER_URL`, else they are skipped.

Command line (from the CSMS repository root, OCPP server, API and database running):

```bash
npm run octt:2.1                     # CSMS suite, OCPP 2.1
npm run octt:1.6                     # CSMS suite, OCPP 1.6
npx tsx packages/octt/src/cli.ts --server ws://localhost:7103 --version ocpp2.1 --module E-transactions
npx tsc -b packages/css && npm run octt:cs:2.1   # charging station suite against the simulator
```

| Status | Meaning | What to check |
|---|---|---|
| Passed | Every step got the expected result | Nothing |
| Failed | A step got another result | Expected vs actual. Under 1 second usually means a wrong field value or status |
| Error | Could not finish (connection, timeout) | About 10 seconds: a message never arrived. 30 seconds or more: timer, power cycle or offline queue behavior |
| Skipped | Applies but could not run here | Missing TLS server URL or OCSP responder |
| Not applicable | Excluded by PICS or a missing feature | Not run, not counted as passed |

Compare a run with the published results of the release: the totals, the per-module tables and every test case are in `references/csms-ocpp21.md`, `references/csms-ocpp201.md`, `references/csms-ocpp16.md`, `references/charging-station-ocpp21.md`, `references/charging-station-ocpp201.md` and `references/charging-station-ocpp16.md`, with the run date. The OCPP 2.0.1 CSMS reference also counts the results per certification profile. How results are counted: `references/overview.md`. A charging station test reported not applicable is expected when the simulator's PICS excludes it: the charging station references give the PICS item and reason for each. After a fix, re-run the affected module, then the full suite.
