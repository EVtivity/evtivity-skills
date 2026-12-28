Generated from https://www.evtivity.com/docs/csms/load-management-monitor. Do not edit.

# Monitor Load Management

What each tab of the Load Management tab shows, from the tree and the live view to the allocation chart and the log.

## View Allocation Status

Each tab of the Load Management tab shows part of the status:

- **Electrical Infrastructure**: a tree of transformers, panels, circuits, stations and units, with a search bar. The search keeps everything below an item it finds. Select an item to see its details on the right. The arrows after the item name (**Previous item** and **Next item**) move through the items of the same kind under the same parent, in tree order. For a station, that is every station on the circuits of its panel. The arrows are disabled at the first and last item. Each station in the tree shows its icon in the color of its [limit status](https://www.evtivity.com/docs/csms/load-management-station-status). A selected station shows its badges (**Active Session** and its limit status) with the status message under them, and its limit settings. It also shows the **Station Limit Profiles** and the **EVSE Limit Profiles** it was sent, each with the reason that set the limit.
  - **Power bar**: Visual representation of total available vs. consumed power, with the **Local Supply** credit of batteries and solar as its own segment. Each panel and each transformer has one.
  - **Transformer cards**: Each linked transformer's load against its capacity, per phase for a three-phase transformer.
  - **Per-Phase Utilization**: the measured load on each phase of a three-phase panel, circuit or transformer. Each car counts on the phases it charges on.
  - **Oversubscribed** badge: a panel or circuit shows it beside its **Capacity** when the max power of the stations connected to it is more than its continuous capacity. The badge names the ratio, for example **Oversubscribed 2.23x**. Load management still holds the panel or circuit to its capacity.
  - **Circuit warning**: a circuit that gives less than one vehicle needs shows a warning with both values. See [Set Up Load Management](https://www.evtivity.com/docs/csms/load-management-setup#when-a-circuit-gives-too-little-power).
  - **Safety Margin (kW)** and **Limit After Margin**: a panel or transformer with a safety margin shows both, and its bar shows the load against the limit after the margin.
  - **Stations Above Their Limit**: an alert at the top of **Electrical Infrastructure** that lists the stations that draw more than the limit they accepted. See [Above Its Limit](https://www.evtivity.com/docs/csms/load-management-station-status#above-its-limit).
  - **Charging Limits Not Confirmed**: an alert at the top of **Electrical Infrastructure** while stations whose limits are not in force may put a limit point over its limit. See [The Over Limit Alert](https://www.evtivity.com/docs/csms/load-management-unconfirmed#the-over-limit-alert).
- **No Power Left for Charging**: an alert above the tabs that names each panel or transformer whose safety margin uses up its whole capacity. Load management pauses every station below it. Edit it and enter a smaller safety margin.
- **Live View**: the stations with a charging session, their limits and their sessions.
- **Allocation**: the **Allocation Chart** card with the limits sent over time, the sessions and tariffs, and the CSV export. Below it, the **Allocations** card, a timestamped log of allocation changes. The list loads while its tab is open.
- **Battery and Solar**: each battery and solar array with its supply state, last reading and credit.

Data refreshes every 5 seconds automatically.

## Live View

The **Live View** tab shows one card per station of the site with a charging session. Stations without a charging session are not shown. When no station charges, the tab says so. The tab is read only: change a station in the **Electrical Infrastructure** tab.

![Live View tab with one card per charging station and its sessions](https://www.evtivity.com/screenshots/csms/site-load-management-live-view.png)

Each card shows:

- The station ID and its online state. Under Priority Based, the station **Priority**.
- **Held by**: what holds the station's limit, for example a circuit limit or a tariff current limit.
- A bar with **Draw**, **Limit** (the allocated limit) and **Max** (the station's max power).
- A table with one row per session, with `sessions:read`: **EVSE** (with a **Paused** badge while load management pauses the session), **Draw**, **Limit** (the EVSE limit in A or kW), **Reason** (what set the EVSE limit) and **Started**.
  - **Tariff**, with `pricing:read`: the tariff name, its **Load Management Priority** and its **Max Current** when it has one.
  - **Driver**, with `drivers:read`: the driver's name, linked to the driver.

Under the table, each paused session says why it is paused and until when. A paused car waits at least 15 minutes, or until another session on the same supply ends. After that it resumes as soon as enough power is free.

A session shows **Waiting** when its car waits until the stations on the same supply confirm their limits. Charging then starts by itself.

The cards refresh with the rest of the tab. The tab also holds the **Automatic Simulation** card on a site with simulator stations. See [Automatic Simulation](https://www.evtivity.com/docs/simulator/automatic-simulation).

## Allocation Chart

The **Allocation Chart** shows the limits sent over the last 6 hours, 24 hours or 7 days: one step line per station limit and per EVSE limited on its own, with the site limit as a dashed line. The tooltip names the limit, what set it and the reply. With `sessions:read` the sessions and tariffs of the range are listed below the chart, each linked to its session.

![Allocation Chart with a step line per limit](https://www.evtivity.com/screenshots/csms/load-management-chart.png)

## Allocation Log and Export

Every limit load management sends is logged with:

- The station or EVSE, and the unit.
- The limit in kW, and in A when sent in A.
- What set it, for example circuit limit, tariff current limit, unit budget, paused below 6 A.
- The station's reply: accepted, rejected, not sent, or no reply after 2 minutes.

Two replies name a wait:

- **Accepted, waiting for reading**: the station accepted a lowered limit, and no meter reading shows the car follows it yet.
- **Not sent: waiting for** a station: a higher limit is held until that station's reading arrives.

Session IDs show only with `sessions:read`, tariff names only with `pricing:read`.

**Export CSV** on the Allocation Chart downloads the log of the selected range (at most 31 days). The log keeps entries for 90 days by default (**Load Allocation Log** in **Settings > Data Retention**). See [Data Retention](https://www.evtivity.com/docs/configuration/data-retention). A station limited per EVSE with 16 EVSEs writes up to 17 entries per send, about 5,000 a day.
