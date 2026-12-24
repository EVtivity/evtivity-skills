Generated from https://www.evtivity.com/docs/integrations/sim-providers. Do not edit.

# SIM Providers

Connect the SIM provider of your cellular stations to see their SIM status, data sessions and SIM alerts.

A SIM provider account lets the CSMS show the SIM status, the cellular data sessions and the SIM alerts. Each cellular station shows them on its **Connectivity** tab, beside the station's own OCPP connects and disconnects. The [SIMs](https://www.evtivity.com/docs/csms/sims) page shows them for each SIM. Hologram and 1NCE are the supported providers.

Configure it under **Settings > Integrations & Features > SIM Providers**.

![SIM Providers settings](https://www.evtivity.com/screenshots/csms/settings-sim-providers.png)

The feature is off by default. While Hologram, 1NCE and **Read Signal from Stations** are all off, the CSMS calls no SIM provider and sends no SIM related OCPP request. The station pages then show no **Connectivity** tab and no ICCID field, and the **SIMs** page is hidden. Turning any one of them on shows them.

Both providers can be on at once. The CSMS looks up a station's ICCID at Hologram first, then at 1NCE. A station may report the 20-digit ICCID with its check digit. The CSMS finds the 1NCE SIM either way.

For the station side (Refresh, Confirm SIM, the timeline and the network reset), see [Station Connectivity](https://www.evtivity.com/docs/csms/station-connectivity). For the SIM records (import, export, attach, detach and deactivate), see [SIMs](https://www.evtivity.com/docs/csms/sims). A SIM can also sit in a payment terminal with its own cellular connection. See [Payment Terminals](https://www.evtivity.com/docs/integrations/payment-terminals).

## In This Section

- [Connect Hologram](https://www.evtivity.com/docs/integrations/hologram): Connect your Hologram account to the CSMS and learn which data it delivers.
- [Connect 1NCE](https://www.evtivity.com/docs/integrations/1nce): Connect your 1NCE account to the CSMS and learn which data it delivers.
- [Station Signal](https://www.evtivity.com/docs/integrations/station-signal): The settings that read the cellular signal from a station and report when it is low.

## Permissions

| Action | Needs |
|---|---|
| View the SIM Providers settings | `settings.integrations:read` and access to every site |
| Save the settings, Test Connection | `settings.integrations:write` and access to every site |

The settings apply to every site. A user with access to some sites only sees a note instead of the settings, and the API answers `404` to that user.

## History Windows

Each provider keeps SIM data for a limited time and reports a session with a delay. The CSMS uses a fixed history window and reporting delay for each provider.

| Provider | How far back | Reporting delay | Why |
|---|---|---|---|
| Hologram | 88 days | 6 hours | Hologram's usage API refuses a start more than three calendar months back. The shortest three calendar months are 89 days, and the CSMS keeps a 1-day margin. The CSMS also limits every request to three calendar months. |
| 1NCE | 7 days | 1 hour | 1NCE does not document how long its API keeps data, and the 1NCE Portal deletes logging data after 7 days. |

Sessions younger than the reporting delay show as **Pending**. Click **Refresh** again after the delay to fetch them.

### How the CSMS Picks the Limit

A Refresh period, from the **Period** select or **Custom Range**, on a station's **Connectivity** tab or on a SIM page, reaches back at most as far as this limit:

- Once a Refresh has found the SIM's provider, the window of that provider applies. With Hologram and 1NCE both on, a Hologram SIM can refresh up to 88 days back and a 1NCE SIM up to 7 days back.
- Before the provider is known (the first Refresh looks it up), or while the SIM's provider is turned off, the shortest window of the providers that are on applies. With both on, that is 7 days.
- On a station's **Connectivity** tab before a SIM is attached, the window of the SIM that the station reported applies.

A custom range is still at most 31 days long. The retention of **SIM Sessions and Alerts** in **Settings > Data Retention** also limits it. Periods past either limit are disabled, with the reason below the select.

## Session History

| Setting | Default | Range | Effect |
|---|---|---|---|
| **Default Refresh Period (Days)** | 7 | 1 to 31 | The period preselected next to **Refresh** on a station's **Connectivity** tab and on a SIM page. A person can pick another period or a custom date range there. |

How long sessions and SIM alerts are kept (90 days by default, 7 to 730) is set in **Settings > Data Retention** under **SIM Sessions and Alerts**. Sessions include cell IDs, which show roughly where a station was online.

The CSMS keeps sessions and SIM alerts only for SIMs someone refreshed, on a station's **Connectivity** tab or on the SIM page. It never fetches them on its own.

## Data Use

- The CSMS calls the SIM provider only when a person clicks **Refresh**, **Test Connection** or **Reset Network**. No schedule, background job, station event or incoming webhook calls it. Opening a station's **Connectivity** tab, the **SIMs** list or a SIM page fetches nothing, and a CSV import calls no provider.
- While **Read Signal from Stations** is on, each **Refresh** sends one OCPP request to the station, at most once a minute per station. It uses a small amount of the station's cellular data when the station connects over cellular. Nothing reads a station when it connects or when the tab opens.
- The low signal monitors are configuration, sent when the alert is saved and when a station connects. They read nothing.

## Error Codes

The SIM routes answer with the `SIM_*` and `STATION_HAS_SIM` codes listed under [Sites & Stations](https://www.evtivity.com/api-reference/error-codes#sites-stations) in the error code reference.

## Next Steps

- [Station Connectivity](https://www.evtivity.com/docs/csms/station-connectivity) to refresh and read the data of a station
- [SIMs](https://www.evtivity.com/docs/csms/sims) to import and attach your SIMs
