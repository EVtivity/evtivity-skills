# A Local Controller refuses a station's client certificate

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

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

Every certificate change and the profile 3 list need the admin password again. Detail: evtivity-local-controller (`references/local-controller-troubleshooting.md`, `../evtivity-local-controller/references/local-controller-universal-certificates.md`, `../evtivity-local-controller/references/local-controller-universal-rsa.md`, `../evtivity-local-controller/references/local-controller-certificate-checks.md`).
