Generated from https://www.evtivity.com/docs/conformance/local-controller-overview. Do not edit.

# Local Controller Conformance

How EVtivity tests its Local Controller against the Open Charge Alliance document Local Controllers in OCPP 2.x, in EVtivity mode and in Universal mode.

## Overview

The Open Charge Alliance (OCA) publishes the application note **Local Controllers in OCPP 2.x**. Version 1.0 is dated December 1, 2026. It describes how a Local Controller sits between a CSMS and the charging stations of a site: how it connects, how it checks stations, what it does while the CSMS is unreachable, and how it shares power, authorizes RFID cards and relays messages. Its requirements have ids such as `LC.060` and `LC01.FR.020`.

The OCA publishes no test cases for Local Controllers. EVtivity wrote its own suite for the note, in the style of the OCTT. It tests the EVtivity Local Controller in [both modes](https://www.evtivity.com/docs/csms/local-controller-how-it-works#two-modes):

Results of release v0.1.55, run on 2026-12-23.

| Mode | Total | Not applicable | Passed | Pending | Failed |
|---|---|---|---|---|---|
| EVtivity mode | 63 | 1 | 62 | 0 | 0 |
| Universal mode | 63 | 15 | 48 | 0 | 0 |

> **Note:**
>
> EVtivity wrote this suite and runs it itself. It is a self-run conformance check, not an Open Charge Alliance certification.

In Universal mode, the controller has no connection of its own to the CSMS. The note recommends one (LC.010) but does not require it, and it allows managing the controller another way (LC.017). The OCA Security Operations Guide is stricter: a controller without a connection to a central system should not be used (SEC-0232). If you use Universal mode, give your team secure remote access to the admin page and install updates regularly. See [Local Controller Site Security](https://www.evtivity.com/docs/csms/local-controller-site-security).

## How It Tests

The suite starts the container image of the controller. It plays the CSMS and the charging stations around it. It reaches the controller only the way an operator or the network can: the station port, the connections to the CSMS, the admin page, the mounted folders and the container commands. It reads no internal state of the controller.

Two checks apply to every test case:

- Each message in both directions must match the strict OCPP JSON schema of its version. An extra field or a missing field fails the test case.
- A message the controller forwards must keep its action and content.

The suite runs for each controller release, on Intel or AMD (amd64) and on ARM (arm64), before the release gets its tags. A case runs once for each OCPP version of the stations it names. The published status is the worst of its runs.

The note covers OCPP 2.0.1 and 2.1 stations. Runs with OCPP 1.6 stations go beyond the note. They have their own column and do not count in the totals.

## Statuses

| Status | Meaning |
|---|---|
| Passed | Every step checked a real condition and got the expected result. |
| Not applicable | The test case does not apply in this mode, or the requirement is a duty of the station or the CSMS. It is not run and does not count as passed. |
| Partly met | Only for a requirement: all its test cases passed, but the controller meets it only in part. The [Requirements](https://www.evtivity.com/docs/conformance/local-controller-requirements#partly-met) page gives the reason. |
| Pending | The test case applies but did not run, or a step cannot run from outside the controller. |
| Failed | A step got another result, a message broke its schema, or the case ran too long or could not finish. |

A test case is not applicable only for a stated reason. The **implementation statement** lists what each mode supports, as items such as `IS-01`. It works like the PICS of the OCTT. For example, the controller in Universal mode has no connection of its own to the CSMS (`IS-01`), because the note allows the setup through another channel, the admin page.

## Read a Test Case

The [test cases](https://www.evtivity.com/docs/conformance/local-controller-tests-a) are in nine modules, A to I. Each one names its requirements with the section and page of the note, the start state, the steps and the expected results. The test cases are in English. They use these short names:

| Name | Meaning |
|---|---|
| LC | The Local Controller |
| S1, S2, S3 | The charging stations the suite plays |
| RS-EV, RS-UN | The controller is set up and running in EVtivity mode or in Universal mode |
| RS-ON | A station is connected, and its boot message reached the CSMS |
| RS-CACHED | A station connected once, so the controller keeps its credentials, and then disconnected |
| RS-OFF | The CSMS is unreachable: it refuses connections, stays silent or has no TLS server |
| RS-LB | Local power sharing is on |

## Results

- [EVtivity Mode](https://www.evtivity.com/docs/conformance/local-controller-evtivity-mode): every test case and its result in EVtivity mode.
- [Universal Mode](https://www.evtivity.com/docs/conformance/local-controller-universal-mode): every test case and its result in Universal mode.
- [Requirements](https://www.evtivity.com/docs/conformance/local-controller-requirements): every numbered requirement and variable of the note with the test cases that cover it, the reasons for **Partly met**, and the implementation statement.

This site shows only the results of a published release. The GitHub release of the controller holds the full result files, with every step.

## Run the Suite Yourself

You need Docker, Git and Node.js 26.15 or a later 26 release.

```bash
git clone https://github.com/EVtivity/evtivity-local-controller.git
cd evtivity-local-controller
npm ci --ignore-scripts
docker build -f docker/Dockerfile -t evtivity-local-controller:conformance .
npm run conformance -- --mode evtivity
npm run conformance -- --mode universal
```

Each run prints one line per test case and writes a result file per mode. Each [release](https://github.com/EVtivity/evtivity-local-controller/releases/latest) carries its results and the test case documents.

## Next Steps

- [Local Controller Requirements](https://www.evtivity.com/docs/conformance/local-controller-requirements): which test case covers which requirement
- [Local Controllers](https://www.evtivity.com/docs/csms/local-controllers): what the controller does at a site
