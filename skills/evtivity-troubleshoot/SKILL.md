---
name: evtivity-troubleshoot
description: "Fix EVtivity failures: a station cannot connect or stays offline, a service or container is down or restarting, migrate failed, sign-in blocked by reCAPTCHA, Redis errors, ports in use, a broken upgrade. Runs a redacted diagnostics script. Use whenever something fails or shows errors. Not for stuck sessions or SuspendedEV (evtivity-guides)."
license: MIT
compatibility: Requires bash, Docker with Docker Compose v2 and curl. Written for Docker Compose installs; the symptoms and fixes also apply to Helm and AWS deployments.
metadata:
  evtivity-version: "0.1.55"
  evtivity-release: "v0.1.55-beta.1"
  evtivity-commit: "2b32d85edfd2dd12b83b554e0d7f9997f8894f3f"
---

# EVtivity troubleshooting

Not for: field problems on a running network such as a stuck session, a stale connector status or `SuspendedEV` (use evtivity-guides, `references/troubleshooting.md` here), a session the CSMS could not end (use evtivity-csms, Bill session), payment setup from scratch (use evtivity-integrations), filing a bug (use evtivity-report-issue).

Work from evidence. Run the diagnostics first, find the matching symptom below, confirm it with the listed check, then apply the fix. Ask the user before anything that deletes data.

## 1. Collect diagnostics

Run `scripts/diagnose.sh` from this skill's directory. It reads only.

```bash
bash scripts/diagnose.sh --dir /path/to/evtivity-csms
```

It prints the versions (checkout, image names, API `/v1/version`), container states, health endpoints, ports held by other processes, and the last warning and error lines of each service.

Redaction is on by default: passwords, tokens, keys, JWTs, Stripe and Adyen keys, URL credentials, PEM blocks (also multi-line), RFID `idTag` and `idToken` values, email addresses, IP addresses and hostnames are masked, and `BIND_IP` and `CORS_ORIGIN` are left out. Loopback addresses stay. `--keep-hosts` keeps IP addresses, hostnames, `BIND_IP` and `CORS_ORIGIN`, for the user's own use only. `--redact` masks any text on stdin the same way, for logs collected by hand. Redaction is pattern based: read the output before it is shared.

Useful single commands, run in the checkout:

```bash
docker compose ps -a
docker compose logs --tail 100 <service>      # api, ocpp, worker, migrate, redis, postgres
curl -s http://localhost:7102/v1/health
```

## 2. Decision tree

Start at the first symptom that matches.

- `migrate` exited with a non-zero code, and api, ocpp and worker are `created` but never start: go to A.
- `secrets-setup` exited with code 1, or api, ocpp or worker exits at start with a `load.sh:` message (settings key differs, Docker Engine 26 required): go to L.
- A port is already allocated, or a container will not bind: go to F.
- api, ocpp or worker restarts, and its log shows Redis errors (`WRONGPASS`, `NOPERM`, `ECONNREFUSED ...:6379`): go to D.
- The stack is healthy but sign-in fails with `RECAPTCHA_REQUIRED` or `RECAPTCHA_FAILED`: go to C.
- A charging station stays offline or reconnects in a loop: go to B.
- Card payments, guest checkout or webhooks fail with `PAYMENT_PROVIDER_NOT_CONFIGURED` or `WEBHOOK_NOT_CONFIGURED`: go to E.
- The problem started after `git pull`, a checkout of a new tag, or an image upgrade: go to G.
- A cellular station shows no SIM data on its Connectivity tab, or the SIM routes answer `SIM_FEATURE_DISABLED`, `SIM_INACTIVE` or `SIM_ATTACHED_ELSEWHERE`: go to H.
- The database disk fills up, or Postgres stops with `No space left on device`: go to I.
- A session is `faulted` with stopped reason `EndRequestFailed` (Session End Failed alert): this is a field problem, not a stack failure. Bill it with the evtivity-csms skill (Bill session), or see evtivity-guides field troubleshooting.
- Reports stay `pending`, or the worker log shows `NOPERM` on `report_generate` or `ocpp:conn:*` after an upgrade to v0.1.40: go to D.
- A driver does not get a notification (v0.1.51 and later): go to J.
- A firmware campaign stays Active, or a station shows Pending for a long time: go to K.
- A camera scan of a station QR code opens the browser instead of the operator's mobile app: go to M.
- A Local Controller from another vendor (**Extension**: **OCA Standard**): connected OCPP 2.0.1 or 2.1 members join through SetNetworkProfile without the member list, so the controller must admit them in its own setup. Refused messages on its connection and **Unsupported Version** are expected. Handing it a panel fails with `409 LOCAL_CONTROLLER_EXTENSION_UNSUPPORTED`: only the EVtivity Local Controller in EVtivity mode takes a delegated panel. `409 STATION_OFFLINE` on a join: the controller refused the member list or the CSMS could not read it. A lost Universal mode admin password: restart the controller with a new `LC_ADMIN_RESET` value. See evtivity-csms.
- Stations charge at 0 kW after a Local Controller restart (`HeldChargingProfilesLost`): send each held station's `TxProfile` again, then check the gateway storage. See evtivity-csms.
- None of these: collect diagnostics and use the evtivity-report-issue skill.

