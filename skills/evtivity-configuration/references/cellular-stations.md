Generated from https://www.evtivity.com/docs/configuration/cellular-stations. Do not edit.

# Cellular Stations

The recommended OCPP configuration for charging stations on cellular data plans, why each value was chosen, and how to apply it.

## Overview

A station on a cellular data plan pays for every byte, and the carrier network drops idle connections sooner than a Wi-Fi or wired network does. EVtivity has a **Cellular** data plan for these stations: one set of OCPP settings that keeps the connection alive with less data. This page shows the data use and the values. The pages below explain how to apply the values and why they were chosen.

For every value and the data use of both plans, see [Data Usage Defaults](https://www.evtivity.com/docs/configuration/data-usage-defaults).

## In This Section

- [Set Up Cellular Stations](https://www.evtivity.com/docs/configuration/cellular-setup): Pick the Cellular data plan for a site or a station and push its configuration template.
- [Why the Cellular Values](https://www.evtivity.com/docs/configuration/cellular-values): The reason for each value of the Cellular data plan, with the measurements and sources behind it.

## Data Use Per Month

Estimated data use of one station in a 30-day month, with the plan's configuration template pushed.

| Plan | OCPP | Station | Idle uplink | Idle downlink | Charging adds | Total per month | Total with compression |
|---|---|---|---|---|---|---|---|
| Wi-Fi or wired | 1.6 | AC | 3.8 MB | 3.1 MB | 7.0 MB | 13.9 MB | 10.4 MB |
| Wi-Fi or wired | 1.6 | DC | 3.8 MB | 3.1 MB | 6.1 MB | 13.0 MB | 10.3 MB |
| Wi-Fi or wired | 2.0.1 | AC | 5.0 MB | 3.5 MB | 9.0 MB | 17.4 MB | 11.1 MB |
| Wi-Fi or wired | 2.0.1 | DC | 5.0 MB | 3.5 MB | 7.9 MB | 16.4 MB | 11.1 MB |
| Wi-Fi or wired | 2.1 | AC | 5.0 MB | 3.5 MB | 9.0 MB | 17.4 MB | 11.1 MB |
| Wi-Fi or wired | 2.1 | DC | 5.0 MB | 3.5 MB | 7.9 MB | 16.4 MB | 11.1 MB |
| Cellular | 1.6 | AC | 1.6 MB | 0.9 MB | 1.3 MB | 3.8 MB | 3.4 MB |
| Cellular | 1.6 | DC | 1.6 MB | 0.9 MB | 2.9 MB | 5.4 MB | 4.4 MB |
| Cellular | 2.0.1 | AC | 1.6 MB | 0.9 MB | 1.7 MB | 4.2 MB | 3.3 MB |
| Cellular | 2.0.1 | DC | 1.6 MB | 0.9 MB | 3.8 MB | 6.3 MB | 4.1 MB |
| Cellular | 2.1 | AC | 1.6 MB | 0.9 MB | 1.7 MB | 4.2 MB | 3.3 MB |
| Cellular | 2.1 | DC | 1.6 MB | 0.9 MB | 3.8 MB | 6.3 MB | 4.1 MB |

For example, 100 AC stations on OCPP 1.6 use 100 x 13.9 MB = 1,390 MB a month on the Wi-Fi or wired plan. On the Cellular plan they use 100 x 3.8 MB = 380 MB.

These are estimates from a byte model, not measurements of a real station. They assume 4 one-hour AC sessions or 4 DC sessions of 30 minutes a day. A station has 1 EVSE on OCPP 1.6 and 2 EVSEs on OCPP 2.0.1 and 2.1, like the simulator stations. The connection uses TLS 1.3 and TCP over IPv4. Firmware downloads and reconnects are not included. [Data Usage Defaults](https://www.evtivity.com/docs/configuration/data-usage-defaults#data-use-per-month) lists every assumption and the measured message sizes.

Station vendors report 20 to 150 MB a month for AC stations, firmware included. For DC stations with a screen or payment terminal they report 200 MB to 2 GB ([Simbase](https://simbase.com/industries/ev-charging), [IoT SIM data guide](https://simfalcon.ie/guides/how-much-data-iot-sim/)). Most of that is firmware, vendor messages and the station's own services. The OCPP part is what the plan controls.

## Settings

| Setting | Cellular | Wi-Fi or wired | OCPP 1.6 key | OCPP 2.0.1 and 2.1 variable |
|---|---|---|---|---|
| Heartbeat interval (seconds) | 3600 | 900 | `HeartbeatInterval` | `BootNotification` interval |
| AC: reading interval while charging (seconds) | 300 | 60 | `MeterValueSampleInterval` | `SampledDataCtrlr.TxUpdatedInterval` |
| AC: values while charging | `Energy.Active.Import.Register`, `Power.Active.Import` | `Energy.Active.Import.Register`, `Power.Active.Import`, `Current.Import` | `MeterValuesSampledData` | `SampledDataCtrlr.TxUpdatedMeasurands` |
| DC: reading interval while charging (seconds) | 60 | 30 | `MeterValueSampleInterval` | `SampledDataCtrlr.TxUpdatedInterval` |
| DC: values while charging | `Energy.Active.Import.Register`, `Power.Active.Import`, `SoC` | `Energy.Active.Import.Register`, `Power.Active.Import`, `Current.Import`, `SoC` | `MeterValuesSampledData` | `SampledDataCtrlr.TxUpdatedMeasurands` |
| Idle reading interval (seconds) | 0 (off) | 900 | `ClockAlignedDataInterval` | `AlignedDataCtrlr.Interval` |
| Idle reading values | `Energy.Active.Import.Register` | `Energy.Active.Import.Register` | `MeterValuesAlignedData` | `AlignedDataCtrlr.Measurands` |
| Values at transaction end | `Energy.Active.Import.Register` | `Energy.Active.Import.Register` | `StopTxnSampledData` | `SampledDataCtrlr.TxEndedMeasurands` |
| CSMS ping interval (seconds) | 240 | 120 | Not a station setting | Not a station setting |
| Station ping interval (seconds) | 240 | 300 | `WebSocketPingInterval` | `OCPPCommCtrlr.WebSocketPingInterval` |
| Transaction message attempts | 5 | 3 | `TransactionMessageAttempts` | `OCPPCommCtrlr.MessageAttempts` (instance `TransactionEvent`) |
| Transaction message retry interval (seconds) | 120 | 60 | `TransactionMessageRetryInterval` | `OCPPCommCtrlr.MessageAttemptInterval` (instance `TransactionEvent`) |
| Queue all messages while offline | true | false | Not in OCPP 1.6 | `OCPPCommCtrlr.QueueAllMessages` |
| Offline threshold (seconds) | 300 | 60 | Not in OCPP 1.6 | `OCPPCommCtrlr.OfflineThreshold` |
| Message timeout (seconds) | 60 | 30 | Not in OCPP 1.6 | `OCPPCommCtrlr.MessageTimeout` (instance `Default`) |
| Reconnect back-off minimum / random range / repeat times | 15 / 30 / 5 | 5 / 10 / 5 | Not in OCPP 1.6 | `OCPPCommCtrlr.RetryBackOffWaitMinimum`, `RetryBackOffRandomRange`, `RetryBackOffRepeatTimes` |
| Energy register without phases | true | false | Not in OCPP 1.6 | `SampledDataCtrlr.RegisterValuesWithoutPhases` |
| Idle readings only while idle | true | false | Not in OCPP 1.6 | `AlignedDataCtrlr.SendDuringIdle` |

The first nine rows are plan settings in the CSMS. It sends the first eight at every boot and uses the ninth, the CSMS ping interval, itself. A DC station gets the DC rows (see [AC and DC stations](https://www.evtivity.com/docs/configuration/data-usage-defaults#ac-and-dc-stations)). The others are in the plan's configuration templates. See [Data Usage Defaults](https://www.evtivity.com/docs/configuration/data-usage-defaults#plan-settings) for the setting keys.

## Next Steps

- [Set Up Cellular Stations](https://www.evtivity.com/docs/configuration/cellular-setup) to put your stations on the Cellular plan
- [Station Connectivity](https://www.evtivity.com/docs/csms/station-connectivity) to follow the SIM and the connection of a station
- [Data Usage Defaults](https://www.evtivity.com/docs/configuration/data-usage-defaults) for every setting key and message size
