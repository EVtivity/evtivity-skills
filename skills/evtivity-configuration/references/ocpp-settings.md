Generated from https://www.evtivity.com/docs/configuration/ocpp-settings. Do not edit.

# OCPP Settings

OCPP protocol configuration, security profiles, TLS, and horizontal scaling.

This page lists the OCPP versions, the connection address, the limits and the settings of the OCPP server.

## Protocol Support

EVtivity supports OCPP 1.6, OCPP 2.0.1 and OCPP 2.1. All three subprotocols (`ocpp1.6`, `ocpp2.0.1`, `ocpp2.1`) are accepted on the same WebSocket server. The server picks the protocol version from the subprotocol header during the WebSocket handshake. When a station offers more than one, the server prefers 2.1, then 2.0.1, then 1.6.

### OCPP 2.0.1 Stations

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

## In This Section

- [OCPP TLS](https://www.evtivity.com/docs/configuration/ocpp-tls): The TLS listener of the OCPP server, its certificate files, and the TLS versions and cipher suites it accepts.
- [How the OCPP Server Works](https://www.evtivity.com/docs/configuration/ocpp-server): The path of messages and commands through the OCPP server, and how several servers share the stations.

## Connection URL

Charging stations connect using the station identifier as the URL path:

```bash
ws://host:7103/{stationId}
wss://host:8443/{stationId}
```

The `stationId` in the URL must match the station ID configured in the CSMS. Create the station in the CSMS before the charger connects.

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

### Connection Admission

The OCPP server admits a reconnect wave, such as one after a restart, without starving the stations already connected:

- Station connections wait in a queue for authentication. When the queue is full or the wait is too long, the server answers 503 with a `Retry-After` header, and the station retries after its back-off.
- A successful password check is cached for 15 minutes in each OCPP server process. A password change clears it, and so does a security profile change saved for an offline station.
- Password checks run on a limited number of CPU threads, so DNS, compression, and other work keep a thread.
- When a stored password hash uses older hash parameters, the server admits the station first and updates the hash in the background.

To admit more stations at once, raise `DB_POOL_MAX` rather than `OCPP_AUTH_MAX_CONCURRENT`. The rest of the pool serves the messages of connected stations.

### Failed Login Throttling

After 5 wrong passwords for one station within 60 seconds, the server refuses that station for 60 seconds with HTTP 429 and a `Retry-After` header. See [Stations](https://www.evtivity.com/docs/csms/station-passwords#failed-login-throttling).

## WebSocket Compression

The OCPP server supports WebSocket compression (permessage-deflate) on the plain and the TLS ports. A station that offers it in the WebSocket handshake sends and receives compressed frames. A station that does not offer it works uncompressed. `OCPP_WS_COMPRESSION=false` turns it off. See [Compression](https://www.evtivity.com/docs/configuration/cellular-values#compression).

## Keep-Alive

The CSMS pings a station only when it received nothing from it for the station's data plan ping interval: 120 seconds on Wi-Fi or wired, 240 on Cellular. A station that answered a ping and then sends nothing for three ping intervals is disconnected. A load balancer or proxy in front of the OCPP server needs an idle timeout above the largest ping interval plus 30 seconds.

## Configurable Settings

These are configured through the CSMS settings UI, not environment variables:

- **Data plan settings**: the heartbeat interval, meter value settings and CSMS ping interval of the Wi-Fi or wired and Cellular data plans. Each station uses one plan. See [Data Usage Defaults](https://www.evtivity.com/docs/configuration/data-usage-defaults) and [Cellular Stations](https://www.evtivity.com/docs/configuration/cellular-stations).
- **Offline Command Expiry (hours)**: 1 to 8760 hours, default 24, in Settings > Integrations & Features > OCPP. A command queued for an offline station is dropped when the station does not reconnect within this time.

## Next Steps

- [Station Onboarding](https://www.evtivity.com/docs/setup/station-onboarding) to connect your first station
- [A Station Does Not Connect](https://www.evtivity.com/docs/troubleshooting/station-does-not-connect) when a station stays offline
