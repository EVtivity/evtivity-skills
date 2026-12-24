Generated from https://www.evtivity.com/docs/simulator/overview. Do not edit.

# Simulator Overview

How the EVtivity charging station simulator works and what you can test with it.

## Overview

The EVtivity Charging Station Simulator (CSS) is an internal tool that simulates OCPP 1.6, 2.0.1 and 2.1 charging stations. It connects to the CSMS over WebSocket and behaves like a real station, sending boot notifications, status updates, meter values, and transaction events.

The simulator is useful for:

- Testing the CSMS without physical hardware
- Demonstrating the system to stakeholders
- Running automated conformance tests
- Load testing with multiple simulated stations

## In This Section

- [Managing Simulated Stations](https://www.evtivity.com/docs/simulator/stations): Create, enable, disable and delete simulated stations.
- [Simulator Actions](https://www.evtivity.com/docs/simulator/actions): Plug in, authorize, start and stop charging, inject faults and more.
- [Standby and Chaos Mode](https://www.evtivity.com/docs/simulator/operating-modes): What simulated stations do on their own in standby mode and in chaos mode.
- [Automatic Simulation](https://www.evtivity.com/docs/simulator/automatic-simulation): Keep simulated cars charging on the simulated stations of one site.
- [Simulated Meter Values](https://www.evtivity.com/docs/simulator/meter-values): How the simulator works out the power, energy and other readings of a charging session.
- [Simulator Configuration](https://www.evtivity.com/docs/simulator/configuration): Environment variables, client certificates, health endpoint and reconnection times of the simulator.
- [Real Stations Marked as Simulators](https://www.evtivity.com/docs/simulator/real-stations): Clear the simulator flag when a real station connects with the ID of a simulated one.
- [Simulated Station Reference](https://www.evtivity.com/docs/simulator/station-reference): OCPP version differences, stored state and API endpoints of simulated stations.

## Architecture

The simulator has these layers:

1. **OcppClient** - Low-level WebSocket connection to the OCPP server. Handles connect/disconnect, message send/receive, and OCPP subprotocol negotiation. Reconnects indefinitely with exponential backoff capped at 5 minutes, matching real charging station behavior.

2. **StationSimulator** - Simulates a single station. Manages the boot sequence (BootNotification, StatusNotification), the heartbeat timer and the transaction lifecycle (authorize, start, meter values, stop). Keeps the internal state: configuration, charging profiles, local auth list, certificates, display messages and reservations. Answers the CSMS-initiated commands.

3. **SimulatorManager** - Manages the fleet of StationSimulator instances. Subscribes to Redis commands from the API. Creates, destroys, and dispatches actions to individual simulators.

4. **ChaosOrchestrator** - Drives autonomous behavior. Reads the enabled simulated stations from the database and triggers random actions at configurable intervals. Only active in `chaos` mode.

## Communication Flow

The simulator writes only its own `css_*` tables. All communication flows through Redis pub/sub:

```bash
API -> Redis css_commands -> SimulatorManager -> StationSimulator -> OCPP WebSocket
```

The CSMS API exposes endpoints for managing simulated stations and triggering actions. Commands flow through Redis to the SimulatorManager, which dispatches them to the correct StationSimulator.

## Running the Simulator

Start the simulator in development mode:

```bash
npm run dev:css
```

The simulator reads station configuration from the database and connects to the OCPP server based on the configured mode.

## Notes

- The simulator supports all CSMS-initiated OCPP commands for OCPP 1.6 and 2.1. An OCPP 2.0.1 station supports the ones OCPP 2.0.1 defines. See [OCPP 2.0.1 mode](https://www.evtivity.com/docs/simulator/station-reference#ocpp-201-mode).
- Meter values are computed by the MeterValueGenerator with support for 12 measurands. See [Simulated Meter Values](https://www.evtivity.com/docs/simulator/meter-values#measurands).
- Clock-aligned meter values use a global scheduler with random jitter to avoid thundering herd effects.
- In Kubernetes deployments, the simulator runs as a separate pod managed by the Helm chart.

## Next Steps

- [Create a simulated station](https://www.evtivity.com/docs/simulator/stations#create-a-simulated-station)
- [Simulator Actions](https://www.evtivity.com/docs/simulator/actions) to plug in a car and start a session
- [Run the Conformance Tests](https://www.evtivity.com/docs/conformance/run-tests) against the simulator
