# OCPP server and security profiles

Part of the evtivity-configuration skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/ocpp-settings.md`.

1. Create the station in the dashboard first. The station ID in the URL must match.
2. Station URL: `ws://<host>:7103/<stationId>` or `wss://<host>:8443/<stationId>`. OCPP 1.6, 2.0.1 and 2.1 use the same server. The subprotocol header selects the version (2.1 over 2.0.1 over 1.6 when a station offers several).
3. Security profile:

| Profile | Name | Port | Needs |
| --- | --- | --- | --- |
| 0 | No Auth | 7103 | Nothing. Development only. |
| 1 | Basic Auth | 7103 | Station password stored in the station record |
| 2 | TLS + Basic Auth | 8443 | Server certificate the station trusts, plus the password |
| 3 | Mutual TLS | 8443 | Server certificate and a client certificate signed by the CA |

4. Profiles 2 and 3: the TLS listener on `OCPP_TLS_PORT` (8443) with `OCPP_TLS_CERT`, `OCPP_TLS_KEY` and `OCPP_TLS_CA` (file paths) or the `*_PEM` variants (`references/ocpp-tls.md`). One port serves both profiles.
5. To move a connected OCPP 2.x station from `ws://` to TLS, set `OCPP_STATION_TLS_URL` on the API to the public `wss://` address without the station ID. Unset, the API refuses those upgrades. An OCPP 2.0.1 upgrade also needs the station's network interface (`ocppInterface`, `Wired0` to `Wireless3`; the CSMS dialog defaults to Wired 0). Changing a profile step by step: evtivity-csms, Change a Security Profile.
6. Confirm: the station shows as connected, and `docker compose logs ocpp` shows the connection.

Limits: `OCPP_MAX_CONNECTIONS_PER_IP` and `OCPP_MAX_MESSAGES_PER_IP_PER_SECOND`. Raise them when many stations share one NAT address. Heartbeat interval and offline command queue TTL are dashboard settings. Horizontal scaling: a unique `OCPP_INSTANCE_ID` per instance (the pod name in Kubernetes, `references/ocpp-server.md`).