### A. Migrate container failed

The API, OCPP server and worker wait for `migrate` to exit with code 0 (`service_completed_successfully`). A failed migration keeps them down on purpose.

Confirm: `docker compose ps -a migrate` shows `Exited (1)`, then `docker compose logs migrate | tail -n 40`.

Fix by cause:

- Database not reachable: check `docker compose ps postgres` is healthy. Start it with `docker compose up -d postgres`, wait, then go on.
- Upgrade path: some releases must be installed in order. The release notes state it, for example installs on v0.1.37 or earlier must run v0.1.38 before the release after it. Check out the required intermediate tag, run it once, then upgrade. Notes: https://github.com/EVtivity/evtivity-csms/releases.
- Downgrade: the database has migrations newer than the checkout. Check out the version the database was last migrated with.
- Migration verifier error (a migration file not recorded): rebuild the migrate image from a clean checkout of the tag (`git status` clean, then `docker compose build migrate`).

Then `docker compose up migrate` (watch it exit 0) and `docker compose up -d`.

### B. Station cannot connect

EVtivity never creates a station on its own. An unknown station gets HTTP 404 at the WebSocket upgrade.

Confirm in the dashboard: open the station, Security tab, Security Event Log. `auth_failed` entries name the reason. Also `docker compose logs --tail 200 ocpp | grep -i <stationId>`.

Check in this order:

1. Station exists: it is listed under Stations, with the exact OCPP identity. The URL path is case-sensitive.
2. URL: profile 0 or 1 uses `ws://<host>:7103/<stationId>`. Profile 2 or 3 uses `wss://<host>:8443/<stationId>`. The `/<stationId>` suffix is required. Behind a load balancer, use the public host and port. AWS CDK: `ws://ocpp.<zone>/<stationId>` (only with `alb.ocppPlainWs`; otherwise port 80 answers 301 to HTTPS), `wss://ocpp.<zone>/<stationId>`, and for profile 3 `wss://ocpp-tls.<zone>:8443/<stationId>` (only with `ocppTls.enabled`). Helm: evtivity-deployment.
3. Security profile: the station's profile equals the profile on the station record.
4. Basic Auth: the username is the station identity, the password is the one set on the Security tab. 16 to 40 characters for OCPP 2.0.1 and 2.1, 16 to 20 for OCPP 1.6, letters, digits and `* - _ = : + | @ .`. Set a new one with Change Password and enter the same value on the station.
5. TLS (profile 2 and 3): the station must trust the CA that signed the server certificate, and the certificate must name the host the station dials. The Compose certificate is a self-signed test certificate for `localhost` and `ocpp` only. For a real station, set `OCPP_TLS_CERT`, `OCPP_TLS_KEY` and `OCPP_TLS_CA` to your own files and install your CA on the station. Profile 3 also needs a client certificate signed by the CA the server trusts. Check the server with `openssl s_client -connect <host>:8443 -servername <host> </dev/null | head -n 20`.
6. HTTP 403 at connect: the station was rejected (blocked). Unblock it on the station page.
7. Connects but stays Pending: `approval-required` registration policy. Approve the station under Stations, filter Pending.

