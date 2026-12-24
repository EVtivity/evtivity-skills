Generated from https://www.evtivity.com/docs/csms/station-configurations. Do not edit.

# Station Configurations

What a station's configuration is, where you see it, and how to push it to many stations.

A charging station's behavior comes almost entirely from its configuration. The configuration says which authorization tokens it accepts, how often it samples meter values and whether it allows offline transactions. It also says what the station shows on its display and how it negotiates power. With the configuration you change how your stations work without a firmware update.

EVtivity CSMS keeps configuration values in templates. A _template_ targets a part of your stations. You push it to them, and you can check that they still have its values.

![Station configurations list](https://www.evtivity.com/screenshots/csms/station-configurations.png)

## In This Section

- [Configuration in OCPP 1.6 and 2.1](https://www.evtivity.com/docs/csms/station-configuration-models): How OCPP 1.6 keys and OCPP 2.1 components and variables describe the settings of a station.
- [Configuration Templates](https://www.evtivity.com/docs/csms/station-configuration-templates): Create a template, push it to many stations and check the result of each one.
- [OCPP 1.6 Configuration Keys](https://www.evtivity.com/docs/csms/station-configurations-ocpp16): Every standard key of an OCPP 1.6 station.
- [OCPP 2.1 Components &amp; Variables](https://www.evtivity.com/docs/csms/station-configurations-ocpp21): Every component and variable of an OCPP 2.1 station.

## Configuration of One Station

Individual station configuration is visible on the station detail page under the **Configurations** tab. This is where you read or push configuration to a single station rather than an entire fleet slice.

![Station Configurations tab](https://www.evtivity.com/screenshots/csms/station-configurations-tab.png)

- **View**: read-only table of every variable the station is reporting, sourced from the most recent `NotifyReport` (2.1) or `GetConfiguration` response (1.6).
- **Refresh from Station**: re-issue the read so the table reflects the latest station state. The CSMS sends `GetBaseReport` (2.1) or `GetConfiguration` (1.6) and updates the table when the station replies. The screenshot above shows the table after a refresh has populated it from the live station.
- **Push Configuration**: push a single template to this one station. Useful for ad-hoc tuning or testing a template against one station before rolling it out fleet-wide. Clicking the button opens a dialog where you choose a template that matches the station's OCPP version.

![Station Push Configuration dialog](https://www.evtivity.com/screenshots/csms/station-configurations-push-dialog.png)

After a successful push, the same auto-refresh runs so the table immediately reflects the new values.

### Instanced Variables

OCPP 2.1 components and variables can have an instance name. The table keeps one row per component, component instance, variable, variable instance, EVSE, connector, and attribute type. For example, `DeviceDataCtrlr.ItemsPerMessage` has the instances `GetReport` and `GetVariables`, and the table shows them as two rows with their own values. The CSMS splits large `GetVariables` requests by the `ItemsPerMessage[GetVariables]` value, and drift detection compares the top-level `Actual` row a template sets.

## Data Plan of One Station

The **Data Plan** tab is next to the **Configurations** tab. It shows the data plan the station uses, **Wi-Fi or Wired** or **Cellular**, and whether the station gets the AC or the DC values. It also shows where the plan came from: set on the station, a confirmed SIM, the site, or the default. Choose a plan, or **Use the Site's Plan** to remove the station's own choice, and click **Save** (`stations:write`). See [Pick the Cellular plan](https://www.evtivity.com/docs/configuration/cellular-setup#pick-the-cellular-plan).

## Configuration, Smart Charging and Firmware

Configuration management is one of three independent OCPP write paths in the CSMS. Don't confuse them.

| Feature | OCPP Command | What It Changes |
|---------|--------------|-----------------|
| Station Configurations | `SetVariables` / `ChangeConfiguration` | Operating parameters (auth, timers, intervals, vendor flags) |
| Smart Charging | `SetChargingProfile` | Power delivery schedules |
| Firmware Campaigns | `UpdateFirmware` | Station software image |

A station can have all three pushed at once. They don't interact at the protocol level, and each tracks its own pushes.

## Next Steps

- [Configuration Templates](https://www.evtivity.com/docs/csms/station-configuration-templates) to set the same values on many stations
- [Data Usage Defaults](https://www.evtivity.com/docs/configuration/data-usage-defaults) for the values the CSMS sends at every boot
