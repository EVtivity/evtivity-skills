Generated from https://www.evtivity.com/docs/csms/station-connectivity. Do not edit.

# Station Connectivity

See a cellular station's SIM status, data sessions, SIM alerts and modem signal, and reset its cellular connection.

The **Connectivity** tab on the Station Detail page shows how a cellular station connects: what the SIM provider reports about its SIM and what the station's modem reports about its signal. A timeline shows the station's OCPP connects and disconnects beside its cellular data sessions and SIM alerts.

![Connectivity tab of a cellular station with the provider status of its SIM](https://www.evtivity.com/screenshots/csms/station-connectivity.png)

The tab and the ICCID field on the **Details** tab show only while a SIM provider or **Read Signal from Stations** is on, as does the [SIMs](https://www.evtivity.com/docs/csms/sims) page. Both are off by default. See [SIM Providers](https://www.evtivity.com/docs/integrations/sim-providers) for the settings.

Opening the tab fetches nothing: it shows what was stored by the last **Refresh**.

## In This Section

- [Attach a SIM to a Station](https://www.evtivity.com/docs/csms/station-sim): How the CSMS finds the SIM of a station, and how to confirm or detach it.
- [Connectivity Timeline](https://www.evtivity.com/docs/csms/station-connectivity-timeline): Read the connects, disconnects and SIM events of a station, with the likely cause of each disconnect.

## Before You Start

- You have the `stations:read` permission and access to the station's site. The table below lists what each action needs.
- A SIM provider or **Read Signal from Stations** is on. Both are off by default.
- The station uses a cellular connection, and the CSMS knows its ICCID.

| Action | Needs |
|---|---|
| Open the tab | `stations:read` and access to the station's site |
| **Refresh**, **Look Up Again** | `stations:read` and access to the station's site. A role that cannot hold `stations:write` cannot use them, and the CSMS hides them from it. |
| **Confirm SIM** | `stations:write` and access to every site |
| **Reset Network**, **Detach SIM**, **Read Device Model**, editing the ICCID | `stations:write` and access to the station's site |
| **View SIM** | `sims:read`, and a confirmed attachment or access to every site |

### Refresh

**Refresh** sits at the top of the card. One click reads the SIM provider and, while **Read Signal from Stations** is on, the station. Each part reports its own result line, such as the number of sessions and alerts stored or why it was skipped.

1. Pick a **Period**: the last 1, 3, 7, 14 or 31 days, or the default period from the settings (7 days unless changed). Periods older than the history window of the SIM's own provider (Hologram: 88 days, 1NCE: 7 days) or than the CSMS keeps data are disabled, with the reason below the select. Before the first Refresh finds the provider, or while that provider is turned off, the shortest window of the providers that are on applies. See [History Windows](https://www.evtivity.com/docs/integrations/sim-providers#history-windows).
2. Or click **Custom Range** and pick up to 31 days within that window. Days count in the time zone of the station's site, else the system time zone, and the range cannot end in the future. The dialog shows what is already stored for the chosen days.
3. Click **Refresh**.

The provider part reads the SIM status, then the data sessions and SIM alerts of the period. A period overlapping one fetched before stores each session and alert once. The station part sends one OCPP request: `GetVariables` of the modem (`DataLink`) variables for OCPP 2.0.1 and 2.1, `GetConfiguration` of the configured keys for OCPP 1.6. It runs at most once a minute per station and is skipped for an offline station. The station read uses a small amount of the station's cellular data when the station connects over cellular.

A station can be refreshed 6 times a minute. More answers `429 SIM_PROVIDER_RATE_LIMITED` and the tab shows how long to wait.

## Connectivity Card

The tab opens with one card, **Connectivity**. At the top are **Refresh**, the time the provider status was fetched and the result of the last **Refresh**. Below them the card shows what the provider reports, with **Confirm SIM**, **Reset Network** and **Detach SIM** in the card header and **View SIM** under the notice. **SIM History**, **From the Station** and the **Timeline** follow as their own cards. A role that cannot hold `stations:write` sees the card without **Refresh**.

When no provider data can show, the card says why:

- The station has no ICCID.
- No SIM provider is set up.
- The SIM was not fetched yet.
- No provider knows the SIM. **Look Up Again** asks once more.
- The SIM is attached to another station, or it is inactive.

### Provider Status

Below **Refresh**, the card shows when the provider status was fetched and the SIM as the provider reported it at the last **Refresh**:

| Field | What it shows |
|---|---|
| **Provider**, **State** | **Active**, **Pending**, **Suspended**, **Inactive**, **Deactivated**, **Test** or **Unknown**, with the provider's own state name |
| **In Session** | Whether a data session is open, and since when |
| **Network** | The network with its radio access technology (for example LTE), **Cell ID**, **APN** and **Profile** |
| **Last Session**, **Data This Period** | The data used, with the end of the billing period. For a 1NCE SIM the lifetime data quota, used of total |
| Data limit warning | The SIM used more than 80 percent of the data limit the provider reports. The provider may pause it at the limit |
| **Recent SIM Alerts** | The five newest stored alerts |

Fields the provider does not report are named under the card. SIM alerts arrive only with a **Refresh**: a data limit pause shows after the next Refresh.

## From the Station

While **Read Signal from Stations** is on, this card shows what the station's modem reported at the last **Refresh**, per modem:

- **Signal Strength** with its unit and grade. A value in ASU is shown with its dBm value.
- **In Use**, **Enabled**, **Fallback Link**, **Problem Reported**, **Network Address**, **ICCID**, **IMSI** and **Network Profile Slot**, when the station reports them.

An OCPP 2.0.1 or 2.1 station that has not reported its modem yet shows **Read Device Model**. It asks the station for its full device model (`GetBaseReport`). Click **Refresh** a minute later. For an OCPP 1.6 station the card lists the configuration keys named in the settings as the station reported them.

### Signal Grade

The grade is **Good** at or above the good threshold (default -65 dBm), **Fair** at or above the fair threshold (default -85 dBm) and **Poor** below. These are RSSI thresholds. OCPP does not say which measure a modem reports, so an LTE modem that reports RSRP reads 20 to 30 dB lower and grades lower than its link. The info icon next to the grade says the same.

## Reset Network

**Reset Network** asks the provider to end the station's data session, and the station reconnects to the cellular network. The station can be offline until it reconnects. Click **Refresh** after a few minutes to see the new session.

- It needs a confirmed attachment. Before **Confirm SIM** the button is disabled (`409 SIM_ATTACHMENT_NOT_CONFIRMED` through the API).
- It shows only when the provider supports a network reset.
- One reset per SIM a minute, counted together with the SIM page. A second one answers `429 SIM_PROVIDER_RATE_LIMITED` with the time to wait.
- An inactive SIM cannot be reset (`409 SIM_INACTIVE`).
- For a 1NCE SIM, 1NCE queues the reset and the tab shows **Network reset queued, it runs within a few minutes.** A reset 1NCE refuses shows an error.
- The station **History** tab records each reset (command `SimNetworkReset`) with its outcome.

## Error Codes

The `SIM_*` and `STATION_HAS_SIM` codes are listed under [Sites & Stations](https://www.evtivity.com/api-reference/error-codes#sites-stations).

## Next Steps

- [Attach a SIM to a Station](https://www.evtivity.com/docs/csms/station-sim) when the tab shows no SIM or an unconfirmed one
- [Connectivity Timeline](https://www.evtivity.com/docs/csms/station-connectivity-timeline) to find out why the station disconnected
- [A Station Does Not Connect](https://www.evtivity.com/docs/troubleshooting/station-does-not-connect)
