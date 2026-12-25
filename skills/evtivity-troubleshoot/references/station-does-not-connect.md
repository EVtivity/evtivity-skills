Generated from https://www.evtivity.com/docs/troubleshooting/station-does-not-connect. Do not edit.

# A Station Does Not Connect

The station stays offline, stays pending, is refused or shows no connectors.

**Station retries forever, never connects.** The auth middleware is rejecting it. Check the **Security Event Log** on the station's **Security** tab (after creation) for **Authentication Failed** entries. The most common causes:

- Station ID mismatch: the URL path doesn't match what you registered. The path is case-sensitive. The CSMS answers 404, and no station's log shows it.
- Wrong password: for Basic Auth and TLS + Basic Auth. The **Security** tab then shows **Password Refused**. Set the same password on the station and in the CSMS. See [Station Passwords](https://www.evtivity.com/docs/csms/station-passwords#password-refused).
- Wrong security profile: station configured for Basic Auth but DB record says TLS + Basic Auth (or vice versa).
- TLS handshake failure: for TLS + Basic Auth and Mutual TLS, missing or invalid certificate chain.

**Station connection fails with HTTP 403.** `onboarding_status = blocked`. Unblock from the dashboard.

**Station connection fails with HTTP 429.** Too many wrong passwords. Fix the password and wait.

**Station connects but BootNotification returns `Pending` and stays there.** Registration policy is `approval-required` and you haven't approved yet. Approve from the **Stations** list filtered by Pending.

**Station goes online briefly, then offline.** One of these is the cause, seen from the CSMS:

- It received no message or ping from the station for two heartbeat intervals.
- It received no OCPP message for three heartbeat intervals.
- It received nothing for three ping intervals after the station had answered a ping.

Check the configured `HeartbeatInterval` value (returned in the BootNotification response): 900 seconds on the Wi-Fi or wired data plan and 3600 on the Cellular plan (see [Data Usage Defaults](https://www.evtivity.com/docs/configuration/data-usage-defaults#plan-settings)). If the station's firmware doesn't honor that interval, set it explicitly via OCPP `ChangeConfiguration` (1.6) or `SetVariables` (2.1).

**Connectors don't appear after the station is online.** Some 1.6 firmware doesn't emit `StatusNotification` for every connector at boot. Either pre-define EVSEs and connectors with **Create EVSE** on the station's **EVSE & Connectors** tab, or send a `TriggerMessage(StatusNotification)` for each connector ID to force the station to report.
