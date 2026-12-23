Generated from https://www.evtivity.com/docs/configuration/ocpp-settings. Do not edit.

# OCPP Settings

OCPP protocol configuration, security profiles, TLS, and horizontal scaling.

## Protocol Support

EVtivity supports OCPP 1.6, OCPP 2.0.1 and OCPP 2.1. All three subprotocols (`ocpp1.6`, `ocpp2.0.1`, `ocpp2.1`) are accepted on the same WebSocket server. The server picks the protocol version from the subprotocol header during the WebSocket handshake. When a station offers more than one, the server prefers 2.1, then 2.0.1, then 1.6.

### OCPP 2.0.1 stations

OCPP 2.0.1 stations share the OCPP 2.x model with 2.1 stations: EVSEs, `TransactionEvent`, the device model, display messages, monitoring, certificates and smart charging work the same way. Every message the CSMS sends to a 2.0.1 station is checked against the OCPP 2.0.1 schema before it is sent.

These OCPP 2.1 features are not available on OCPP 2.0.1 stations:

- Tariffs and cost calculation on the station, including the tariff in the `Authorize` response
- Transaction limits sent to the station (maximum cost, energy or time)
- DER control
- Bidirectional charging (V2X)
- Battery swap
- Priority charging
- Periodic event streams
- Web payments (dynamic QR codes) and ad hoc payments
- ISO 15118-20 certificates
- The CALLRESULTERROR and SEND message types

A command that uses one of these features, or a value OCPP 2.0.1 does not define, is refused with `400 OCPP_VERSION_MISMATCH` and nothing is sent to the station.

## Connection URL

Charging stations connect using the station identifier as the URL path:

```bash
ws://host:7103/{stationId}
wss://host:8443/{stationId}
```

The `stationId` in the URL must match the station ID configured in the CSMS. Create the station in the CSMS before the charger connects.

## Security Profiles

