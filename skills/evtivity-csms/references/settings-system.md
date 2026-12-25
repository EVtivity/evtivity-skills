Generated from https://www.evtivity.com/docs/csms/settings-system. Do not edit.

# System Settings and Information

See what the CSMS runs with, and set data retention, the list page size and the update check.

## System Information

**Permission:** `settings.system:read` and access to every site.

The **System Information** button at the top of the Settings page opens a read-only dialog with the settings the CSMS processes run with. Type in **Search settings** to find a setting by name or value, or pick a section in **Section** to show one section. **All Sections** shows every section again.

- **Runtime** - version, `NODE_ENV`, `LOG_LEVEL`, and `SEED_DEMO`.
- **Network** - `BIND_IP`, the API host and port, the metrics port, the CSMS and portal URLs, `OCPP_STATION_TLS_URL`, the cookie domain, and the CORS origin. `OCPP_STATION_TLS_URL` is the public `wss://` address stations use for security profiles 2 and 3. `BIND_IP` is the address the Docker Compose ports bind to, such as `192.168.1.234`. The row appears on Docker Compose installs only and is hidden on Helm and AWS installs, which have no bind address.
- **Rate Limits** - the API and sign-in rate limits.
- **Security** - whether `TRUST_PROXY` lists the proxies in front of the API, and the passkey relying party ID (`WEBAUTHN_RP_ID`). **Shared Rate Limits** says whether the API counts its rate limits in Redis, shared by every API replica.
- **OCPP Processes** - the station registration policy, then one group per OCPP process that reported in the last 90 seconds. Each OCPP process reports its own values, so a Helm or AWS install with several OCPP processes lists each of them. A group shows its connected stations, its start time, and the settings it runs with:
  - version and WebSocket compression
  - the TLS listener and port
  - whether a client certificate CA is set
  - the per-IP connection, message and pending sign-in limits
  - whether trusted proxies are set
