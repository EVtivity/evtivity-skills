Generated from https://www.evtivity.com/docs/integrations/hologram. Do not edit.

# Connect Hologram

Connect your Hologram account to the CSMS and learn which data it delivers.

On this page you connect your Hologram account, so the CSMS can show the status and data sessions of your SIMs.

## Before You Start

- You need `settings.integrations:write` and access to every site.
- You have a Hologram account with the Editor role or higher.

## 1. Create an API Key

In the Hologram Dashboard, open the API page of your account settings and create an API key. The key needs the Editor role or higher.

## 2. Enter the Account

1. Turn on **Enable Hologram**.
2. Enter the **Organization ID**: the numeric ID of your Hologram organization, 1 to 15 digits.
3. Enter the **API Key**.
4. Click **Save**.

The CSMS stores the API key encrypted. No user can read it back: the field shows **Configured** when a key is stored. It never appears in logs, and the settings audit log records it as `<redacted>`.

## 3. Test the Connection

Click **Test Connection**. It uses the saved values, so save your changes first. On success it shows the number of SIMs in the organization. When the stored organization has no SIMs but the API key also reaches other organizations that have SIMs, it lists them so you can check the organization ID.

Test Connection runs at most 6 times a minute. While Hologram asks the CSMS to slow down, the test answers `429 SIM_PROVIDER_RATE_LIMITED` with the time to wait.

## Hologram Data

- Hologram reports a data session only after it closes, up to 6 hours later. The newest 6 hours show as **Pending** until then.
- The CSMS fetches Hologram sessions up to 88 days back. Hologram refuses older periods, so a Refresh cannot fetch them. See [History Windows](https://www.evtivity.com/docs/integrations/sim-providers#history-windows).
- A SIM alert (data limit reached, data warning, the SIM moved to another device, device model changed, first device) reaches the CSMS only with a Refresh.
- When Hologram answers `429`, the CSMS calls Hologram again only after the wait it gives, at most one hour (60 seconds when it gives none).

## Next Steps

- [Station Connectivity](https://www.evtivity.com/docs/csms/station-connectivity) to fetch the data sessions of a station
- [Station Signal](https://www.evtivity.com/docs/integrations/station-signal) to read the cellular signal from your stations
