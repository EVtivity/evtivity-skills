# More fixes

Hand-written part of the evtivity-troubleshoot skill (not generated from the website). The decision tree in `SKILL.md` sends each symptom here by its letter. Work from evidence as `SKILL.md` says: confirm with the listed check, then fix, and ask the user before anything that deletes data.

## H. No SIM data for a station

Confirm: the station Connectivity tab names the state. The tab and the SIMs page exist only while a SIM provider or **Read Signal from Stations** is on (else `400 SIM_FEATURE_DISABLED`).

Fix, by state:

- Not confirmed: nothing is fetched until a user with access to every site checks the SIM is in the station and clicks **Confirm SIM**.
- Attached to another station: a SIM sits in one station at a time. A user with access to every site detaches it on the SIM page, or corrects the ICCID on the station Details tab.
- Inactive: **Reactivate SIM** on the SIM page. Deactivation never changed the SIM at the provider.
- No provider knows the ICCID: check the ICCID and the provider account (Test Connection), then **Look Up Again**.
- Older data missing: the station tab shows a SIM's data only from its last detach, move or deactivation. The SIM page shows the full history to users with access to every site.

Detail: evtivity-csms (Station Connectivity, Attach a SIM to a Station), evtivity-integrations (SIM Providers, Connect Hologram, Connect 1NCE).

## I. Database disk filling up

Every OCPP message is a row in `ocpp_message_logs`, heartbeats included, and every meter reading is a row in `meter_values`. Both grow with the number of connected stations. About 2,000 simulated stations (the demo data, or chaos mode) filled 90 GB on a test network.

Confirm: list the largest tables with `docker compose exec postgres psql -U evtivity evtivity -c "SELECT relname, pg_size_pretty(pg_total_relation_size(relid)) FROM pg_stat_user_tables ORDER BY pg_total_relation_size(relid) DESC LIMIT 10"`.

Fix: lower **OCPP Messages** (`logs.ocppMessage.retentionDays`, default 30) and **Meter Values** (`logs.meterValues.retentionDays`, default 90) in Settings > Data Retention, run fewer simulated stations (every enabled one stays connected, also in standby), or add disk. The daily `log-retention-prune` job deletes the old rows at 03:30 UTC. PostgreSQL reuses the freed space, the files do not shrink.

Detail: evtivity-configuration (Data Retention).

## J. A driver does not get a notification

From v0.1.51 three settings decide each channel, in this order:

1. Notifications > Driver Events: an event switched off is never sent, also when it is mandatory.
2. The Driver Choice card of the event: a Mandatory channel is sent to every driver, whatever they chose.
3. The driver's own choice in the portal or the app (Account > Notifications), else the driver's All switch of that channel.

Confirm: in Notifications > History, a row with `smtp_not_configured` or `twilio_not_configured` means the channel is not set up (Settings > Notifications); no row at all means a setting above stopped it. Account and security messages (password reset, sign-in codes) are always sent.

Detail: evtivity-csms (Driver Choice of Notifications, Sent Notifications), evtivity-portal (Notification Preferences).

## K. A firmware campaign stays Active

A campaign completes when every target station is Installed or Failed. Open the campaign detail page and check the stations still Pending:

- The station is offline: it gets the update when it connects. A station that never connects keeps the campaign Active. Cancel the campaign to stop waiting for it.
- The station is online and never answered the update command: from v0.1.53 the update fails with `CommandTimeout` after 10 minutes online without a firmware status report (the check runs every 5 minutes). The same applies to an update sent from the station's OCPP Commands tab, on OCPP 1.6 and 2.1.
- The station reports a status: follow its progress. Installed and Failed are final.

Detail: evtivity-csms (Firmware Updates).

## L. Secrets setup or a service refuses to start (`references/installation-and-startup.md`)

Compose stores `JWT_SECRET`, `SETTINGS_ENCRYPTION_KEY` and the Redis passwords in the `<project>_secrets` volume on the first start (`secrets-setup`). Each Node service loads them through `load.sh` and exits with a `load.sh:` message when they do not fit.

