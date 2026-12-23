Generated from https://www.evtivity.com/docs/simulator/overview. Do not edit.

# Simulator Overview

How the EVtivity charging station simulator works, its architecture, and configuration options.

## Overview

The EVtivity Charging Station Simulator (CSS) is an internal tool that simulates OCPP 1.6, 2.0.1 and 2.1 charging stations. It connects to the CSMS over WebSocket and behaves like a real station, sending boot notifications, status updates, meter values, and transaction events.

The simulator is useful for:

- Testing the CSMS without physical hardware
- Demonstrating the system to stakeholders
- Running automated conformance tests
- Load testing with multiple simulated stations

## Architecture

The simulator has four layers:

1. **OcppClient** - Low-level WebSocket connection to the OCPP server. Handles connect/disconnect, message send/receive, and OCPP subprotocol negotiation. Reconnects indefinitely with exponential backoff capped at 5 minutes, matching real charging station behavior.

2. **StationSimulator** - Simulates a single station. Manages the boot sequence (BootNotification, StatusNotification), heartbeat timer, transaction lifecycle (authorize, start, meter values, stop), internal state (configuration, charging profiles, local auth list, certificates, display messages, reservations), and responses to the CSMS-initiated commands.

3. **SimulatorManager** - Manages the fleet of StationSimulator instances. Subscribes to Redis commands from the API. Creates, destroys, and dispatches actions to individual simulators.

4. **ChaosOrchestrator** - Drives autonomous behavior. Reads the enabled simulated stations from the database and triggers random actions at configurable intervals. Only active in `chaos` mode.

## Communication Flow

The simulator writes only its own `css_*` tables. All communication flows through Redis pub/sub:

```bash
API -> Redis css_commands -> SimulatorManager -> StationSimulator -> OCPP WebSocket
```

The CSMS API exposes endpoints for managing simulated stations and triggering actions. Commands flow through Redis to the SimulatorManager, which dispatches them to the correct StationSimulator.

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `CSS_MODE` | `standby` | Operating mode: `standby` or `chaos` |
| `CSS_ACTION_INTERVAL_MS` | `1000` | Interval between chaos mode actions (ms). Docker Compose sets `3000` when `.env` does not set it. |
| `CSS_STATION_LIMIT` | `0` | Max stations in chaos mode (0 = all). Stations beyond the limit stay connected. |
| `OCPP_SERVER_URL` | `ws://localhost:7103` | Plain WebSocket OCPP endpoint |
| `OCPP_TLS_SERVER_URL` | `wss://localhost:8443` | TLS WebSocket OCPP endpoint |
| `DATABASE_URL` | (PostgreSQL connection) | Database for reading CSS station config |
| `REDIS_URL` | `redis://localhost:6379` | Redis for pub/sub command channel |
| `CSS_HEALTH_PORT` | `8082` | Health endpoint port for probes |
| `CSS_STATION_PASSWORD` | `password` | Not used. Each station uses the password stored on its simulator record. |
| `CSS_FILE_TRANSFER_ALLOWED_HOSTS` | (empty) | Comma-separated hosts (`host` or `host:port`) on a loopback or private address that stations may reach for log uploads and firmware downloads. With `NODE_ENV` `development` or `test`, every private address is allowed. Docker Compose sets `ftp,sftp,file-receiver`. |
| `CSS_SFTP_HOST_KEY_SHA256` | - | SFTP server host key (OpenSSH `SHA256:` fingerprint) that stations require while they verify server certificates. Without it, SFTP transfers fail in that case. |

## Operating Modes

### Standby Mode

Stations connect to the OCPP server and idle. They respond to CSMS commands and station actions triggered via the API. No autonomous behavior.

Use standby mode for manual testing and development.

### Chaos Mode

The ChaosOrchestrator reads the enabled simulated stations from the database, then runs autonomously: every `CSS_ACTION_INTERVAL_MS` (default 1 s) it picks **one** random action that's valid for the current station and connector state. A random plug-in starts a session journey: start after 5 to 30 seconds, stop after 2 to 15 minutes, unplug after 10 to 60 seconds. About half of the ticks run the next due journey step. Realistic traffic emerges over many ticks because the state-aware filter keeps each pick consistent with the wire.

Action pool (defined in `packages/css/src/chaos-orchestrator.ts`):

| Action | When the filter allows it |
|---|---|
| `plugIn` | State=available, no cable |
| `authorize` | State=available, no cable |
| `startCharging` | State=available with a cable plugged in (connector in Preparing / Occupied / EVConnected / SuspendedEV / SuspendedEVSE) |
| `suspendCharging`, `resumeCharging`, `stopCharging` | State=charging |
| `unplug` | State=charging, connector plugged-but-not-charging, or Finishing |
| `injectFault` | State=available, charging, or Finishing |
| `clearFault` | State=faulted |
| `goOffline` | Most states |
| `comeOnline` | State=disconnected, unavailable |
| `sendStatusNotification` | State=available, unavailable |
| `sendBootNotification`, `sendHeartbeat`, `sendMeterValues`, `sendNotifyEvent`, `sendDataTransfer` | All states (notifications, do not mutate connector state) |

