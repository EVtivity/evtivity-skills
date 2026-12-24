Generated from https://www.evtivity.com/docs/configuration/ocpp-server. Do not edit.

# How the OCPP Server Works

The path of messages and commands through the OCPP server, and how several servers share the stations.

This page explains how a message from a station becomes data in the CSMS, how a command reaches a station, and how you run more than one OCPP server.

## Message Pipeline

Inbound OCPP messages pass through a middleware pipeline:

1. **Rate limit** - enforces the message rate per station and per IP address
2. **Log** - records the raw message
3. **Boot check** - refuses other messages until the BootNotification of the station is accepted
4. **Validate** - validates against the OCPP JSON schema
5. **Route** - dispatches to the appropriate handler

## Command Flow

OCPP commands from the API to a station follow this path:

```bash
API -> Redis pub/sub (ocpp_commands channel) -> CommandListener -> WebSocket -> Station
```

The API publishes the command to Redis. The OCPP server instance holding the station connection picks it up via the CommandListener and sends it over the WebSocket.

## Event Projections

Inbound OCPP messages trigger domain event projections that update database state: station status, connector status, active sessions, meter values, and running costs.

## Horizontal Scaling

To run multiple OCPP server instances:

1. Set `OCPP_INSTANCE_ID` on each instance. In Kubernetes, use the pod name.
2. The `RedisConnectionRegistry` tracks which station is connected to which instance.
3. Commands are routed through Redis pub/sub. The instance holding the target station connection receives and forwards the command.

Each instance subscribes to both the global `ocpp_commands` channel and its own instance-specific channel.

### Per-Process Health

Each OCPP server process reports its own health: its connected stations and its ping figures. The Dashboard **OCPP Connections**, **Ping Latency** and **Ping Success Rate** cards combine all processes, so the connected station count covers every OCPP server. A process that stops drops out of the totals.

The API exports these values to Prometheus on its metrics port:

| Metric | Description |
|---|---|
| `ocpp_connected_stations` | Stations connected to all OCPP servers |
| `ocpp_instances` | OCPP server processes reporting health |
| `ocpp_instance_connected_stations{ocpp_instance}` | Stations connected to one OCPP server process |
| `ocpp_ping_latency_avg_ms`, `ocpp_ping_latency_max_ms` | Average and highest ping latency |
| `ocpp_ping_success_rate` | Share of successful pings |

Every API process exports the same values. Aggregate them across API processes with `max()`, or `max by (ocpp_instance)` for the per-process series, never with `sum()`.

The Grafana "System Metrics" dashboard shows them in its "OCPP Health" row: "Connected Stations", "Avg Ping Latency", "Max Ping Latency", "Ping Success Rate", "Connected Stations Over Time", "Ping Latency Over Time", "OCPP Processes", and "Heartbeats (24 h)". "Connected Stations Over Time" has an "All" series plus one series per OCPP server (pod name or ECS task). The dashboard also has the "Overview", "HTTP", "Node.js Runtime", "Process", "Worker Jobs and Crons", "Object Storage", and "Authentication" rows.

## Next Steps

- [Helm Operations](https://www.evtivity.com/docs/deployment/helm-operations) to scale the OCPP server on Kubernetes
- [OCPP Commands](https://www.evtivity.com/docs/csms/ocpp-commands) for the commands you can send to a station