Confirm: `docker compose ps -a secrets-setup` and `docker compose logs secrets-setup`, or `docker compose logs --tail 20 api`.

- `settings_encryption_key is missing and the database volume already holds data encrypted with another key`: set `SETTINGS_ENCRYPTION_KEY` in `.env` to that key, or restore the secrets volume. Only with the user's agreement: `docker compose down -v` (deletes all data).
- `SETTINGS_ENCRYPTION_KEY in .env or the shell differs from the key stored in the secrets volume`: remove it from `.env`, or set it to the stored key (`./scripts/compose-secrets-env.sh` writes it). Never replace the stored key: it encrypted the stored credentials.
- `Docker Engine 26 or later is required`: check `docker version --format '{{.Server.Version}}'` and update Docker (Docker Desktop 4.29 or later).

Then `docker compose up -d`.

## M. A QR code scan opens the browser, not the app

Phones open the app only for a verified link domain. Check, in order:

- Settings > Company Info > Driver Portal URL is an https address on a public domain. An http or LAN address never opens the app from the camera (expected; the in-app scanner still works).
- `curl -sS -o /dev/null -w '%{http_code} %{content_type}\n' https://<portal host>/.well-known/assetlinks.json` (and `/.well-known/apple-app-site-association`) answers `200 application/json` without a redirect. A 404 means `mobile.app.androidAppLinks` or `mobile.app.iosAppIds` is empty on the CSMS: set them from `npm run app-links` in the app repo. A portal served by your own proxy must forward these two paths to the API.
- The app build lists the host in its brand `linkDomains`, and the iOS App ID has Associated Domains. Android: `adb shell pm get-app-links <package>` shows `verified`; a fingerprint that does not match the signing key leaves it unverified.
- A dynamic QR code that the app shows as **QR code not valid**: the code expired (it changes every few seconds) or the station holds an old address; rotate its secret on the station QR Codes tab.

## N. A Local Controller refuses a station's client certificate

This applies to the EVtivity Local Controller in Universal mode, with certificate sign-in for stations (security profile 3). The station gets HTTP 401 at the WebSocket upgrade from the controller, never reaching the CSMS.

Confirm: on the controller admin page, the Status page row **Refused certificates** shows the count since the controller started, the time of the last refusal and its reason. The container log has each refusal as `station credential refused` with the station identity and reason: `docker logs <controller container> 2>&1 | grep 'station credential refused'`. A profile 3 station that sends no certificate is refused too, but only the log shows it. The counter restarts at 0 with the controller.

Fix, by reason:

- `certificate does not verify`: the certificate does not chain to a CA uploaded under **Station Client CA** on the Certificate page. Upload its root or issuing CA, or have the station send its intermediates (up to 3).
- `certificate not valid now`: renew the station certificate; when it should be valid, check the gateway clock (no grace period).
- `certificate not issued by the station client CA`: the chain ends at a CA no longer uploaded, or uses more than 3 intermediates. Upload the CA again or issue a new certificate.
- `certificate CN is not the station id`: the only CN must equal the station identity, same case.
- `certificate not for client authentication`: issue a certificate with `clientAuth`.
- `certificate O is not the CSO name`: issue one with the **CSO name** as its organization (O), or clear **CSO name** under **Member Certificate Rules**. In EVtivity mode the CSMS sets it: controller page > **Details** > **Station Certificate Organization** (off when empty, `stations:write` and `settings.stationConfig:write`). A change also closes open connections it no longer admits.
- `certificate denied`: its SHA-256 fingerprint is in **Denied certificates**; issue a new certificate.
- `profile 3 member without a valid certificate`: no station client CA is uploaded, or a station listed in **Profile 3 stations** (Members page) sent only a password. A profile 3 station never falls back to a password.
- A password station refused after a CA upload: with a CA set, the controller asks every station for a certificate, and a certificate that fails is refused even with the correct password. Make the station send no client certificate, or one from the uploaded CA.
- A profile 3 station gets 503: the controller has no valid client certificate for the CSMS. The Status row **Profile 3** shows `no controller client certificate` or `controller client certificate expired`. Upload one under **Controller Client Certificate**.
- The CSMS answers 401 for a profile 3 station: the CSMS does not accept the controller's client certificate for that station identity (OCA LC.083). Many CSMSs accept only a certificate whose CN is the station identity: keep that station on a password, or ask the CSMS provider.

