Generated from https://www.evtivity.com/docs/csms/station-passwords. Do not edit.

# Station Passwords

Change or rotate the Basic Auth password of a station, and what happens after wrong passwords.

The security profile sets how a station proves who it is, whether its connection is encrypted, and whether it checks the CSMS. The four profiles are No Auth, Basic Auth, TLS + Basic Auth and Mutual TLS. See [Security Profiles](https://www.evtivity.com/docs/csms/security-profiles) for what each one protects and which one to use.

## Before You Start

- You have the `stations:write` permission.
- The station uses Basic Auth or TLS + Basic Auth. A Mutual TLS station has no password.
- For an offline station, someone can set the same password on the station itself.

## Password Rules

Basic Auth passwords are 16 to 40 characters for OCPP 2.0.1 and 2.1 and 16 to 20 characters for OCPP 1.6. Allowed characters are letters, digits, and `* - _ = : + | @ .`.

## Change the Password

1. Open the station and select the **Security** tab.
2. Click **Rotate Credentials**. It sets a new random 20-character password that works for every version.
3. To choose the password yourself, enter it under **Change Password** instead, and confirm.

![Security tab with the security profile, the password buttons and the security event log](https://www.evtivity.com/screenshots/csms/station-security-tab.png)

## How the New Password Reaches the Station

When the station is online on Basic Auth or TLS + Basic Auth, the CSMS sends the new password to the station: `SetVariables(SecurityCtrlr.BasicAuthPassword)` for OCPP 2.0.1 and 2.1, `ChangeConfiguration(AuthorizationKey)` with the hex-encoded password for OCPP 1.6. The CSMS saves the new password only after the station accepts it. If the station rejects it or does not answer, the old password stays valid. When the station is offline, the CSMS saves the password but cannot send it. Set the same password at the station, for example with the software of the manufacturer. Until then the station cannot connect. A password command is never queued: if the station disconnects before the command reaches it, the change fails and the old password stays valid.

## Password Refused

**Password Refused** on the **Security** tab means that the station is offline because its last connection used another password. Set the same password on the station and in the CSMS. The next connection with the right password removes the notice.

## Failed Login Throttling

After 5 wrong passwords for one station within 60 seconds, the OCPP server refuses that station for 60 seconds. It answers HTTP 429 with a `Retry-After` header and does not check the password. A station with a wrong password therefore cannot slow down the connections of other stations. The connection log on the station **Security** tab records each refusal as **Authentication Failed** with the reason `Too many failed password attempts`. A station whose last successful login is still cached connects during the lockout. A successful login clears the count. Each OCPP server process keeps its own count.

## Changing the Security Profile

Change the profile under **Change profile** on the station's **Security** tab. A connected station takes the new profile over OCPP. An offline station must be set to match on site. See [Change a Security Profile](https://www.evtivity.com/docs/csms/security-profile-change) for the preparation, the steps, the differences between OCPP versions, and what to do when the station does not come back.

## Other Ways to Set a Password

Change a station password only with **Change Password** or **Rotate Credentials** on the **Security** tab, or through the API with `POST /v1/stations/{id}/credentials`. Change the security profile on the same tab or with `PATCH /v1/stations/{id}`. The generic OCPP command routes refuse a password write with `400 STATION_CREDENTIALS_ROUTE_REQUIRED` (see [Error Codes](https://www.evtivity.com/api-reference/error-codes#sites-stations)):

- `POST /v1/ocpp/commands/v21/SetVariables` with `SecurityCtrlr.BasicAuthPassword`
- `POST /v1/ocpp/commands/v16/ChangeConfiguration` with `AuthorizationKey`
- `POST /v1/ocpp/commands/v21/SetNetworkProfile` with `connectionData.basicAuthPassword`

[Configuration templates](https://www.evtivity.com/docs/csms/station-configurations) cannot hold these variables either.

## Passwords in Logs

The CSMS keeps station passwords out of its logs. The OCPP message log (requests and responses, in both directions) and the API access log show the password as `[redacted]`. A station configuration value that holds a password is stored as `[redacted]`.

## Next Steps

- [Security Profiles](https://www.evtivity.com/docs/csms/security-profiles) to choose how the station signs in
- [A Station Does Not Connect](https://www.evtivity.com/docs/troubleshooting/station-does-not-connect) when the station stays offline after a change