When a connector is in `Finishing`, the filter restricts the chaos pool to `{unplug, goOffline, injectFault}`, the only spec-plausible actions on a post-stop cable-still-connected connector. This prevents a brief `charging → preparing → finishing` UI flash that would otherwise happen if chaos picked `authorize` while the post-stop StatusNotification was still in flight.

A typical end-to-end session emerges as: an early tick picks `plugIn` → some later tick picks `authorize` → another tick picks `startCharging` → much later a tick picks `stopCharging` → eventually a tick picks `unplug`. The intervals between these are random, driven by the journey waits, `CSS_ACTION_INTERVAL_MS` and the state filter.

Use chaos mode for load testing and demos.

#### Fleet Sessions

About 1 in 8 chaos sessions at a public station start with a card of a fleet that bills on account: a fleet RFID card, or a card of a fleet member who has not opted out. The demo fleets then get new sessions every day, and their dashboard and Sessions tab stay current. The session goes through the normal Authorize and transaction messages, so account billing, the cost ceiling and the credit limit apply as for a real card. Chaos never uses an inactive, revoked, expired or prepaid card, a card of an inactive or erased driver, or a card its fleet cannot bill, and it uses none while Fleets is off. Depot stations keep their own fleet's vehicles, and free vend sites get no fleet sessions. When the CSMS refuses a fleet card, for example at the fleet credit limit, chaos leaves that card alone for 15 minutes, twice as long after each refusal in a row, up to 4 hours. Chaos never drives conformance (OCTT) stations.

