Generated from https://www.evtivity.com/docs/deployment/docker-compose-ports. Do not edit.

# Docker Compose Ports

Who can reach the ports of the stack, how to move them, and how to run a second stack.

This page lists the ports of a Docker Compose stack, the variables that move them, and who can reach them.

## Port Binding

User-facing ports (csms, portal, api, ocpp including 8443, ocpi, and the MinIO S3 API 7114 of the tools profile) bind to `BIND_IP`. With no `BIND_IP` set, Docker Compose publishes them on `127.0.0.1` only, so only this machine reaches the stack. To reach it from other machines, set `BIND_IP=0.0.0.0` in `.env`. `scripts/docker-build.sh` asks once whether other devices on your network may connect and saves the answer as `BIND_IP` in `.env`: `0.0.0.0` for yes (the default), `127.0.0.1` for no.

Infrastructure and tool ports bind to `INFRA_BIND_IP` (default `127.0.0.1`), because some of these services use default logins:

- postgres 5433, pgadmin 7109
- mailpit 7108 and SMTP 1025, notify-sink 7111
- ftp 21 and 30000-30009, sftp 2222, file-receiver 7112 and 7113, the MinIO console 7115
- prometheus 9090, grafana 7107, loki 3100

Redis (6379) and the OCPP server's Node inspector (9229) always bind to `127.0.0.1`. The inspector also listens on `127.0.0.1` inside the container; set `NODE_INSPECT=--inspect=0.0.0.0:9229` in `.env` to attach a debugger from the host.

> **Warning:**
>
> Change the default admin password (`admin@evtivity.local` / `admin123`) before you set `BIND_IP=0.0.0.0`. Anyone on your network can otherwise sign in to the dashboard.

### Host Ports

These variables in `.env` move a host port. Under Docker Compose, every port variable moves only the host port. The containers always listen on the same ports: api 7102, ocpp 7103 and 8443, ocpi 7104, csms and portal 8080.

| Variable | Default | Service |
|---|---|---|
| `CSMS_PORT` | 7100 | csms |
| `PORTAL_PORT` | 7101 | portal |
| `API_PORT` | 7102 | api |
| `OCPP_PORT` | 7103 | ocpp |
| `OCPI_PORT` | 7104 | ocpi |
| `POSTGRES_PORT` | 5433 | postgres |
| `REDIS_PORT` | 6379 | redis |
| `OCPP_TLS_PORT` | 8443 | ocpp TLS listener |
| `OCPP_INSPECT_PORT` | 9229 | ocpp Node inspector |
| `GRAFANA_PORT` | 7107 | grafana |
| `MAILPIT_PORT` | 7108 | mailpit |
| `PGADMIN_PORT` | 7109 | pgadmin |
| `NOTIFY_SINK_PORT` | 7111 | notify-sink |
| `FILE_RECEIVER_PORT` | 7112 | file-receiver |
| `FILE_RECEIVER_TLS_PORT` | 7113 | file-receiver (TLS) |
| `MINIO_PORT` | 7114 | minio |
| `MINIO_CONSOLE_PORT` | 7115 | minio (console) |
| `SFTP_PORT` | 2222 | sftp |

Programs on the host then need the same port, for example in `DATABASE_URL` and `REDIS_URL`. When you move `CSMS_PORT` or `PORTAL_PORT`, also set `CSMS_URL` and `PORTAL_URL` to the new ports, for example `CSMS_URL=http://localhost:7200`.

### Exposing Infrastructure Ports

To expose the infrastructure ports, set `INFRA_BIND_IP=0.0.0.0` (or a LAN IP) in `.env`. Do this only on a trusted network. PostgreSQL then answers on your network. Its password is random on a new installation. When yours still has the fixed password `evtivity`, [change it](https://www.evtivity.com/docs/configuration/database-setup#database-password) first. The safer way to reach these ports from another machine is an SSH tunnel, for example for Grafana:

```bash
ssh -N -L 7107:localhost:7107 user@your-host
```

## Project Name

Docker Compose names the stack, its containers and its volumes after `COMPOSE_PROJECT_NAME`, default `evtivity`. Set it in `.env` or the shell. The volumes are then `<project>_pgdata`, `<project>_redisdata` and so on.

To run a second stack on the same machine, give it its own `COMPOSE_PROJECT_NAME` and free host ports (see [Host Ports](#host-ports)). Also set `CSMS_URL` and `PORTAL_URL` to its dashboard and portal ports. `scripts/docker-build.sh` asks before it replaces a stack with the same project name that runs from another folder.
