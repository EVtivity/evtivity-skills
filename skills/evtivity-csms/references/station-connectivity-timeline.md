Generated from https://www.evtivity.com/docs/csms/station-connectivity-timeline. Do not edit.

# Connectivity Timeline

Read the connects, disconnects and SIM events of a station, with the likely cause of each disconnect.

The **Connectivity** tab of a station ends with the **Timeline** card.

Pick a **Range** (**Last Hour**, **Last 24 Hours**, **Last 7 Days**, **Last 31 Days** or a custom range). The timeline lists, newest first:

- OCPP **Connected** and **Disconnected**
- SIM **Data Session** with its duration, data, network and cell
- SIM alerts: **Data Limit Reached**, **Data Warning**, **Moved to Another Device**, **Device Model Changed**, **First Device**
- **Low Signal** and **Signal Restored**, from the low signal alert
- **SIM Attached** and **SIM Detached**, when a SIM attachment of the station began or ended, with the shortened ICCID, the source and the reason

![Connectivity timeline with SIM and OCPP events grouped by day](https://www.evtivity.com/screenshots/csms/station-connectivity-timeline.png)

Events are grouped by day under a date heading, in the time zone of the station's site. Each row shows the time, an icon for the kind of event, and the event name with its source (**SIM** or **OCPP**). A disconnect also shows its likely cause. One line of details follows.

The note above the timeline says when SIM data was last fetched and that the provider reports a data session only after it closes (Hologram: up to 6 hours later, 1NCE: about 1 hour later).

## Data Coverage

A strip of days shows what is stored for each day:

| Label | Meaning |
|---|---|
| **Has Data** | Fetched, with sessions |
| **No Sessions** | Fetched, without sessions |
| **Partly Fetched** | Part of the day was fetched |
| **Pending** | Within the provider's reporting delay |
| **Not Fetched** | No Refresh covered the day |
| **No Longer Available** | Older than the provider's history or the CSMS retention |

Click a **Not Fetched** or **Partly Fetched** day to open the custom range for it. Runs of days that were not fetched show as one timeline row with **Fetch**.

## Likely Cause of a Disconnect

Each **Disconnected** row shows a likely cause, worked out from stored data when the timeline is read. A disconnect never calls the provider.

| Label | When | What to check |
|---|---|---|
| **Likely Cause: CSMS** | The CSMS restarted, or one of its processes stopped | The station reconnects on its own. Check the CSMS if it did not. |
| **Likely Cause: SIM Account** | A data limit alert was stored for the SIM from 24 hours before to 1 hour after the disconnect | The SIM's data plan at the provider |
| **Likely Cause: Station** | The cellular data session was open across the disconnect | The station and its connection to the CSMS |
| **Likely Cause: Cellular Network** | Within a fetched period, the SIM had no data session at that time | The cellular coverage at the site and the station's antenna |
| **Cause Pending** | The provider has not reported that time yet | Click **Refresh** after the reporting delay |
| **Cause Unknown** | No SIM data is stored for that time | A **Refresh** that covers that day may tell more |
