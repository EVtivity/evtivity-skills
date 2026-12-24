Generated from https://www.evtivity.com/docs/csms/settings. Do not edit.

# Settings

Configure company info, marketing, legal documents, notifications, sustainability, payments, integrations, security, API keys, firmware, station configurations, smart charging, AI, data retention, and system.

## Overview

The Settings page contains all system-wide configuration organized into tabs. Each tab requires a specific permission to view and edit. The Settings nav item is hidden when a user has no settings permissions.

No settings tab and no settings API read returns a stored secret, such as an API key, password, token or certificate. This holds for every user, whatever their permissions. Most secret fields that hold a value stay empty and show **Configured**. Leave it empty to keep the stored value, or type a new value to replace it when you save. Where a secret can be cleared, **Remove stored value** removes it when you save. The API returns each secret as `null` with a flag that says whether it is stored, for example `smtp.passwordConfigured` or `secretKeyConfigured`.

![Settings page with its tabs](https://www.evtivity.com/screenshots/csms/settings.png)

## Settings by Tab

| Tab | What you set | Page |
|---|---|---|
| **Company Info** | Set the company name, address, currency, tax calculation, price display and PDF branding. | [Company Settings](https://www.evtivity.com/docs/csms/settings-company) |
| **Notification** | Set up email, SMS, webhooks and the email layout. | [Notification Settings](https://www.evtivity.com/docs/csms/settings-notifications) |
| **Payment** | Set up the payment provider, holds, prepaid RFID cards, dynamic QR codes and site payouts. | [Payment Settings](https://www.evtivity.com/docs/csms/settings-payments) |
| **Payment** | Set the invoice options, the seller details and the bank details that invoices print. | [Invoice Settings](https://www.evtivity.com/docs/csms/settings-invoices) |
| **Integrations & Features** | Set up OCPP, stations, reservations, RFID cards, fleets, guest charging, station messages and outside services. | [Integration and Feature Settings](https://www.evtivity.com/docs/csms/settings-integrations) |
| **Integrations & Features** | Set the PKI provider, the certificate renewal and the OCSP hosts of Plug & Charge. | [Plug & Charge Settings](https://www.evtivity.com/docs/csms/settings-plug-and-charge) |
| **Integrations & Features** | Set the messages on the station screens, their language, their templates and the maintenance message. | [Station Message Settings](https://www.evtivity.com/docs/csms/settings-station-messages) |
| **Integrations & Features** | Connect Amazon S3, Cloudflare R2, Wasabi or MinIO for images, documents and reports. | [Storage Settings](https://www.evtivity.com/docs/csms/settings-storage) |
| **Security** | Set up reCAPTCHA, MFA, single sign-on, password rules, and sessions. | [Security Settings](https://www.evtivity.com/docs/csms/settings-security) |
| **API Keys** | Create, limit and revoke the API keys for programmatic access to the REST API. | [API Key Settings](https://www.evtivity.com/docs/csms/settings-api-keys) |
| **AI** | Choose the AI providers and set up the assistant, support, automatic insights, MCP, budgets and alerts. | [AI Settings](https://www.evtivity.com/docs/csms/settings-ai) |
| **AI** | Set the model, the limits and the scope of automatic insights, and the background AI workers. | [Automatic Insight Settings](https://www.evtivity.com/docs/csms/settings-ai-insights) |
| **Data Retention**, **System** | See what the CSMS runs with, and set data retention, the list page size and the update check. | [System Settings and Information](https://www.evtivity.com/docs/csms/settings-system) |

These tabs show only to users with access to all sites: Company Info, Marketing, Legal Documents, Notification, Sustainability, Integrations & Features, Security, AI, Data Retention, System and **History**. The **History** tab lists the changes to the settings and needs `audit:read`.

## Marketing

**Permission:** `settings.system:read` / `settings.system:write`

Google Analytics tracking configuration.

- **Portal GTAG Measurement ID** - Google Analytics measurement ID for the driver portal (e.g., `G-XXXXXXXXXX`).
- **CSMS GTAG Measurement ID** - Google Analytics measurement ID for the operator dashboard.

## Legal Documents

**Permission:** `legalDocuments:read` / `legalDocuments:write`, and access to all sites.

The **Legal Documents** tab holds the legal documents that drivers see in the portal and the app: the **Terms of Service**, the **Privacy Policy** and up to 18 documents you add. You add, rename, reorder and archive documents, publish each document as a version, choose whether drivers must accept or acknowledge it, and see how many drivers accepted each version. Every document starts at **Show Only**, so drivers are not asked until you change it. See [Legal Documents](https://www.evtivity.com/docs/csms/legal-documents).

## Sustainability

**Permission:** `settings.system:read` / `settings.system:write`

Parameters for CO₂ emissions calculations on the sustainability report.

- **Grid Emission Factor (kg CO₂/kWh)** - kg CO₂ per kWh from the grid (default 0.386).
- **EV Efficiency (miles/kWh)** - miles per kWh for electric vehicles (default 3.3).
- **Gasoline Emission Factor (kg CO₂/gallon)** - kg CO₂ per gallon of gasoline (default 8.887).
- **Average Vehicle MPG** - average miles per gallon for gasoline vehicles (default 25.4).

## Firmware Campaign

**Permission:** `settings.firmware:read` / `settings.firmware:write`

Embeds the Firmware Campaigns page. Create and manage firmware update campaigns that push firmware to stations matching target filters (site, vendor, model). See [Firmware Campaigns](https://www.evtivity.com/docs/csms/firmware-updates) for details.

## Station Configurations

**Permission:** `settings.stationConfig:read` / `settings.stationConfig:write`

Embeds the Configuration Templates page. Create templates of OCPP configuration variables and push them to groups of stations. See [Configuration Templates](https://www.evtivity.com/docs/csms/station-configurations) for details.

## Smart Charging

**Permission:** opening the tab needs `settings.smartCharging:read`. Templates need `smartCharging:read` / `smartCharging:write`. Changing the ISO 15118 card needs `settings.system:write` and access to all sites.

The tab starts with the **ISO 15118 Charging Profiles** card, the charging profiles the CSMS sends when an ISO 15118 EV reports its charging needs:

- **Send Profiles from Charging Needs** - sends a charging profile built from the charging needs the EV reports, such as its energy request and departure time (default on). While it is off, the CSMS sends no such profile. Turning it off asks you to confirm. Setting `smartCharging.iso15118Enabled`.
- **Default EV Maximum Power (W)** - the EV power limit a profile assumes when the EV reports none, a whole number of watts from 1 to 10000000 (default 22000). The maximum power of the connector still applies. Setting `smartCharging.defaultMaxPowerW`.

See [EV Charging Needs](https://www.evtivity.com/docs/csms/smart-charging-needs#ev-charging-needs).

![ISO 15118 Charging Profiles card](https://www.evtivity.com/screenshots/csms/settings-smart-charging-iso15118.png)

Below the card, the tab embeds the Smart Charging Templates page. Create charging profile templates with time-of-day power schedules and push them to stations. See [Smart Charging](https://www.evtivity.com/docs/csms/smart-charging) for details.

## Conformance

See [Conformance Testing](https://www.evtivity.com/docs/csms/conformance-testing) for full documentation on the OCPP conformance test runner embedded in this tab.