Onboarding steps: evtivity-guides. Security profiles and TLS: evtivity-configuration.

### C. reCAPTCHA blocks sign-in

Sign-in answers 400 `RECAPTCHA_REQUIRED` or 403 `RECAPTCHA_FAILED`. reCAPTCHA v3 is off by default. When an operator turns it on (Settings > Security), Google only issues valid tokens on the domains listed for the site key. A host not on that list, such as a new domain, an IP address or a LAN name, fails every sign-in.

Confirm: the browser console shows a reCAPTCHA domain error, or the API log shows the codes above. `curl -s http://<api>/v1/security/public` shows `recaptchaEnabled: true`.

Fix, best first:

1. Add the host to the site key's domain list in the Google reCAPTCHA admin console. Sign in again.
2. If no operator can sign in, turn reCAPTCHA off in the database (ask the user first), then let the cache expire (60 seconds) or restart the API:

   ```bash
   docker compose exec postgres psql -U evtivity -d evtivity -c \
     "UPDATE settings SET value = 'false'::jsonb, updated_at = now() WHERE key = 'security.recaptcha.enabled';"
   docker compose restart api
   ```

   Sign in, fix the domain list, then turn reCAPTCHA back on in Settings > Security.

### D. Redis connection or ACL errors

Each service connects to Redis as its own ACL user (`api`, `ocpp`, `ocpi`, `worker`, `css`). Compose creates the users from `docker/redis/acl-rules.conf` at every Redis start, with passwords from `REDIS_<USER>_PASSWORD` in `.env`, else the random ones `secrets-setup` stored in the secrets volume.

Confirm: `docker compose logs --tail 100 api ocpp worker | grep -iE 'redis|WRONGPASS|NOPERM'` and `docker compose logs --tail 50 redis`.

- `WRONGPASS invalid username-password pair`: Redis and a service disagree on a password, usually after a `REDIS_*_PASSWORD` change in `.env` with only some containers recreated. `docker compose up -d --force-recreate redis api ocpp worker simulator`.
- Redis exits at start with a missing password message: a `REDIS_*_PASSWORD` is set to an empty value in `.env`. Set it or remove the line.
- `NOPERM`: use the ACL file of the same release as the images. A mixed checkout or old Helm values cause this. v0.1.40 adds the `report_generate` channel (api, ocpp, worker) and worker read access to `ocpp:conn:*`. Helm and CDK installs must upgrade the chart or stack with the images.
- `ECONNREFUSED` or `ENOTFOUND redis`: Redis is down or unhealthy. `docker compose up -d redis` and check its log.
- Passwords must be URL-safe: they go into each service's `REDIS_URL`.
- Helm and external Redis: create the five users with the chart's `redis/acl-rules.conf` and set one URL per service (evtivity-deployment). `rediss://` with a private CA needs `REDIS_TLS_CA_PEM` or `REDIS_TLS_CA_FILE`.

### E. Payment provider not configured

`payments.provider` starts at `none`. Saving keys does not select a provider.

Confirm: the error code is `PAYMENT_PROVIDER_NOT_CONFIGURED` (400), or webhooks answer 500 `WEBHOOK_NOT_CONFIGURED`. Settings > Payment > General shows the selected provider and which providers are ready.

Fix: enter the provider's keys (Settings > Payment > Stripe or Adyen), then pick it in **Provider for New Payments**. Create the webhooks from the same page. Adyen also needs the company country (Settings > Company Info). The test provider needs `PAYMENTS_ALLOW_SIMULATED=true` (development only). A saved card stays with the provider that created it, so keep the old provider's keys until its payments settle. Full setup: evtivity-integrations.

