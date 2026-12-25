Generated from https://www.evtivity.com/docs/simulator/configuration. Do not edit.

# Simulator Configuration

Environment variables, client certificates, health endpoint and reconnection times of the simulator.

These are the settings of the simulator process and the way it connects to the OCPP server.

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

### Dynamic QR Code of a Simulated Display

A simulated station has no screen, so the same port tells you what the display shows. `GET /display/<station ID>/<EVSE>` returns the dynamic QR code of one EVSE:

```bash
curl http://localhost:8082/display/CS-001/1
```

The answer holds `current`, the code the display shows at this moment, and `expired`, a code of one day ago. Use `expired` to check that the portal refuses an old code. A station without dynamic QR codes answers 404. Docker Compose does not publish this port, so call it from a container of the same network with the host name `simulator`.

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

## Next Steps

- [Standby and Chaos Mode](https://www.evtivity.com/docs/simulator/operating-modes) for what each mode does
- [Simulated Station Reference](https://www.evtivity.com/docs/simulator/station-reference) for the settings of one station
