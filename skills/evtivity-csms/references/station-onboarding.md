Generated from https://www.evtivity.com/docs/setup/station-onboarding. Do not edit.

# Station Onboarding

Register a new charging station in EVtivity CSMS and bring it online for the first time.

This guide walks through onboarding a brand-new charging station: creating its record in the CSMS, configuring credentials, pointing the station at the CSMS endpoint, and verifying it goes online.

EVtivity does not auto-create station records when an unknown station tries to connect. Every station must be registered first; otherwise the WebSocket upgrade request is rejected with HTTP 404. This is intentional: it prevents random hardware from joining your network.

## Before You Start

- The station's **identifier** (the OCPP charge point ID, often printed on a label, e.g. `CS-001`).
- The station's **OCPP version**: 1.6, 2.0.1 or 2.1.
- The **security profile** the station is configured for: No Auth, Basic Auth, TLS + Basic Auth or Mutual TLS. See [Security Profiles](https://www.evtivity.com/docs/csms/security-profiles).
- For Basic Auth and TLS + Basic Auth: a **password** for the station to authenticate with.
- For Mutual TLS: a **client certificate** that the CSMS has registered for the station. A new station gets it after it first connects with TLS + Basic Auth.
- The site you want the station assigned to (required in the dashboard, optional in the API).
- The `stations:write` permission.

## Step 1: Create the Station Record

In the dashboard you must provide **Station Name**, **Site**, **OCPP Version**, and **Security Profile** (plus a password for Basic Auth and TLS + Basic Auth). Everything else is optional: vendor/model/firmware metadata fills in from the first BootNotification, and EVSE/connector rows are auto-created from the first StatusNotification. Pre-defining hardware just gives the dashboard something to render before the station first reports.

The steps below use the dashboard. To create stations through the REST API or from a CSV file, see [Add Stations by API or CSV](https://www.evtivity.com/docs/setup/station-bulk-onboarding).

1. Go to **Stations** in the CSMS dashboard.
2. Click **Create Station**.
3. Fill in:
   - **Station Name** (required): must match what the station will report at the WebSocket URL path (e.g. `/CS-001`). Use 1 to 128 letters, digits and `* - _ = : + | @ .`, without spaces.
   - **Site** (required): the site the station belongs to, for grouping and policy inheritance.
   - **OCPP Version** (required): 1.6, 2.0.1 or 2.1 (defaults to 1.6, as most field hardware is still 1.6).
   - **Security Profile** (required): No Auth, Basic Auth, or TLS + Basic Auth.
   - **Password** (Basic Auth and TLS + Basic Auth): the password the station authenticates with.
   - **Model** (optional, auto-populated from BootNotification).
   - **Latitude** and **Longitude** (optional).

   EVSEs and connectors are auto-created from the first StatusNotification. To pre-define them (type, max power), open the station's **EVSE & Connectors** tab and click **Create EVSE**. Do this when you want the dashboard populated immediately or when the firmware doesn't emit a StatusNotification per connector at boot.
4. Click **Create**, or **Save and Create Another** to add the next station of the same kind.

![Create Station form with name, site, OCPP version and security profile](https://www.evtivity.com/screenshots/csms/stations-create.png)

The station now exists in `charging_stations` with `onboarding_status = pending`. With the `open` registration policy it becomes `accepted` at its first BootNotification (see Step 4).

## Step 2: Set the Station's Credentials

For No Auth, skip this step. The station connects with no credentials. **Lab use only.** Do not run No Auth in production.

For Basic Auth and TLS + Basic Auth:

Open the **Security** tab on the station detail page, click **Change Password**, enter the password, and click **Save Password**. Passwords are 16 to 40 characters for OCPP 2.1 and 16 to 20 for OCPP 1.6, using letters, digits, and `* - _ = : + | @ .`. The password is hashed with argon2 before being stored.

You can also click **Rotate Credentials** on the same tab while the station is online. The CSMS generates a fresh 20-character random password and sends it to the station: `SetVariables(SecurityCtrlr.BasicAuthPassword)` for OCPP 2.1, `ChangeConfiguration(AuthorizationKey)` for OCPP 1.6. It waits up to 35 seconds for the station to accept and saves the new hash only on success. The Security Event Log on the same tab records the rotation.

To move a connected station to a higher security profile later, see [Change a Security Profile](https://www.evtivity.com/docs/csms/security-profile-change).

For Mutual TLS, start the station with TLS + Basic Auth. The CSMS accepts only a client certificate that it has registered for the station, and the station requests it over that first connection. Then follow [For Mutual TLS](https://www.evtivity.com/docs/csms/security-profile-change#for-mutual-tls).

## Step 3: Point the Station at the CSMS

In the station's configuration UI (varies by vendor, but every OCPP station has one), set the central system URL:

| Profile | URL pattern |
|---|---|
| No Auth / Basic Auth | Docker Compose: `ws://<csms-host>:7103/<stationId>`. Kubernetes: `ws://ocpp.<your-domain>/<stationId>` |
| TLS + Basic Auth / Mutual TLS | `wss://<csms-host>:8443/<stationId>` |

The trailing `/<stationId>` is critical: that's how the auth middleware identifies the station. It must match exactly (case-sensitive) what you registered in Step 1.

For Basic Auth and TLS + Basic Auth, the station also needs the username and password. Convention is `username = stationId`, password = the value from Step 2. Some firmwares ask for them as a separate Basic Auth pair; others bake them into the URL like `wss://CS-001:password@host/CS-001`.

In Kubernetes deployments the OCPP service exposes:
- `ocpp.<your-domain>` for plain WS (port 80, upgraded to 443 if TLS terminates at the gateway)
- A separate LoadBalancer on port 8443 for direct TLS (when `ocpp.tls.enabled=true`)

## Step 4: Approve the Station (Default Behavior)

With the default registration policy, a new station stays in `pending` until you approve it. Go to **Stations**, open the pending station and click **Approve**. See [Approve or Reject a Station](https://www.evtivity.com/docs/setup/station-approval).

## Step 5: Verify It's Online

1. **Dashboard**: the station's row should show **Online** (green dot) within seconds of the first successful boot.
2. **OCPP Commands tab**: `BootNotification`, `Heartbeat`, and `StatusNotification` rows should appear in the inbound message log.
3. **EVSE & Connectors tab**: connector rows reflect the actual hardware (auto-created from the first `StatusNotification` if you didn't pre-define them). Auto-created connectors have no max power. OCPP 2.1 stations fill it in from their configuration report. For OCPP 1.6 stations, edit the EVSE to set it, or load management cannot cap the connector at its rating.
4. **Send a test command**: real stations support the `TriggerMessage` OCPP command. On the station detail page, open the **OCPP Commands** tab, pick `TriggerMessage` from the command list, set the requested message to `StatusNotification`, and click **Send**. The station re-emits a `StatusNotification` immediately so you can confirm round-trip CSMS-to-station messaging works.

## Next Steps

- [A Station Does Not Connect](https://www.evtivity.com/docs/troubleshooting/station-does-not-connect) when the station does not come online.
- [Stations](https://www.evtivity.com/docs/csms/stations) for the connector status model and operational state.
- [Load management](https://www.evtivity.com/docs/csms/load-management) and [Pricing](https://www.evtivity.com/docs/csms/pricing) for site-level configuration that applies once the station is online.