> **Warning:**
>
> Chaos mode and a large number of simulated stations need large database storage. Every OCPP message is a row in `ocpp_message_logs`, heartbeats included, and every meter reading is a row in `meter_values`. Every enabled simulated station stays connected and sends heartbeats, also in standby mode. On a test network of about 2,000 simulated stations the database reached 90 GB: 57 GB in `ocpp_message_logs` and 32 GB in `meter_values`. See [Data Retention](https://www.evtivity.com/docs/configuration/data-retention) to plan storage and lower the retention.

## Automatic Simulation

The **Automatic Simulation** card keeps simulated cars charging on the simulated stations of one site, for example to test or show load management. It runs in standby and chaos mode.

### Who Sees It

The card shows in the **Live View** tab of the site's [Load Management](https://www.evtivity.com/docs/csms/load-management-monitor#live-view) tab when:

- You have the `stations:write`, `loadManagement:write` and `drivers:read` permissions.
- The site has at least one enabled simulated station. See [Managing Simulated Stations](https://www.evtivity.com/docs/simulator/stations).

A run starts only on a site that has simulated stations only and is not published to roaming partners, while at least one of its stations is online.

### Start a Run

1. Open the site, then its **Load Management** tab, then the **Live View** tab.
2. Pick the **Driver** whose RFID cards the simulated cars use. The driver needs at least one usable RFID card.
3. Enter **Cars at Once**: how many simulated cars charge at the same time, from 1 to the number of EVSEs of the site's simulated stations, and at most the number of the driver's usable RFID cards.
4. Pick the **Run Length**: 15 minutes, 30 minutes, 1 hour, 2 hours (the default), 4 hours, 8 hours or 24 hours.
5. Click **Start Simulation**.

While the run lasts, the card shows how many cars charge and until when. One run at a time can run at a site.

### What the Simulated Cars Do

- A car plugs in on a free EVSE (its station online and every connector Available). 5 to 30 seconds later it starts charging with an RFID card.
- It charges for a random 5 to 30 minutes, stops, and unplugs 10 to 60 seconds later. Then a new car takes a free EVSE.
- The cars use the RFID cards of the driver you picked.
- Sessions are priced with the site's tariffs, and are free when the site has none.
- A site with a real station cannot run a simulation.
- Chaos mode sends nothing to the stations a run drives.
- After a simulator restart, the sessions on the stations of a running run continue as its cars.

### Stop a Run

Click **Stop Simulation** and confirm. No new car starts, and the cars that charge are stopped and unplugged. The same happens when the run length ends.

### When a Run Cannot Start

The card names the reason and **Start Simulation** stays off:

- No simulated station of the site is online. Start the simulator, then try again.
- The site has a real station.
- The site is published to roaming partners.
- The driver has no usable RFID card.
- The payment provider takes real payments. A run starts only with no payment provider, the simulated provider, a Stripe test key or the Adyen test environment. When the payment provider switches to real payments during a run, the simulator stops the run's cars.

The API refuses a start with 409 `SITE_SIMULATION_UNAVAILABLE` (its `details.reason` is `no_simulator_stations`, `real_stations`, `roaming_published`, `simulator_offline`, `live_payments`, `no_driver_cards` or `too_many_cars`), and with 409 `SITE_SIMULATION_RUNNING` while a run already runs at the site. The routes are `GET /v1/sites/{siteId}/simulation`, `POST /v1/sites/{siteId}/simulation` and `POST /v1/sites/{siteId}/simulation/stop`. See [Error Codes](https://www.evtivity.com/api-reference/error-codes#load-management).

## Meter Value Generation

Once a transaction is active, the simulator emits realistic meter values on a periodic timer. The same formula runs in both standby and chaos modes. Chaos only differs by triggering transactions automatically. The values are deterministic physics, not random walks; the only stochastic element is a small per-tick jitter on the power level.

### Tick Interval

The meter loop fires every `MeterValueSampleInterval` (1.6) or `SampledDataCtrlr.TxUpdatedInterval` (2.1) seconds, default **10 s**. Each tick advances internal simulation state and emits `MeterValues` (1.6) or `TransactionEvent(Updated, triggerReason=MeterValuePeriodic)` (2.1) carrying the configured measurands.

### Power Formula

**AC connectors** (Type1, Type2):

```
power = min(maxPowerW, powerLimitW, carLimitW) × (0.97 + random × 0.03)
```

The car draws 97 to 100% of what it may take: the lowest of the connector's `maxPowerW` on the phases in use, the current power limit and the car's own limit.

**DC connectors** (CCS1, CCS2, CHAdeMO):

```
if soc < 80:
  fraction = 0.95
else:
  fraction = 0.95 - ((soc - 80) / 20) × 0.75   // tapers 0.95 -> 0.20

power = maxPowerW × fraction × (0.95 + random × 0.10)
```

Constant ~95% up to 80% SoC, then linear taper from 95% down to 20% as SoC climbs from 80% to 100%. This mimics how real batteries reduce DC fast-charge power at high SoC to protect cell health.

**Idle** (no current flow during a transaction): `power = 0`. Energy does not accumulate that tick.

### Power Capping

If a charging profile (`SetChargingProfile`) or a site-level load-management limit is in effect, the computed power is clipped:

```
power = min(power, powerLimitW)
```

This is how the simulator participates in smart charging and site-level load management.

### Energy Integration

Energy is the integral of power over time. With a 10-second tick:

```
meterWh += power × 10 / 3600          // Wh = W × hours
```

A 7 kW charger adds ~19.4 Wh per tick. The energy register is cumulative across the session and reported as `Energy.Active.Import.Register` on each meter value message.

### Other Simulated State

The same generator computes voltage, current, SoC, temperature, and frequency on each tick using the formulas below. None of these affect the energy register directly; they exist so the meter value report carries a realistic full set of measurands.

**Voltage** (V):

```
// AC: nominal ±2 V grid jitter
voltage = profile.voltage - 2 + random × 4

// DC CCS1 / CCS2: 350-500 V random per tick
voltage = 350 + random × 150

// DC CHAdeMO: 300-450 V random per tick
voltage = 300 + random × 150
```

The DC range models the battery pack voltage, which the EV controls, as it shifts during the charge.

**Current** (A): derived from power, not random.

```
// AC (split across phases)
currentA = power / voltage / phasesInUse

// DC (single phase)
currentA = power / voltage
```

**SoC** (%): starts at a random 15-30% on session start, ramps up each tick, caps at 100%.

```
// On session start
soc = 15 + random × 15

// AC + DC tick
soc = min(100, soc + tickWh / (batteryKwh × 10))
```

The battery is 60 kWh by default, 400 kWh for a bus, 500 kWh for a semi truck and 200 kWh for a box truck. SoC therefore rises with the energy delivered, and slows during the high-SoC taper. At 100% the car draws nothing.

**Temperature** (°C): warms while charging, cools while idle. Bounded 25 to 45 °C.

```
// Charging tick
temperature = min(45, 25 + tickCount × 0.5)     // climbs 0.5 °C/tick

// Idle tick
temperature = max(25, temperature - 0.2)        // cools 0.2 °C/tick
```

Reported as `Temperature` (1.6 only, not in the OCPP 2.1 measurand enum).

**Frequency** (Hz): random grid frequency around 50 Hz.

```
frequency = 49.9 + random × 0.2                 // 49.9-50.1 Hz
```

Hz is not in the OCPP 1.6 `unit` enum, so the unit is omitted on 1.6 messages even when `Frequency` is requested as a measurand.

**Reactive power** (var): a fixed fraction of active power.

```
reactiveImport = floor(power × 0.1)             // 10% of active power
```

Only emitted if `Power.Reactive.Import` is in the configured measurand list.

**Energy.Active.Export.Register / Power.Active.Export / Current.Export**: always `0`. The simulator does not currently model V2G export. Discharging events are reported via OCPP 2.1 `chargingState=Discharging` for status display only.

**Power.Offered**: always reported as `maxPowerW` (the connector's nameplate ceiling), regardless of any active charging profile cap. This matches real station behavior: `Power.Offered` is what the connector *can* deliver, not what it is currently delivering.

### Standby vs Chaos Behavior

| Mode | When meter values flow | What starts a transaction |
|---|---|---|
| `standby` | While a transaction is active | Operator clicks Start in the dashboard or portal, or the CSMS sends RemoteStart |
| `chaos` | While a transaction is active | Operator/CSMS commands, plus the ChaosOrchestrator's random action picks (see [Chaos Mode](#chaos-mode) above for the full action list and state filter) |

In both modes, once a transaction is running, the same loop produces the same physics-shaped curve. Chaos mode does not add randomness to the meter values themselves, only to when sessions start and stop.

## Mutual TLS (mTLS) Support

The simulator supports Mutual TLS for stations that authenticate with client certificates instead of passwords.

Mutual TLS stations require three certificate files:

- **CA certificate** (`ca.pem`) - The certificate authority that signed the server cert
- **Client certificate** (`client.pem`) - The station's identity certificate
- **Client key** (`client-key.pem`) - The private key for the client certificate

The simulator takes a Mutual TLS station's certificates from its simulator record (`clientCert`, `clientKey`, `caCert`). When those are empty, it falls back to the `CSS_CLIENT_CERT_PEM`, `CSS_CLIENT_KEY_PEM`, and `CSS_CA_PEM` environment variables (inline PEM) or `CSS_CLIENT_CERT`, `CSS_CLIENT_KEY`, and `CSS_CA_CERT` (file paths). The Docker images generate test certificates in `packages/css/test-certs/`: Docker Compose uses them for the OCPP server's TLS listener, and the demo seed uses them for its Mutual TLS stations. When connecting, it passes these as TLS options to the WebSocket connection and skips the Basic Auth header.

Each station connects to the target URL on its simulator record. The demo seed points TLS + Basic Auth and Mutual TLS stations at the TLS endpoint (`wss://ocpp:8443`) and No Auth and Basic Auth stations at the plain endpoint (`ws://ocpp:7103`).

## Password and Security Profile Changes

Simulated stations accept password and security profile changes from the CSMS the way real stations do. A new password (`SetVariables(SecurityCtrlr.BasicAuthPassword)` for OCPP 2.0.1 and 2.1, `ChangeConfiguration(AuthorizationKey)` for OCPP 1.6) is used on the next connection. A security profile upgrade (a new network connection profile for OCPP 2.0.1 and 2.1, `SecurityProfile` for OCPP 1.6) takes effect at the reset that follows. The station reconnects with the new profile and falls back to the previous connection after three failed attempts. The simulator saves the new URL and password, so a restart keeps them.

## Health Endpoint

An HTTP server on the health port (default 8082) responds with `{"status":"ok"}`. This is used for Kubernetes liveness and readiness probes and Docker Compose health checks.

## Running the Simulator

Start the simulator in development mode:

```bash
npm run dev:css
```

The simulator reads station configuration from the database and connects to the OCPP server based on the configured mode.

## Reconnection Behavior

Simulated stations reconnect indefinitely when the OCPP server goes down, matching real charging station behavior. The backoff schedule:

| Attempt | Delay |
|---|---|
| 1 | 2s |
| 2 | 4s |
| 3 | 8s |
| 4 | 16s |
| 5 | 32s |
| 6 | 64s |
| 7 | 128s |
| 8 | 256s |
| 9+ | 300s (5 min cap) |

Each delay includes 20% random jitter to avoid thundering herd when all stations reconnect at once. The backoff resets to 2s after a successful connection. Stations only stop reconnecting when explicitly destroyed (container shutdown).

## Notes

- The simulator supports all 51 CSMS-initiated OCPP commands for OCPP 1.6 and 2.1. An OCPP 2.0.1 station supports the ones OCPP 2.0.1 defines. See [OCPP 2.0.1 mode](https://www.evtivity.com/docs/simulator/stations#ocpp-201-mode).
- Meter values are computed by the MeterValueGenerator with support for 12 measurands.
- Clock-aligned meter values use a global scheduler with random jitter to avoid thundering herd effects.
- In Kubernetes deployments, the simulator runs as a separate pod managed by the Helm chart.