### F. Ports in use

Compose publishes 5433 (PostgreSQL), 6379 (Redis, loopback only), 7100 to 7104, 8443 and 9229, plus 7107 to 7109 and 9090 with profiles. Every `*_PORT` variable moves only the host port; the containers keep theirs.

Confirm: `docker compose up` reports `port is already allocated` or `address already in use`. `diagnose.sh` lists ports held by other processes. By hand: `lsof -nP -iTCP:<port> -sTCP:LISTEN`.

Fix: stop the other process or container, or move EVtivity with `CSMS_PORT`, `PORTAL_PORT`, `API_PORT`, `OCPP_PORT` or `OCPI_PORT` in `.env`, then `docker compose up -d`. A moved `CSMS_PORT` or `PORTAL_PORT` also needs `CSMS_URL` and `PORTAL_URL` with the new port. A second EVtivity checkout uses the same Compose project name (`evtivity`). Stop one with `docker compose -p evtivity down`, or give it its own `COMPOSE_PROJECT_NAME`, free ports and URLs.

### G. Stale images or volume after an upgrade

Compose builds images from the checkout. After a new tag, `docker compose up -d` without `--build` keeps running the old images.

Confirm: API `/v1/version` differs from `package.json` in the checkout, or the UI lacks a change the release notes list.

Fix: `git status` (clean, at the new tag), then `docker compose up -d --build`.

Stale volume: the data in a volume does not fit the release, for example after a downgrade, a skipped required upgrade step, or a PostgreSQL major version change (`database files are incompatible with server`). Read the release notes for the upgrade path first. For data you must keep, back up first: `docker compose exec postgres pg_dump -U evtivity evtivity > backup.sql`. For disposable data only, and only after the user agrees: `docker compose down --volumes` (deletes all data), then `docker compose up -d`.

### H. No SIM data for a station

Confirm: the station Connectivity tab names the state. The tab and the SIMs page exist only while a SIM provider or **Read Signal from Stations** is on (else `400 SIM_FEATURE_DISABLED`).

Fix, by state:

- Not confirmed: nothing is fetched until a user with access to every site checks the SIM is in the station and clicks **Confirm SIM**.
- Attached to another station: a SIM sits in one station at a time. A user with access to every site detaches it on the SIM page, or corrects the ICCID on the station Details tab.
- Inactive: **Reactivate SIM** on the SIM page. Deactivation never changed the SIM at the provider.
- No provider knows the ICCID: check the ICCID and the provider account (Test Connection), then **Look Up Again**.
- Older data missing: the station tab shows a SIM's data only from its last detach, move or deactivation. The SIM page shows the full history to users with access to every site.

Detail: evtivity-csms (Station Connectivity, SIMs), evtivity-integrations (SIM providers).

### I. Database disk filling up

Every OCPP message is a row in `ocpp_message_logs`, heartbeats included, and every meter reading is a row in `meter_values`. Both grow with the number of connected stations. About 2,000 simulated stations (the demo data, or chaos mode) filled 90 GB on a test network.

Confirm: list the largest tables with `docker compose exec postgres psql -U evtivity evtivity -c "SELECT relname, pg_size_pretty(pg_total_relation_size(relid)) FROM pg_stat_user_tables ORDER BY pg_total_relation_size(relid) DESC LIMIT 10"`.

Fix: lower **OCPP Messages** (`logs.ocppMessage.retentionDays`, default 30) and **Meter Values** (`logs.meterValues.retentionDays`, default 90) in Settings > Data Retention, run fewer simulated stations (every enabled one stays connected, also in standby), or add disk. The daily `log-retention-prune` job deletes the old rows at 03:30 UTC. PostgreSQL reuses the freed space, the files do not shrink.

Detail: evtivity-configuration (Data Retention).

