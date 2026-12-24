---
name: evtivity-troubleshoot
description: "Fix EVtivity failures: a station cannot connect or stays offline, a service or container is down or restarting, migrate failed, sign-in blocked by reCAPTCHA, Redis errors, ports in use, a broken upgrade. Runs a redacted diagnostics script. Use whenever something fails or shows errors. Not for stuck sessions or SuspendedEV (evtivity-guides)."
license: MIT
compatibility: Requires bash, Docker with Docker Compose v2 and curl. Written for Docker Compose installs; the symptoms and fixes also apply to Helm and AWS deployments.
metadata:
  evtivity-version: "0.1.56"
  evtivity-release: "v0.1.56"
  evtivity-commit: "bc9e5310c4eb12cc5b2128bdbdd870575f4036d4"
---

# EVtivity troubleshooting

Not for: field problems on a running network such as a stuck session, a stale connector status or `SuspendedEV` (use evtivity-guides, here `references/session-does-not-end.md`, `references/connector-status-stuck.md`, `references/session-without-power.md`), a session the CSMS could not end (`references/session-not-billed.md`, then evtivity-csms, Bill session), payment setup from scratch (use evtivity-integrations), filing a bug (use evtivity-report-issue).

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

Start at the first symptom that matches and open the fix file it names.

- `migrate` exited with a non-zero code, and api, ocpp and worker are `created` but never start: `references/fix-migrate.md`.
- `secrets-setup` exited with code 1, or api, ocpp or worker exits at start with a `load.sh:` message (settings key differs, Docker Engine 26 required): `references/fix-secrets-setup.md`.
- A port is already allocated, or a container will not bind: `references/fix-ports.md`.
- api, ocpp or worker restarts, and its log shows Redis errors (`WRONGPASS`, `NOPERM`, `ECONNREFUSED ...:6379`): `references/fix-redis.md`.
- The stack is healthy but sign-in fails with `RECAPTCHA_REQUIRED` or `RECAPTCHA_FAILED`: `references/fix-recaptcha.md`.
- A charging station stays offline or reconnects in a loop: `references/fix-station-connection.md`.
- Card payments, guest checkout or webhooks fail with `PAYMENT_PROVIDER_NOT_CONFIGURED` or `WEBHOOK_NOT_CONFIGURED`: `references/fix-payment-provider.md`.
- The problem started after `git pull`, a checkout of a new tag, or an image upgrade: `references/fix-stale-images.md`.
- A cellular station shows no SIM data on its Connectivity tab, or the SIM routes answer `SIM_FEATURE_DISABLED`, `SIM_INACTIVE` or `SIM_ATTACHED_ELSEWHERE`: `references/fix-sim-data.md`.
- The database disk fills up, or Postgres stops with `No space left on device`: `references/fix-database-disk.md`.
- A session is `faulted` with stopped reason `EndRequestFailed` (Session End Failed alert): this is a field problem, not a stack failure. See `references/session-not-billed.md` and bill it with the evtivity-csms skill (Bill session).
- Reports stay `pending`, or the worker log shows `NOPERM` on `report_generate` or `ocpp:conn:*` after an upgrade to v0.1.40: `references/fix-redis.md`.
- A driver does not get a notification (v0.1.51 and later): `references/fix-driver-notification.md`.
- A firmware campaign stays Active, or a station shows Pending for a long time: `references/fix-firmware-campaign.md`.
- A camera scan of a station QR code opens the browser instead of the operator's mobile app: `references/fix-qr-code-app.md`.
- A Local Controller from another vendor (**Extension**: **OCA Standard**): connected OCPP 2.0.1 or 2.1 members join through SetNetworkProfile without the member list, so the controller must admit them in its own setup. Refused messages on its connection and **Unsupported Version** are expected. Handing it a panel fails with `409 LOCAL_CONTROLLER_EXTENSION_UNSUPPORTED`: only the EVtivity Local Controller in EVtivity mode takes a delegated panel. `409 STATION_OFFLINE` on a join: the controller refused the member list or the CSMS could not read it. A lost Universal mode admin password: restart the controller with a new `LC_ADMIN_RESET` value. See evtivity-csms.
- A station behind an EVtivity Local Controller in Universal mode is refused with its client certificate (HTTP 401 from the controller, **Refused certificates** on the controller Status page), a profile 3 station gets 503, or stations no longer connect after a server certificate upload or a **Station Certificate Organization** change: `references/fix-controller-certificate.md`.
- A CSMS gets CALLERROR `InternalError` for a command to a station behind an EVtivity Local Controller in Universal mode, or a station shows under **Members at their rating** or **Repeated CSMS lifts** on the controller Status page: `references/fix-controller-held-commands.md`.
- Stations charge at 0 kW after a Local Controller restart (`HeldChargingProfilesLost`): send each held station's `TxProfile` again, then check the gateway storage. See evtivity-csms.
- Drivers do not see the AI option on a support case, or a case went straight to the team: `references/driver-ai-support.md`.
- None of these: collect diagnostics and use the evtivity-report-issue skill.

## 3. After the fix

Run `scripts/diagnose.sh` again and confirm every service is healthy and the symptom is gone. If the problem stays, use the evtivity-report-issue skill with the diagnostics output.

## References

Generated from the website docs. Never edit them. The first line of each page is its live URL: link it when you answer. To find a page this file does not name, open `references/index.md` (one line per page: file, title, description).

The `references/fix-*.md` files are hand-written: they hold the steps of this skill and are edited here.