- **OCPI** - base URL, country code, party ID, and business name.
- **Simulator** - `CSS_MODE`, the action interval, the station limit, and the number of simulator stations.
- **Payments** - the selected payment provider and whether it is ready.
- **SIM Providers** - whether Hologram and 1NCE are on and configured, the days of SIM sessions fetched, and the low signal monitor switch.
- **Station Data Plans** - the number of stations on the Wi-Fi or wired and on the cellular data plan, and the number of sites set to each plan.
- **Integrations** - whether each secret and integration is configured: `JWT_SECRET`, `SETTINGS_ENCRYPTION_KEY`, Stripe, Adyen, SMTP, Twilio, S3, reCAPTCHA, Hubject, Google Maps, the webhook signing secret, the Hologram API key, and the 1NCE client secret.
- **Deployment Values** - the last run of the Helm or AWS CDK settings job: **Last Applied** (when it ran), **Deployment Settings Set** (the number and names of the deployment settings it wrote), and **Ignored Settings**. Each ignored setting is a warning row that names where to set it in the CSMS and says "Ignored; removed in v0.2.0". The section shows names only, never values. Before the first run it says that the Helm or CDK settings job has not run yet. See [Settings in Deployment Values](https://www.evtivity.com/docs/deployment/helm-values#settings-in-deployment-values).

![System Information dialog](https://www.evtivity.com/screenshots/csms/settings-system-information.png)

The dialog never shows secret values. **Configured** only means that a value is set.

The API also offers a response cache flush (`POST /v1/cache/flush`), which empties the response cache that every site shares. It needs `settings.system:write` and access to every site.

## Data Retention

**Permission:** `settings.system:read` / `settings.system:write` and access to every site.

Sets how many days the CSMS keeps each kind of stored data. A prune job deletes older rows at its next run. Without `settings.system:write` the fields are read-only and **Save** is hidden. The fields of the **AI** card also need `settings.ai:write`, else they are read-only. Changes appear on the **History** tab.

The tab starts with a warning: chaos mode and large networks need large storage. Every OCPP message is a row in `ocpp_message_logs` and every meter reading a row in `meter_values`, so both tables grow with the number of connected stations.

![Data Retention tab](https://www.evtivity.com/screenshots/csms/settings-data-retention.png)

| Card | Field | Setting key | Default | Range |
|------|-------|-------------|---------|-------|
| **Operational Logs** | **OCPP Messages** | `logs.ocppMessage.retentionDays` | 30 | 0 to 3,650 |
| **Operational Logs** | **Meter Values** | `logs.meterValues.retentionDays` | 90 | 0 to 3,650 |
| **Operational Logs** | **Domain Events** | `logs.domainEvents.retentionDays` | 30 | 0 to 3,650 |
| **Operational Logs** | **Access Logs** | `logs.access.retentionDays` | 30 | 0 to 3,650 |
| **Operational Logs** | **Worker Job Logs** | `logs.workerJob.retentionDays` | 30 | 0 to 3,650 |
| **Operational Logs** | **Connector Status History** | `logs.portStatus.retentionDays` | 30 | 0 to 3,650 |
| **Operational Logs** | **Station Connection Log** | `logs.connection.retentionDays` | 90 | 0 to 3,650 |
| **Operational Logs** | **Sent Notifications** | `logs.notifications.retentionDays` | 90 | 0 to 3,650 |
| **Operational Logs** | **Load Allocation Log** | `logs.loadAllocation.retentionDays` | 90 | 0 to 3,650 |
| **Operational Logs** | **Vehicle Departures** | `logs.departures.retentionDays` | 365 | 0 to 3,650 |
| **Security and Audit** | **Audit History** | `audit.retentionDays` | 1,095 | 0, or 30 to 3,650 |
| **Security and Audit** | **Sign-In Records** | `logs.loginAudit.retentionDays` | 90 | 0, or 30 to 3,650 |
| **Security and Audit** | **Station Security Events** | `logs.securityEvents.retentionDays` | 365 | 0, or 30 to 3,650 |
| **Sign-In Sessions and Tokens** | **Revoked and Expired Sign-In Tokens** | `refreshTokens.retentionDays` | 30 | 0 to 3,650 |
| **AI** | **AI Assistant Conversations** | `ai.conversationRetentionDays` | 30 | 1 to 3,650 |
| **AI** | **Automatic Insights** | `aiInsights.retentionDays` | 90 | 1 to 3,650 |
| **SIM Data** | **SIM Sessions and Alerts** | `sim.sessions.retentionDays` | 90 | 7 to 730 |

A value of 0 keeps the data forever for the settings whose range starts at 0. The connector status changes that begin or end an outage stay at least 400 days, also when **Connector Status History** is shorter. The uptime figures and the NEVI report need them. See [Data Retention](https://www.evtivity.com/docs/configuration/data-retention) for the tables each setting covers and the prune jobs.

## System

**Permission:** `settings.system:read` / `settings.system:write` and access to every site.

The **System** tab holds the settings of the CSMS installation itself.

### List Page Size

The **List Page Size** card sets how many rows each paged list shows per page, in the CSMS and in the driver portal. The size follows the width of the screen:

| Field | Screen width | Default |
|---|---|---|
| **Desktop** | 1280 pixels and wider | 10 |
| **Tablet** | 768 to 1279 pixels | 10 |
| **Mobile** | Narrower than 768 pixels | 10 |

Each value is a whole number from 5 to 100. Click **Save** to store the changed values. Every user and every driver gets the new size within a minute, without signing in again. When a window crosses a width boundary, the list keeps its first row on screen and shows the page that holds it.

Example: with **Desktop** 25 and **Mobile** 10, a list of 60 sessions has 3 pages on a laptop 1440 pixels wide (60 / 25, rounded up). On a phone it has 6 pages (60 / 10).

Changing these settings needs `settings.system:write` and access to all sites.

### Update Check

The **Update Check** card tells admins when a newer EVtivity CSMS release is out. While **Check for New Releases** is on (the default), the worker reads `https://evtivity.com/csms-version.txt` once a day and when it starts, at most once in 23 hours. Users with `users:write` see a notice on the dashboard when a newer stable release exists. The request comes from the server and sends only its IP address: the browsers of your staff never contact evtivity.com, and no details of your installation are sent. Turn the switch off to stop the request; the dashboard then shows no notice. Deployments can set it with the `system.updateCheckEnabled` deployment setting (Helm `appSettings.system.updateCheckEnabled`, AWS CDK `appSettings['system.updateCheckEnabled']`).

Changing this setting needs `settings.system:write` and access to all sites.