### J. A driver does not get a notification

From v0.1.51 three settings decide each channel, in this order:

1. Notifications > Driver Events: an event switched off is never sent, also when it is mandatory.
2. The Driver Choice card of the event: a Mandatory channel is sent to every driver, whatever they chose.
3. The driver's own choice in the portal or the app (Account > Notifications), else the driver's All switch of that channel.

Confirm: in Notifications > History, a row with `smtp_not_configured` or `twilio_not_configured` means the channel is not set up (Settings > Notifications); no row at all means a setting above stopped it. Account and security messages (password reset, sign-in codes) are always sent.

Detail: evtivity-csms (Notifications), evtivity-portal (Notification Preferences).

### K. A firmware campaign stays Active

A campaign completes when every target station is Installed or Failed. Open the campaign detail page and check the stations still Pending:

- The station is offline: it gets the update when it connects. A station that never connects keeps the campaign Active. Cancel the campaign to stop waiting for it.
- The station is online and never answered the update command: from v0.1.53 the update fails with `CommandTimeout` after 10 minutes online without a firmware status report (the check runs every 5 minutes). The same applies to an update sent from the station's OCPP Commands tab, on OCPP 1.6 and 2.1.
- The station reports a status: follow its progress. Installed and Failed are final.

Detail: evtivity-csms (Firmware Updates).

### L. Secrets setup or a service refuses to start

Compose stores `JWT_SECRET`, `SETTINGS_ENCRYPTION_KEY` and the Redis passwords in the `<project>_secrets` volume on the first start (`secrets-setup`). Each Node service loads them through `load.sh` and exits with a `load.sh:` message when they do not fit.

Confirm: `docker compose ps -a secrets-setup` and `docker compose logs secrets-setup`, or `docker compose logs --tail 20 api`.

- `settings_encryption_key is missing and the database volume already holds data encrypted with another key`: set `SETTINGS_ENCRYPTION_KEY` in `.env` to that key, or restore the secrets volume. Only with the user's agreement: `docker compose down -v` (deletes all data).
- `SETTINGS_ENCRYPTION_KEY in .env or the shell differs from the key stored in the secrets volume`: remove it from `.env`, or set it to the stored key (`./scripts/compose-secrets-env.sh` writes it). Never replace the stored key: it encrypted the stored credentials.
- `Docker Engine 26 or later is required`: check `docker version --format '{{.Server.Version}}'` and update Docker (Docker Desktop 4.29 or later).

Then `docker compose up -d`.

### M. A QR code scan opens the browser, not the app

Phones open the app only for a verified link domain. Check, in order:

- Settings > Company Info > Driver Portal URL is an https address on a public domain. An http or LAN address never opens the app from the camera (expected; the in-app scanner still works).
- `curl -sS -o /dev/null -w '%{http_code} %{content_type}\n' https://<portal host>/.well-known/assetlinks.json` (and `/.well-known/apple-app-site-association`) answers `200 application/json` without a redirect. A 404 means `mobile.app.androidAppLinks` or `mobile.app.iosAppIds` is empty on the CSMS: set them from `npm run app-links` in the app repo. A portal served by your own proxy must forward these two paths to the API.
- The app build lists the host in its brand `linkDomains`, and the iOS App ID has Associated Domains. Android: `adb shell pm get-app-links <package>` shows `verified`; a fingerprint that does not match the signing key leaves it unverified.
- A dynamic QR code that the app shows as **QR code not valid**: the code expired (it changes every few seconds) or the station holds an old address; rotate its secret on the station QR Codes tab.

## 3. After the fix

Run `scripts/diagnose.sh` again and confirm every service is healthy and the symptom is gone. If the problem stays, use the evtivity-report-issue skill with the diagnostics output.

## References

Generated from the website docs. Never edit them. The first line is the live page URL: link it when you answer.

- `references/troubleshooting.md`: field fixes for stuck sessions, stale connector status and `SuspendedEV`.
