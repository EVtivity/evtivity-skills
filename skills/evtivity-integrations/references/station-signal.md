Generated from https://www.evtivity.com/docs/integrations/station-signal. Do not edit.

# Station Signal

The settings that read the cellular signal from a station and report when it is low.

These settings read the cellular signal from a station's modem and report when it is low. Set them under **Settings > Integrations & Features > SIM Providers**.

| Setting | Default | Effect |
|---|---|---|
| **Read Signal from Stations** | Off | Each **Refresh** on a station's **Connectivity** tab also reads the signal from the station's modem: one `GetVariables` request for OCPP 2.0.1 and 2.1, one `GetConfiguration` request for OCPP 1.6. |
| **Low Signal Alert (dBm)** | Empty (off) | OCPP 2.0.1 and 2.1 stations whose modem supports monitoring report when their signal drops below this value. |
| **OCPP 1.6 Signal Keys** | Empty | The configuration keys read from OCPP 1.6 stations, one per line (for example `RSSI`). Each vendor names them differently. At most 20 keys of at most 50 characters. Without keys, a Refresh reads nothing from OCPP 1.6 stations. |
| **Good Signal From (dBm)** | -65 | A signal at or above this value is graded good. |
| **Fair Signal From (dBm)** | -85 | A signal at or above this value is graded fair, below it poor. |

The thresholds range from -140 to -40 dBm, and the good threshold must be above the fair one. **Low Signal Alert** and the OCPP 1.6 keys apply only while **Read Signal from Stations** is on.

## Low Signal Alert

When you save a **Low Signal Alert** value, the CSMS sets a low threshold monitor on the modem signal of connected stations. It does so for each OCPP 2.0.1 and 2.1 station that reports monitoring support for it. A station that connects later gets it when it connects. When the signal drops below the value, the station reports it, and the station's **Connectivity** timeline shows **Low Signal**, then **Signal Restored** when it recovers. Conformance test stations and OCPP 1.6 stations get no monitor.

Clearing the value or turning **Read Signal from Stations** off removes the monitors: at once on connected stations, and on the others when they next connect.

## Next Steps

- [Station Connectivity](https://www.evtivity.com/docs/csms/station-connectivity) to see the signal of a station
