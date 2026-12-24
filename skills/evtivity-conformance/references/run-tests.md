Generated from https://www.evtivity.com/docs/conformance/run-tests. Do not edit.

# Run the Conformance Tests

Run the OCTT test cases against your own CSMS or the simulator, from the dashboard or the command line.

You can run the OCTT test cases from the dashboard or from the command line. The command line gives the full CSMS run, with the TLS steps.

## Before You Start

- You have a development or test deployment.
- For the dashboard: you have the permissions `settings.conformance:read` and `conformance:write`, and your access is not limited to certain sites.
- For the command line: you have a checkout of the CSMS repository and ran `npm install` in it.

> **Warning:**
>
> Run conformance tests against a development or test deployment. The runner writes test stations, tokens, and settings to the CSMS database while it runs.

## Run Tests from the Dashboard

1. Open **Settings** in the CSMS sidebar and select the **Conformance** tab.
2. In **System Under Test**, choose **CSMS** or **Charging Station Simulator**.
3. Choose **OCPP 2.1**, **OCPP 2.0.1**, **OCPP 1.6**, or **Run All Tests**.
4. Click **Run Tests**, read the warning and confirm. The worker runs the suite and the run list updates in real time.
5. Click a run to see the per-module breakdown and the expected and actual result of every step.

![Conformance tab in Settings with the test choices and the list of runs](https://www.evtivity.com/screenshots/csms/conformance.png)

The dashboard runs the CSMS suites without a TLS server URL. Tests that need one report the affected steps as skipped. The OCSP tests run while `OCTT_OCSP_RESPONDER_URL` is set on the worker, as in Docker Compose. Use the command line for a full CSMS run. A charging station run needs no running CSMS: the worker starts its own test servers and simulator stations. See [Conformance Testing](https://www.evtivity.com/docs/csms/conformance-testing) for the dashboard pages.

## Run CSMS Tests from the Command Line

Run these commands from the CSMS repository root, after `npm install`. The runner needs the OCPP server, API, and database running. The `npm run` commands read `DATABASE_URL` from `.env`. The `npx` commands read it from your shell, and use port 5433 without it.

```bash
# All CSMS tests, every version
npm run octt

# One version
npm run octt:2.1
npm run octt:1.6
npm run octt -- --version ocpp2.0.1

# One module
npx tsx packages/octt/src/cli.ts --server ws://localhost:7103 --version ocpp2.1 --module E-transactions

# Full OCPP 2.1 run with the TLS and OCSP steps
npx tsx packages/octt/src/cli.ts --server ws://localhost:7103 --version ocpp2.1 \
  --tls-server wss://localhost:8443 \
  --ocsp-responder http://host.docker.internal:8090/ocsp
```

| Flag | Default | Purpose |
|------|---------|---------|
| `--server` | `ws://localhost:7103` | OCPP WebSocket URL of the CSMS |
| `--tls-server` | none | `wss://` URL of the CSMS TLS listener. Tests that reconnect over TLS (security profile upgrades, TC_A_19_CSMS) need it. Without it those steps are skipped. |
| `--ocsp-responder` | none | URL of a test OCSP responder the runner starts, for example `http://host.docker.internal:8090/ocsp`. The OCPP server must reach it. Contract certificate and OCSP tests (TC_C_50 to TC_C_52, TC_M_24) need it. Without it they are skipped. |
| `--version` | all | `ocpp2.1`, `ocpp2.0.1` or `ocpp1.6` |
| `--module` | all | One module, for example `B-provisioning` (2.1) or `core` (1.6) |
| `--concurrency` | `10` | Number of tests that run in parallel |
| `--api-url` | `http://localhost:7102` | REST API URL used to trigger CSMS-initiated commands |
| `--password` | none | Basic Auth password for the test stations |

The runner starts the OCSP responder on your machine. For the run, it allows the responder's host in the CSMS setting `pnc.ocsp.allowedPrivateHosts` and installs a test MO root certificate. It undoes both at the end. With Docker Engine on Linux, containers do not know the name `host.docker.internal`. Use the gateway address of the Docker network instead, for example `http://172.19.0.1:8090/ocsp`. This command prints the address:

```bash
docker network inspect evtivity_default -f '{{(index .IPAM.Config 0).Gateway}}'
```

## Run Charging Station Tests from the Command Line

The charging station runner starts its own test servers and Charging Station Simulator instances. It needs the database but not a running CSMS. It uses the built simulator package, so build it after you change the simulator.

```bash
# Build the simulator
npx tsc -b packages/css

# All charging station tests, every version
npm run octt:cs

# One version
npm run octt:cs:2.1
npm run octt:cs:1.6
npx tsx packages/octt/src/cs-cli.ts --version ocpp2.0.1

# One module
npx tsx packages/octt/src/cs-cli.ts --version ocpp2.1 --module E-transactions

# Selected test cases
npx tsx packages/octt/src/cs-cli.ts --version ocpp2.1 --test-ids TC_E_01_CS,TC_E_02_CS
```

| Flag | Default | Purpose |
|------|---------|---------|
| `--version` | all | `ocpp2.1`, `ocpp2.0.1` or `ocpp1.6` |
| `--module` | all | One module, for example `K-smart-charging` (2.1 and 2.0.1) or `21-reservation` (1.6) |
| `--test-ids` | all | Comma-separated test case IDs |
| `--concurrency` | `3` | Number of tests that run in parallel |

The output prints one line per test: `[PASS]`, `[FAIL]`, `[SKIP]`, `[ERR ]`, or `[N/A ]` with the PICS reason. The summary adds a `Not applicable (PICS)` count.

## Test Isolation

- Each CSMS test gets its own test station and its own ID tokens (valid, blocked, expired, prepaid, and others). Tests that run in parallel never share a token.
- After each test, the runner stops any transaction the test left open, as the OCTT test procedure requires.
- When the run ends, the runner deletes its test stations, test driver, tokens, and temporary API key, and restores the settings it changed.
- Each charging station test gets its own test server on an ephemeral port on `127.0.0.1`, so parallel tests never collide.

## Next Steps

- [Conformance Testing](https://www.evtivity.com/docs/csms/conformance-testing): read a run and its results in the dashboard
- [OCPP Conformance Testing](https://www.evtivity.com/docs/conformance/overview): what each status means and the results of the latest version
