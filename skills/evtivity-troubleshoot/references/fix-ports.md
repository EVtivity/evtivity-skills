# Ports in use

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/installation-and-startup.md`.

Compose publishes 5433 (PostgreSQL), 6379 (Redis, loopback only), 7100 to 7104, 8443 and 9229, plus 7107 to 7109 and 9090 with profiles. Every `*_PORT` variable moves only the host port; the containers keep theirs.

Confirm: `docker compose up` reports `port is already allocated` or `address already in use`. `diagnose.sh` lists ports held by other processes. By hand: `lsof -nP -iTCP:<port> -sTCP:LISTEN`.

Fix: stop the other process or container, or move EVtivity with `CSMS_PORT`, `PORTAL_PORT`, `API_PORT`, `OCPP_PORT` or `OCPI_PORT` in `.env`, then `docker compose up -d`. A moved `CSMS_PORT` or `PORTAL_PORT` also needs `CSMS_URL` and `PORTAL_URL` with the new port. A second EVtivity checkout uses the same Compose project name (`evtivity`). Stop one with `docker compose -p evtivity down`, or give it its own `COMPOSE_PROJECT_NAME`, free ports and URLs.
