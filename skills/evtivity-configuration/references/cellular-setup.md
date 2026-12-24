Generated from https://www.evtivity.com/docs/configuration/cellular-setup. Do not edit.

# Set Up Cellular Stations

Pick the Cellular data plan for a site or a station and push its configuration template.

On this page you put a site or a station on the Cellular data plan and push the matching configuration template.

## Before You Start

- You need `sites:write` to set the plan of a site, and `stations:write` to set the plan of a station.
- You need `settings.stationConfig:write` to push a template.
- The connector types of your stations are set, because the CSMS picks the AC or DC values from them. See [AC and DC Stations](https://www.evtivity.com/docs/configuration/data-usage-defaults#ac-and-dc-stations).

## Pick the Cellular Plan

A station uses the first plan that applies:

1. The plan set on the station.
2. **Cellular** when a SIM attachment is confirmed on the station. See [Confirm SIM](https://www.evtivity.com/docs/csms/station-sim#attach-and-confirm-the-sim).
3. The plan set on the station's site.
4. **Wi-Fi or Wired**.

Set the plan for a whole site on the site's **Data Plan** tab: **Not Set**, **Wi-Fi or Wired** or **Cellular**. You need `sites:write`. Before you save, the confirmation names how many stations change plan. Stations with their own plan or a confirmed SIM keep theirs. See [Sites](https://www.evtivity.com/docs/csms/site-page#data-plan).

![Data Plan tab of a site with the plan of its stations](https://www.evtivity.com/screenshots/csms/site-data-plan-tab.png)

Set the plan for one station on its **Data Plan** tab. You need `stations:write`. The tab shows the plan the station uses and where it came from: set on the station, a confirmed SIM, the site, or the default. It also shows whether the station gets the AC or the DC values. Choose **Wi-Fi or Wired** or **Cellular** and click **Save**. A plan set on the station wins over a SIM and the site. Choose **Use the Site's Plan** to remove the station's own choice.

When a SIM is detached, the station goes back to its site's plan or the default, unless the station has its own plan.

When a station's plan changes while it is online, it gets the plan's settings at once, the heartbeat interval included. An offline station gets them at its next boot. At every boot the CSMS sends the station its plan's settings again, so a reboot never undoes them.

To change the values of a plan, open **Settings > Integrations & Features > OCPP** and its **Cellular** tab. Each station on the plan gets the new values at its next boot or plan change.

## Which Template to Use

| Station's data plan | Station's OCPP version | Template |
|---|---|---|
| Wi-Fi or wired | 1.6 | Wi-Fi or Wired Data Plan (OCPP 1.6) |
| Wi-Fi or wired | 2.0.1 and 2.1 | Wi-Fi or Wired Data Plan (OCPP 2.0.1 and 2.1) |
| Cellular | 1.6 | Cellular Data Plan (OCPP 1.6) |
| Cellular | 2.0.1 and 2.1 | Cellular Data Plan (OCPP 2.0.1 and 2.1) |

The templates are complete: push the one that matches the station and change nothing.

Push a template from its page in **Configuration Templates**: set the **Target Filter** (site, data plan, vendor or model) and push it to every matching station. A filter on one site reaches all of that site's stations at once. To update a single station, push the template from the station's **Configurations** tab.

Push the template again for a station you add later and for a station whose data plan changes. `GET /v1/stations/{id}/config-drift` lists the template values a station still misses.

## What the CSMS Sends and What the Templates Set

Sent automatically at every boot from the station's plan, with the AC or DC values chosen from the connector types:

- Heartbeat interval
- Reading interval and values while charging (AC or DC)
- Idle readings
- Values at the end of a session

These values live in **Settings > Integrations & Features > OCPP** and the station's data plan, never in a template: a template that names one of them is refused with `400 DATA_PLAN_SETTING_IN_TEMPLATE`, on save and on push.

| OCPP 1.6 key | OCPP 2.0.1 and 2.1 variable |
|---|---|
| `HeartbeatInterval` | `OCPPCommCtrlr.HeartbeatInterval` |
| `MeterValueSampleInterval` | `SampledDataCtrlr.TxUpdatedInterval` |
| `MeterValuesSampledData` | `SampledDataCtrlr.TxUpdatedMeasurands` |
| `StopTxnSampledData` | `SampledDataCtrlr.TxEndedMeasurands` |
| `ClockAlignedDataInterval` | `AlignedDataCtrlr.Interval` |
| `MeterValuesAlignedData` | `AlignedDataCtrlr.Measurands` |

Set by the templates, one per plan per OCPP version:

- Station ping interval
- Offline message queue
- Reconnect back-off
- Message retries
- Offline threshold

| Template | Applies to |
|---|---|
| Wi-Fi or Wired Data Plan (OCPP 1.6) | OCPP 1.6 stations on the Wi-Fi or wired plan, AC and DC |
| Cellular Data Plan (OCPP 1.6) | OCPP 1.6 stations on the Cellular plan, AC and DC |
| Wi-Fi or Wired Data Plan (OCPP 2.0.1 and 2.1) | OCPP 2.0.1 and 2.1 stations on the Wi-Fi or wired plan, AC and DC |
| Cellular Data Plan (OCPP 2.0.1 and 2.1) | OCPP 2.0.1 and 2.1 stations on the Cellular plan, AC and DC |

AC and DC stations share a template because the template values depend on the network connection, not on the charger type. The boot values stay out of the templates because the CSMS picks the AC or DC values for each station.

## Apply the Templates

The station ping, the offline queue, the back-off and the other station-side settings are not in the boot push. They are the same for AC and DC stations. EVtivity ships four configuration templates with them, in **Configuration Templates**:

| Template | OCPP version | Target filter |
|---|---|---|
| Wi-Fi or Wired Data Plan (OCPP 1.6) | 1.6 | Data plan Wi-Fi or wired |
| Cellular Data Plan (OCPP 1.6) | 1.6 | Data plan Cellular |
| Wi-Fi or Wired Data Plan (OCPP 2.0.1 and 2.1) | 2.1, also OCPP 2.0.1 stations | Data plan Wi-Fi or wired |
| Cellular Data Plan (OCPP 2.0.1 and 2.1) | 2.1, also OCPP 2.0.1 stations | Data plan Cellular |

1. Set the data plan of your cellular stations or their sites.
2. Open **Configuration Templates** and the template from [Which Template to Use](#which-template-to-use) for each OCPP version your stations use.
3. Check the matching stations, then push the template. Each station records its result: accepted, rejected or failed.
4. A station that rejects a variable keeps its own value. Check the push result and the station's **Configurations** tab.

Templates are pushed only when you push them. Push the template again after you change a station's plan, and after a firmware update that resets the station settings (`GET /v1/stations/{id}/config-drift` shows it). See [Station Configurations](https://www.evtivity.com/docs/csms/station-configuration-templates).

## Next Steps

- [Station Configurations](https://www.evtivity.com/docs/csms/station-configurations) for the push result and the history of a template
- [Why the Cellular Values](https://www.evtivity.com/docs/configuration/cellular-values) before you change a value of the plan
- [Station Connectivity](https://www.evtivity.com/docs/csms/station-connectivity) to check the SIM and the data sessions of a station