For what each profile protects and which one to use, see [Security Profiles](https://www.evtivity.com/docs/csms/security-profiles). No Auth and Basic Auth stations connect on port 7103, TLS + Basic Auth and Mutual TLS stations on port 8443.

TLS + Basic Auth and Mutual TLS share the same TLS port. The server is configured with `requestCert: true` and `rejectUnauthorized: false`, allowing it to accept both TLS + Basic Auth (no client cert) and Mutual TLS (with client cert) connections on a single port.

### TLS Configuration

Set these environment variables to enable the TLS listener:

```bash
OCPP_TLS_PORT=8443
OCPP_TLS_CERT=/path/to/server.crt
OCPP_TLS_KEY=/path/to/server.key
OCPP_TLS_CA=/path/to/ca.crt
```

- `OCPP_TLS_CERT` and `OCPP_TLS_KEY` are the server certificate and its key. The certificate must name the host that stations and Local Controllers connect to. They need the CA that signed it.
- `OCPP_TLS_CA` is the CA that signs the client certificates of Mutual TLS stations. It has nothing to do with the server certificate.

With Docker Compose, values in `.env` have no effect, because `docker-compose.yml` sets the certificate files. See [OCPP TLS Certificate](https://www.evtivity.com/docs/deployment/docker-compose#ocpp-tls-certificate) for the way to replace them. With Kubernetes, the files come from a TLS secret. See [Helm Networking and TLS](https://www.evtivity.com/docs/deployment/helm-networking#ocpp-tls).

### TLS Versions and Cipher Suites

The TLS port accepts TLS 1.2 and TLS 1.3 only. A station that offers TLS 1.1 or older cannot connect. The policy is set in code, so a Node.js default or a `NODE_OPTIONS` flag cannot widen it.

The server offers these cipher suites, in this order of preference (OpenSSL names):

| TLS version | Server certificate | Cipher suite |
|---|---|---|
| 1.3 | Any | `TLS_AES_256_GCM_SHA384` |
| 1.3 | Any | `TLS_CHACHA20_POLY1305_SHA256` |
| 1.3 | Any | `TLS_AES_128_GCM_SHA256` |
| 1.2 | ECDSA | `ECDHE-ECDSA-AES128-GCM-SHA256` (OCPP required) |
| 1.2 | ECDSA | `ECDHE-ECDSA-AES256-GCM-SHA384` (OCPP required) |
| 1.2 | ECDSA | `ECDHE-ECDSA-CHACHA20-POLY1305` |
| 1.2 | RSA | `ECDHE-RSA-AES128-GCM-SHA256` |
| 1.2 | RSA | `ECDHE-RSA-AES256-GCM-SHA384` |
| 1.2 | RSA | `ECDHE-RSA-CHACHA20-POLY1305` |
| 1.2 | RSA | `AES128-GCM-SHA256` (OCPP required) |
| 1.2 | RSA | `AES256-GCM-SHA384` (OCPP required) |

The four suites marked OCPP required are the ones OCPP 2.0.1, OCPP 2.1 and the OCPP 1.6 security whitepaper require a CSMS to support. Their IANA names are `TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256`, `TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384`, `TLS_RSA_WITH_AES_128_GCM_SHA256` and `TLS_RSA_WITH_AES_256_GCM_SHA384`. The server offers no CBC, CCM, ARIA or Camellia suite.

The server certificate decides which TLS 1.2 suites a station can use. With an ECDSA certificate, a TLS 1.2 station must support an ECDSA suite. With an RSA certificate, it must support an RSA suite. Check which pair your stations support before you choose the certificate type.

## Connection Limits

| Variable | Default | Description |
|---|---|---|
| `OCPP_MAX_CONNECTIONS_PER_IP` | `2500` | Max concurrent WebSocket connections from a single IP |
| `OCPP_MAX_MESSAGES_PER_IP_PER_SECOND` | `5000` | Message rate limit per IP |
| `OCPP_AUTH_MAX_CONCURRENT` | Half of `DB_POOL_MAX` | Station connections authenticated at once |
| `OCPP_MAX_PENDING_AUTH_PER_IP` | `50` | Connection requests from one address whose password check is still running |
| `OCPP_AUTH_MAX_QUEUED` | `1000` | Station connections waiting for authentication. `0` turns the queue off. |
| `OCPP_AUTH_MAX_WAIT_MS` | `10000` | Longest wait in the queue, in milliseconds |

Connections from one IP that are still authenticating count toward `OCPP_MAX_CONNECTIONS_PER_IP`. Over the limit, the server answers 429 before it looks up the station.

### Connection admission

The OCPP server admits a reconnect wave, such as one after a restart, without starving the stations already connected:

- Station connections wait in a queue for authentication. When the queue is full or the wait is too long, the server answers 503 with a `Retry-After` header, and the station retries after its back-off.
- A successful password check is cached for 15 minutes in each OCPP server process. A password change clears it, and so does a security profile change saved for an offline station.
- Password checks run on a limited number of CPU threads, so DNS, compression, and other work keep a thread.
- When a stored password hash uses older hash parameters, the server admits the station first and updates the hash in the background.

To admit more stations at once, raise `DB_POOL_MAX` rather than `OCPP_AUTH_MAX_CONCURRENT`. The rest of the pool serves the messages of connected stations.

### Failed login throttling

After 5 wrong passwords for one station within 60 seconds, the server refuses that station for 60 seconds with HTTP 429 and a `Retry-After` header. See [Stations](https://www.evtivity.com/docs/csms/stations#failed-login-throttling).

## WebSocket Compression

The OCPP server supports WebSocket compression (permessage-deflate) on the plain and the TLS ports. A station that offers it in the WebSocket handshake sends and receives compressed frames. A station that does not offer it works uncompressed. `OCPP_WS_COMPRESSION=false` turns it off. See [Compression](https://www.evtivity.com/docs/configuration/cellular-stations#compression).

## Keep-Alive

The CSMS pings a station only when it received nothing from it for the station's data plan ping interval: 120 seconds on Wi-Fi or wired, 240 on Cellular. A station that answered a ping and then sends nothing for three ping intervals is disconnected. A load balancer or proxy in front of the OCPP server needs an idle timeout above the largest ping interval plus 30 seconds.

## Configurable Settings

These are configured through the CSMS settings UI, not environment variables:

- **Data plan settings**: the heartbeat interval, meter value settings and CSMS ping interval of the Wi-Fi or wired and Cellular data plans. Each station uses one plan. See [Data Usage Defaults](https://www.evtivity.com/docs/configuration/data-usage-defaults) and [Cellular Stations](https://www.evtivity.com/docs/configuration/cellular-stations).
- **Offline Command Expiry (hours)**: 1 to 8760 hours, default 24, in Settings > Integrations & Features > OCPP. A command queued for an offline station is dropped when the station does not reconnect within this time.

## Message Pipeline

Inbound OCPP messages pass through a middleware pipeline:

1. **Rate limit** - enforces the message rate per station and per IP address
2. **Log** - records the raw message
   Then **Boot check** refuses other messages until the BootNotification of the station is accepted.
3. **Validate** - validates against the OCPP JSON schema
4. **Route** - dispatches to the appropriate handler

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

### Per-process health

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
