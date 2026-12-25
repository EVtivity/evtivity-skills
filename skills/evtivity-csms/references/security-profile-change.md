Generated from https://www.evtivity.com/docs/csms/security-profile-change. Do not edit.

# Change a Security Profile

Prepare and change the OCPP security profile of a charging station, and fix a station that does not come back.

Move a station to another security profile, and fix it when it does not come back. For what each profile protects, see [Security Profiles](https://www.evtivity.com/docs/csms/security-profiles).

## Before You Start

You need the permissions `stations:write` and `settings.stationConfig:write`. Prepare what the new profile needs first.

### For Basic Auth and TLS + Basic Auth

Set the same password in the CSMS and on the station. The rules are in [Station Passwords](https://www.evtivity.com/docs/csms/station-passwords). The user name must equal the station ID, including upper and lower case.

### For TLS + Basic Auth and Mutual TLS

1. Give the OCPP server a certificate for the host name the stations connect to. See [TLS Configuration](https://www.evtivity.com/docs/configuration/ocpp-tls#tls-configuration).
2. Set `OCPP_STATION_TLS_URL` to the public `wss://` address, without the station ID. The CSMS sends it to a connected OCPP 2.0.1 or 2.1 station that moves from `ws://` to TLS.
3. Make sure the station trusts the CA of the server certificate. If it does not, install the CA with the station maker's tool. On an OCPP 2.0.1 or 2.1 station you can also click **Install Certificate** on its **Certificates** tab and choose **CSMS Root Certificate**.

### For Mutual TLS

1. Set `OCPP_TLS_CA` to the CA that signs the station certificates. Without it, the OCPP server refuses every Mutual TLS station.
2. Connect the station with TLS + Basic Auth first.
3. Let the station ask for its certificate. On the **OCPP Commands** tab, send `TriggerMessage` with `SignChargingStationCertificate`. For OCPP 1.6, use the API: `POST /v1/ocpp/commands/v16/ExtendedTriggerMessage` with `SignChargePointCertificate`.
4. Sign the request under **CSR Requests** on the **Certificates** page. See [Certificates](https://www.evtivity.com/docs/csms/certificates#csr-requests). The page shows only while **Enable Plug & Charge (ISO 15118)** is on.
5. Wait until the request shows **Installed**, which means the station accepted the certificate.

The CSMS registers the certificate for the station before it sends it, so a lost answer does not lock the station out. The station can then move to Mutual TLS. A certificate that you only copy to the station by hand is not registered, so the CSMS refuses it.

## Change the Profile of a Station

A new station starts with No Auth, Basic Auth or TLS + Basic Auth, which you choose on the **Create Station** page.

1. Open the station and click the **Security** tab.
2. Under **Change profile**, select the new profile.
3. Enter a password if the form asks for one. It does when the station has none yet.
4. On a connected OCPP 2.0.1 station, select the **Network Interface** the station uses.
5. Save, and confirm the change for a connected station.

![Security tab with the Change profile field and the Security Event Log](https://www.evtivity.com/screenshots/csms/station-security-tab.png)

For OCPP 1.6 stations, the tab offers the profiles up to TLS + Basic Auth. Set Mutual TLS with `PATCH /v1/stations/{id}` and `"securityProfile": 3`.

### What Happens on a Connected Station

1. The CSMS stores the upgrade as pending, then sends the new settings and a reset. The log shows **Security Profile Change Sent**.
2. The station restarts and connects with the new profile.
3. The CSMS makes the new profile final. The log shows **Security Profile Upgraded** and **Connected**. From now on, the CSMS refuses the old profile with **Authentication Failed**.

Until step 3, the station can connect with its current profile or with the new one, so a failed upgrade does not lock it out. When the station refuses the change, the pending upgrade ends. When it does not answer, the upgrade stays pending, because the station may use the new profile at its next start. An upgrade to Mutual TLS also deletes the stored password. The log is the **Security Event Log** on the same tab, and the details of each entry show the old and the new profile.

> An OCPP 1.6 station resets at once, which can end a running charging session. Change its profile while nobody is charging. OCPP 2.0.1 and 2.1 stations are asked to wait until they are idle.

### Differences Between OCPP Versions

- **OCPP 2.1:** the CSMS writes a new network connection profile with the higher profile (`SetNetworkProfile`), puts it first in `NetworkConfigurationPriority`, and resets the station when idle. A station that does not trust the CSMS server certificate, or that holds no client certificate for Mutual TLS, rejects the change.
- **OCPP 2.0.1:** the same steps, with the **Network Interface** you select: **Wired 0** (the default) to **Wired 3**, or **Wireless 0** to **Wireless 3**. The new network profile holds the address the station connects on now, or `OCPP_STATION_TLS_URL` when moving from `ws://` to TLS. It also holds the station's message timeout (30 seconds when the station does not report one). From No Auth, the CSMS first sets the station password.
- **OCPP 1.6:** the CSMS sets `SecurityProfile` with `ChangeConfiguration` and resets the station. Some OCPP 1.6 stations disconnect as soon as they get the new profile and return with it. OCPP 1.6 has no command for the address. When the station moves from `ws://` to `wss://`, also check the address on the station.

Through the API, an upgrade of a connected OCPP 2.0.1 station needs `ocppInterface` (`Wired0` to `Wired3`, `Wireless0` to `Wireless3`) in `PATCH /v1/stations/{id}` or `PATCH /v1/css/stations/{stationId}`. Without it the API answers `400 VALIDATION_ERROR`. The CSMS records the address a station connects on at each connection. Until it has one, the upgrade answers `400 STATION_ENDPOINT_URL_UNKNOWN` (see [Error Codes](https://www.evtivity.com/api-reference/error-codes#sites-stations)).

### Offline Stations

For an offline station, the CSMS saves the new profile directly and sends nothing. Set the same profile, address and password or certificate on the station itself. Until then the station cannot connect.

### Lower a Profile

The CSMS does not lower the profile of a connected station. Lower profiles are disabled while the station is online, and the API answers `400 SECURITY_PROFILE_DOWNGRADE`. OCPP itself allows at most a step from profile 3 to 2, and only on stations that have turned it on.

To go back, change the profile at the station first. Once the station is offline, choose the same profile in the CSMS. A station that returns from Mutual TLS to a password needs a new password.

## When a Station Does Not Come Back

A station that cannot connect with the new settings should fall back to its previous connection. The upgrade then stays pending. Click **Cancel upgrade** to drop it.

If the station stays offline, open the **Security Event Log** and look for **Authentication Failed**. The details name the reason:

| Reason in the details | What to do |
|---|---|
| `SP2 requires TLS` or `SP3 requires TLS` | The station connects without TLS. Set its address to `wss://`. Behind a load balancer that ends TLS, set `OCPP_TRUSTED_PROXY_CIDRS`. Mutual TLS needs a direct TLS connection to the OCPP server. |
| `Missing credentials` or `Invalid password` | Set the same password in the CSMS and on the station. |
| `Username does not equal ChargingStationId` | Set the station's user name to its station ID. |
| `Too many failed password attempts` | Fix the password on the station, then wait 60 seconds. |
| `No client certificate presented` | The station has no client certificate, or it does not send it. |
| `Client certificate rejected` | The certificate has expired, or the CA in `OCPP_TLS_CA` did not sign it. |
| `Client certificate serial not registered for this station` | The CSMS does not know this certificate, or it was revoked or refused. Let the station ask for a certificate again, as in [For Mutual TLS](#for-mutual-tls). |
| `No client CA configured (OCPP_TLS_CA)` | Set `OCPP_TLS_CA` on the OCPP server. |

No entry at all means that the connection did not reach the sign-in check. Check the address with the station ID, the network, and whether the station trusts the server certificate.

## Next Steps

- [Security Profiles](https://www.evtivity.com/docs/csms/security-profiles)
- [Station Passwords](https://www.evtivity.com/docs/csms/station-passwords)
- [Certificates](https://www.evtivity.com/docs/csms/certificates)