- Stations refused after a server certificate upload, before they sign in (Universal mode): read **Served Server Certificates** on the Certificate page. Only `RSA`: an RSA certificate was uploaded under **Station-Facing Server Certificate** and replaced the bootstrap EC certificate. Upload an EC certificate there and the RSA one under **Station-Facing RSA Server Certificate**. Only `EC` and the station supports only RSA: add an RSA certificate (2048 bits or more, key usage `keyEncipherment`). It serves beside the EC one. Otherwise the stations do not trust the CA that signed the certificate: install that CA on them.
- In EVtivity mode the controller requests an EC and an RSA server certificate. With a Local Controller CA the CSMS signs both. Without one, sign both waiting requests, or stations that support only RSA cannot connect.

Every certificate change and the profile 3 list need the admin password again. Detail: evtivity-csms (`references/local-controller-troubleshooting.md`, `references/local-controller-universal-certificates.md`, `references/local-controller-universal-rsa.md`, `references/local-controller-certificate-checks.md`).

## O. A Local Controller holds back CSMS commands or counts a station at its full rating

This applies to the EVtivity Local Controller in Universal mode (EVtivity mode has the same checks, but the EVtivity CSMS never sends these commands). The controller places its station maximum, and on OCPP 2.1 a 0 kW `LocalGeneration` profile, at the station's top stack level (`SmartChargingCtrlr.ProfileStackLevel`, OCPP 1.6 `ChargeProfileMaxStackLevel`). It forwards CSMS commands unchanged, but a command that could lift its limit (a station maximum or `LocalGeneration` profile at or above the top level or on an EVSE other than 0, a profile reusing a controller id, a clear that could remove the controller's limit, `SmartChargingCtrlr.Enabled` not `true`, a network profile or priority change) waits until the other stations leave room for that station at its full rating.

- The CSMS gets CALLERROR `InternalError` (empty description): room did not come before the CSMS timeout (the controller's `OCPPCommCtrlr.MessageTimeout` less 5 s, 25 s by default), every station is held at 0 kW, or the controller could not store its record. Confirm: `docker logs <controller container> 2>&1 | grep 'no room for a lifting call'`. Fix: send the command again when fewer cars charge. To lower a station, send a station maximum below its top stack level on EVSE 0: it goes out at once and caps the station.
- A station under **Members at their rating** on the Status page counts at its full rating and takes power from the others. Fix by the reason: `a CSMS profile at its top stack level overrides the controller` (have the CSMS clear it or send it below the top level), `the CSMS turned smart charging off` (set `SmartChargingCtrlr.Enabled` to `true` from the CSMS, the controller does not set it back), `the CSMS changed its network settings` (check the station's network profile points at the controller, it clears on reconnect), `no readable top stack level` or `refuses a profile at its top stack level` (station firmware, ask the maker). `controller limit not yet confirmed`, `waiting before the controller limit goes out again` and `a CSMS call that could lift the limit is going out` clear by themselves after a read.
- **Repeated CSMS lifts** names a station whose CSMS sent 3 or more lifting commands in the last hour, often a CSMS that clears charging profiles it did not set. The controller re-sends its limit at most 6 times an hour, so the station stays at its full rating in between. Fix the CSMS setting so it clears only its own profiles.
- An unknown action name gets `NotImplemented`, and a CSMS command still queued when the CSMS has timed out is dropped without a reply: both are expected.

Detail: evtivity-csms (`references/local-controller-troubleshooting.md`, `references/local-controller-limit.md`, `references/local-controller-universal-limits.md`).
