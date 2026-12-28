Generated from https://www.evtivity.com/docs/csms/station-configuration-templates. Do not edit.

# Configuration Templates

Create a template, push it to many stations and check the result of each one.

A template is a named bundle of configuration values plus a target filter. Each template is bound to a single OCPP version, because the variable model differs.

## Before You Start

- You have the `settings.stationConfig:write` permission. With `settings.stationConfig:read` you can look at templates and pushes.
- The stations are online. A push reaches matching online stations only.

## Create a Template

1. Open **Settings > Station Configurations** and click **Create**.
2. Enter a name and a description, and pick the **OCPP Version**.
3. Click **Add Variable** for each value and fill in the row.
4. Under **Target Filter**, pick the stations. Leave it empty to target all online stations.
5. Click **Create**.

![Create Configuration Template form with the version, the variables and the target filter](https://www.evtivity.com/screenshots/csms/station-configurations-create.png)

A template has these fields:

| Field | Description |
|-------|-------------|
| Name | Operator-facing identifier |
| Description | Free text explaining intent |
| OCPP Version | 1.6 or 2.1 (determines variable encoding). A 2.1 template also applies to OCPP 2.0.1 stations. |
| Variables | Component / variable / value triples with an optional variable instance, such as `Default` for `OCPPCommCtrlr.MessageTimeout` (or key / value pairs for 1.6, which have no instance) |
| Target Filter | Site, vendor, model, station and data plan selectors that combine with AND |

You can preview the matching station count before pushing.

## Push and Track

1. Open the template. The **Matching Stations** tab lists the stations it reaches.
2. Click **Push Config** and confirm.
3. Open the **Pushes** tab to follow the result.

![Template page with the variables and the Push Config button](https://www.evtivity.com/screenshots/csms/station-configurations-template.png)

Once a template is created, the detail page shows the variables and the target filter, and gives you the matching-station preview and push action.

Pushing a template fans out an OCPP `SetVariables` (2.1) or `ChangeConfiguration` (1.6) command to every matching online station. Each push records per-station results so you can audit what happened:

| Per-Station Status | Meaning |
|--------------------|---------|
| Pending | Command queued, not yet acknowledged |
| Accepted | Station applied the change |
| Rejected | Station refused one or more variables; the rejection reason is captured |
| Failed | Communication failure or station offline before timeout |

The **Pushes** tab of the template lists every push that has been initiated against this template.

![Pushes tab with the accepted, rejected and failed stations of each push](https://www.evtivity.com/screenshots/csms/station-configurations-push-history.png)

Click into any push record to see per-station progress with error details for any rejected or failed station.

![Progress of one push with the result of each station](https://www.evtivity.com/screenshots/csms/station-configurations-push-progress.png)

After a successful push the CSMS automatically refreshes the station's configuration view by issuing `GetBaseReport` (2.1) or `GetConfiguration` (1.6). The refreshed values feed the drift-detection step.

## What a Template Cannot Hold

A template cannot hold a value the CSMS sends at every boot from the station's data plan: the heartbeat interval and the meter value settings (`HeartbeatInterval`, `MeterValueSampleInterval`, `MeterValuesSampledData`, `StopTxnSampledData`, `ClockAlignedDataInterval` and `MeterValuesAlignedData` on 1.6; `OCPPCommCtrlr.HeartbeatInterval`, `SampledDataCtrlr.TxUpdatedInterval`, `SampledDataCtrlr.TxUpdatedMeasurands`, `SampledDataCtrlr.TxEndedMeasurands`, `AlignedDataCtrlr.Interval` and `AlignedDataCtrlr.Measurands` on 2.0.1 and 2.1). Creating, editing or pushing a template with one of them fails with `400 DATA_PLAN_SETTING_IN_TEMPLATE`, and the editor names the refused rows. A saved template that holds one of them cannot be pushed until you remove those rows. Change these values in **Settings > Integrations & Features > OCPP** and the station's data plan (see [Data Usage Defaults](https://www.evtivity.com/docs/configuration/data-usage-defaults#plan-settings)). A single command from the station's **OCPP Commands** tab can still set them; the next boot sets the plan value again.

A template cannot hold a station password. Creating, editing, or pushing a template with a credential variable, such as `SecurityCtrlr.BasicAuthPassword` (2.1) or `AuthorizationKey` (1.6), fails with `400 STATION_CREDENTIALS_ROUTE_REQUIRED`. Change passwords on the station's **Security** tab instead (see [Station passwords](https://www.evtivity.com/docs/csms/station-passwords)).

A template cannot change how a station connects either. A template with a security profile or network profile variable, such as `SecurityProfile` (1.6), `SecurityCtrlr.SecurityProfile`, `OCPPCommCtrlr.NetworkConfigurationPriority` or a `NetworkConfiguration` variable (2.1), fails with `400 STATION_SECURITY_ROUTE_REQUIRED`. A push of such a value to many stations can lock them out. Change the security profile on the station instead (see [Changing the security profile](https://www.evtivity.com/docs/csms/station-passwords#changing-the-security-profile)).

## Templates EVtivity Ships

EVtivity ships one template per data plan and OCPP version, with the station-side settings each plan needs: "Wi-Fi or Wired Data Plan (OCPP 1.6)", "Cellular Data Plan (OCPP 1.6)", "Wi-Fi or Wired Data Plan (OCPP 2.0.1 and 2.1)" and "Cellular Data Plan (OCPP 2.0.1 and 2.1)". Each one targets the stations of its plan. You can edit, push or delete them like your own templates. See [Apply the templates](https://www.evtivity.com/docs/configuration/cellular-setup#apply-the-templates).

## Drift Detection

A station's live configuration can drift away from a template, either because someone set a variable directly on the station or because a firmware update reset defaults. EVtivity compares the station's current configuration with every template that targets the station. The station's **Configurations** tab lists each variable whose value differs under **Template Differences**, with the template value, the station value and a link to the template. A value the station never reported shows **Not reported**. It counts these values apart from the differences. The section appears only when there is a difference or an unreported value, and only for users with the permission `settings.stationConfig:read`. The API returns the same list: `GET /v1/stations/{id}/config-drift`. For an OCPP 2.0.1 station, a template variable that OCPP 2.0.1 does not define and the station never reported does not count as drift. To set the template values on this station again, click the send button of the template, for example **Send Wi-Fi Defaults to This Station**. This needs `settings.stationConfig:write` and an online station. **Show What the Station Answered** opens the result. Then click **Refresh from Station**, because the comparison uses the values the CSMS last read. To correct many stations at once, push the template again.

Example: a template sets `ConnectionTimeOut` to 60, and the station reports 30. The list shows `ConnectionTimeOut`, template value 60, station value 30 and the template name. The values the data plan sets at every boot never count as template drift; the **Configurations** tab marks them as coming from the data plan. Of the Free Vend templates of a site, only the ones that apply now count. See [Free Vend](https://www.evtivity.com/docs/csms/free-vend).

## Next Steps

- [Set Up Cellular Stations](https://www.evtivity.com/docs/configuration/cellular-setup) to use the data plan templates
- [Station Configurations](https://www.evtivity.com/docs/csms/station-configurations) to read the values of one station
- [Firmware Updates](https://www.evtivity.com/docs/csms/firmware-updates) to update the firmware of many stations
