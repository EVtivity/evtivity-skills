Generated from https://www.evtivity.com/docs/csms/settings-station-messages. Do not edit.

# Station Message Settings

Set the messages on the station screens, their language, their templates and the maintenance message.

Station display message configuration. Drives the all-state push pipeline that writes context-aware text to OCPP 2.x station displays as the connector and transaction state changes.

- **Enable Station Messages** - master toggle (`stationMessage.enabled`). When on, the CSMS pushes per-state messages to every connected OCPP 2.x station: Available, Occupied, Reserved, Charging, Suspended, Discharging, Faulted, and Unavailable. OCPP 2.0.1 stations show the Suspended and Discharging screens in the Charging state. OCPP 1.6 stations get only the Idle screen as a vendor `DataTransfer`.
- **Pricing Format** - `compact` or `standard` (`stationMessage.pricingFormat`). Controls the format of the `{{pricingDisplay}}` variable inside the Available template.
- **Charging Refresh Interval (seconds)** - per-station refresh threshold for the Charging template during an active session (`stationMessage.charging.refreshSeconds`, default 30). The cron handler ticks every 30 seconds and skips stations whose Charging slot was pushed within this window. Lower values increase OCPP traffic and risk display flicker on slow stations.
- **Event message TTL (seconds)** - how long a message about a refused or stopped session stays on the screen (`stationMessage.eventMessageTtlSeconds`, default 30).
- **Brand Line** - optional first line shown on every state (`stationMessage.brandLine`, the `{{brandLine}}` variable). When it is empty, the screens show no brand line.
- **Display Language** - default language of the station screens (`stationMessage.language`, default `en`): English, German, Spanish, Simplified Chinese, or Traditional Chinese. It picks the template language and formats prices, numbers, the tax rate, times, and the elapsed charging time. A site can set its own language on its Details tab ([Sites](https://www.evtivity.com/docs/csms/sites)).

Saving these settings, a state template, or the company name, support phone, currency, price display, or tax basis updates the screens of every online station within a few seconds. Screens whose text did not change are not sent again.

The Messages tab also includes a per-state template editor. Each state has a template per language, chosen with **Template Language** (defaults to the display language). Each state template is a Handlebars body with a click-to-insert variable picker filtered by state (e.g., `{{energyKwh}}`, `{{costFormatted}}` show up only for Charging, Suspended, and Discharging). A live preview renders the compiled template with sample values in the company currency, the price display, and the chosen language. Save persists to the `station_message_templates` table. Reset reverts that language's template to the default. Templates accept only variables, comments, and `{{#if}}` / `{{#unless}}` blocks on one variable with an optional `{{else}}`. Save refuses a template that uses any other Handlebars feature.

Below the state templates, the list holds the messages a station shows once when the CSMS refuses or stops a session. Each has a template per language:

- **Payment Failed**
- **Payment Required**
- **Guest Unauthorized**
- **Unauthorized**
- **Prepaid Credit Used Up**
- **Fleet Credit Limit Reached**
- **RFID Card Monthly Limit Reached**
- **RFID Card Not Allowed Here** (a fleet RFID card used at a station outside its charge area)
- **Usage Limit Reached** (a session a fleet usage limit stopped)
- The payment terminal prompts **Payment Terminal: Present Credit Card**, **Payment Terminal: Result** and **Payment Terminal: Receipt**

Every install has the default text of each in the five display languages.

OCPP 1.6 stations have no native equivalent. They receive the Idle screen (Available, Occupied, Reserved) as a vendor `DataTransfer`.

Below the templates, the **Maintenance Message** card holds **Default Message** (at most 2000 characters). Station screens show it during a site maintenance window that has no message of its own. It can use the placeholders `{{companyName}}`, `{{siteName}}`, `{{endTime}}`, `{{durationMinutes}}`, and `{{reason}}`. Setting `maintenance.defaultMessageTemplate`. See [Maintenance](https://www.evtivity.com/docs/csms/maintenance).

![Maintenance Message card](https://www.evtivity.com/screenshots/csms/settings-maintenance-message.png)
