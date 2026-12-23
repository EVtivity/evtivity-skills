Generated from https://www.evtivity.com/docs/csms/load-management-monitor. Do not edit.

# Monitor Load Management

Read the live view, the allocation status, the chart, the log and the station limit status.

## Allocation Log and Export

Every limit load management sends is logged: the station or EVSE, the unit, the limit in kW (and in A when sent in A), what set it (for example circuit limit, tariff current limit, unit budget, paused below 6 A) and the station's reply (accepted, rejected, not sent, or no reply after 2 minutes). Two replies name a wait: **Accepted, waiting for reading** for a lowered limit the station accepted while no meter reading shows the car follows it yet, and **Not sent: waiting for** a station, for a higher limit held until that station's reading arrives. Session IDs show only with `sessions:read`, tariff names only with `pricing:read`.

**Export CSV** on the Allocation Chart downloads the log of the selected range (at most 31 days). The log keeps entries for 90 days by default (**Load Allocation Log** in **Settings > Data Retention**). See [Data Retention](https://www.evtivity.com/docs/configuration/data-retention). A station limited per EVSE with 16 EVSEs writes up to 17 entries per send, about 5,000 a day.

## Allocation Chart

The **Allocation Chart** shows the limits sent over the last 6 hours, 24 hours or 7 days: one step line per station limit and per EVSE limited on its own, with the site limit as a dashed line. The tooltip names the limit, what set it and the reply. With `sessions:read` the sessions and tariffs of the range are listed below the chart, each linked to its session.

![Allocation chart](https://www.evtivity.com/screenshots/csms/load-management-chart.png)

## View Allocation Status

Each tab of the Load Management tab shows part of the status:

- **Electrical Infrastructure**: a tree of transformers, panels, circuits, stations and units, with a search bar. Select an item to see its details on the right. The arrows after the item name (**Previous item** and **Next item**) move through the items of the same kind under the same parent, in tree order. For a station, that is every station on the circuits of its panel. The arrows are disabled at the first and last item. Each station in the tree shows its icon in the color of its [limit status](#station-limit-status). A selected station shows its badges (**Active Session** and its limit status) with the status message under them, its limit settings, the **Station Limit Profiles** and the **EVSE Limit Profiles** it was sent, each with the reason that set the limit.
  - **Power bar**: Visual representation of total available vs. consumed power, with the **Local Supply** credit of batteries and solar as its own segment.
  - **Transformer cards**: Each linked transformer's load against its capacity, per phase for a three-phase transformer.
  - **Oversubscribed** badge: a panel or circuit shows it beside its **Capacity** when the max power of the stations connected to it is more than its continuous capacity, with the ratio, for example **Oversubscribed 2.23x**. Load management still holds the panel or circuit to its capacity.
  - **Charging Limits Not Confirmed**: an alert at the top of **Electrical Infrastructure** while stations whose limits are not in force may put a limit point over its limit. See [The Over Limit Alert](https://www.evtivity.com/docs/csms/load-management-sharing#the-over-limit-alert).
- **Live View**: the stations with a charging session, their limits and their sessions.
- **Allocation**: the **Allocation Chart** card with the limits sent over time, the sessions and tariffs, and the CSV export. Below it, the **Allocations** card, a timestamped log of allocation changes. The list loads while its tab is open.
- **Battery and Solar**: each battery and solar array with its supply state, last reading and credit.

Data refreshes every 5 seconds automatically.

## Station Limit Status

Each load-managed station has one limit status. It tells you whether the station's limit is in force, what load management waits for, and what needs your action. The **Load Management** tab works it out each time it loads. The Dashboard and the metrics show it from the last load management cycle, so they can lag the tab by one cycle, about 10 seconds.

### Colors

| Color | Shape | Meaning |
|---|---|---|
| Green | Check | **Limit in Force**. Every limit of the station is in force. |
| Yellow | Clock | Waiting. Load management waits for a reply, a reading or a check. Nothing is wrong yet. |
| Red | Warning triangle | Needs action. A limit is not in force, or a part of the site is over its limit. |

The status shows in three places:

- **Tree**: the station icon in **Electrical Infrastructure** takes the color and shape of the status. A screen reader reads the status name.
- **Badge**: the station pane header shows the most severe state as a badge.
- **Message**: right under the header, a message in the same color explains the state in three sentences: what happened, what load management does meanwhile, and when it ends. Each other state of the station follows in one sentence. A station with every limit in force shows no message.

![Station limit status in the station pane](https://www.evtivity.com/screenshots/csms/site-load-management-tab.png)

### States

A station can have several states at once. The badge shows the most severe one: red first, then yellow, in the order of this table.

| State | Color | Message |
|---|---|---|
| **Over Limit** | Red | A circuit, panel or transformer this station is on draws more than its limit now, and a limit of this station is not in force. Load management records the breach and keeps sending the missing limits meanwhile. This ends when the draw is within the limit and every limit under that part is in force again. |
| **Limit Refused, Retrying** | Red | The station refused its limit. Load management keeps power reserved for it and sends the limit again after a wait that doubles up to 5 minutes. This ends when the station accepts a limit. |
| **No Reply, Retrying** | Red | The station did not answer its limit in time. Load management counts it at the higher of its old and new limit and sends the limit again meanwhile. This ends when the station accepts a limit. |
| **Session Stop Refused** | Red | The station did not stop a session that kept charging while paused. Load management counts the station at its rating and sends the stop again meanwhile. This ends when the station stops the session. |
| **Other Limit Found** | Red | The station holds a charging profile set outside load management. Load management counts it at its rating meanwhile. This ends when that profile is removed. |
| **Offline, Power Kept** | Red | The station is offline. Load management keeps power reserved for what it may still draw meanwhile. This ends when the station reconnects and accepts its limit. |
| **May Exceed Limit** | Red | A circuit, panel or transformer this station is on could go over its limit if the station drew its full rating, because a limit of this station is not in force. Load management counts the station at its rating and keeps sending its limit meanwhile. This ends when every limit under that part is in force again. |
| **Waiting for Reply** | Yellow | The station has not answered its newest limit yet. Load management counts it at the higher of its old and new limit meanwhile. This ends when the station answers. |
| **Waiting for Reading** | Yellow | The station accepted a lower limit. Load management counts the car at its earlier limit meanwhile. This ends when a meter reading shows the car follows. |
| **Waiting for** a station | Yellow | A higher limit for this station waits for a meter reading from the named station. Load management keeps its current limit meanwhile. This ends when that reading arrives, the session there ends or there is room for both. |
| **Held for Limit Check** | Yellow | A Charging Limit Check runs on the station. Load management sends it no limit and keeps power reserved for it meanwhile. This ends when the check finishes. |

**Over Limit** and **May Exceed Limit** come from the same cause, a limit that is not in force under a circuit, panel or transformer. **Over Limit** means the measured draw of that part is above its limit now. **May Exceed Limit** means the part could go over its limit if the station drew its full rating. When the station has its own cause, such as **Offline, Power Kept** or **Waiting for Reply**, that cause shows first and **May Exceed Limit** follows as the second state. The badge and the message stay red.

**Waiting for** a station shows on a neighbor whose higher limit is held: the label names the station whose reading it waits for, for example **Waiting for CS-0042**. See [How a Charging Point Counts](https://www.evtivity.com/docs/csms/load-management-sharing#how-a-charging-point-counts).

When a limit of the station was reset, **Waiting for Reply** names the cause: "The station rebooted, its limit was cleared, or settings changed. Load management counts it at its rating and sends its limit again meanwhile. This ends when the station accepts its limit." The CSMS cannot tell these three causes apart, so the message names all three.

The **EVSE Limit Profiles** table names **Waiting for Reading** under the reason of an EVSE whose lowered limit waits for a reading.

### Monitoring

The Grafana **Business Metrics** dashboard shows the **Stations by Limit Status** panel: the load-managed stations in each state, from the last cycle of each site. The alert **Station Waiting for a Reading** fires when a station accepted a lowered EVSE limit more than 15 minutes ago and no meter reading shows its car follows it, for 5 minutes. Raises beside such a station wait until the reading arrives. The Dashboard shows the same status per site. See [Load Management](https://www.evtivity.com/docs/csms/dashboard#load-management) on the Dashboard page.

## Live View

The **Live View** tab shows one card per station of the site with a charging session. Stations without a charging session are not shown. When no station charges, the tab says so. The tab is read only: change a station in the **Electrical Infrastructure** tab.

Each card shows:

- The station ID and its online state. Under Priority Based, the station **Priority**.
- **Held by**: what holds the station's limit, for example a circuit limit or a tariff current limit.
- A bar with **Draw**, **Limit** (the allocated limit) and **Max** (the station's max power).
- A table with one row per session, with `sessions:read`: **EVSE** (with a **Paused** badge while load management pauses the session), **Draw**, **Limit** (the EVSE limit in A or kW), **Reason** (what set the EVSE limit) and **Started**.
  - **Tariff**, with `pricing:read`: the tariff name, its **Load Management Priority** and its **Max Current** when it has one.
  - **Driver**, with `drivers:read`: the driver's name, linked to the driver.

The cards refresh with the rest of the tab. The tab also holds the **Automatic Simulation** card on a site with simulator stations. See [Automatic Simulation](https://www.evtivity.com/docs/simulator/overview#automatic-simulation).
