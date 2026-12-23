Generated from https://www.evtivity.com/docs/csms/load-management-setup. Do not edit.

# Set Up Load Management

Create the hierarchy, turn on load management and set station priorities and budgets.

## Configure Load Management

### Step 1: Create the Electrical Hierarchy

1. Navigate to the site detail page.
2. Open the **Load Management** tab.
3. Click **Add Panel** to create your first electrical panel. Enter:
   - Panel name
   - Breaker rating (amps)
   - Continuous Load (%) (optional, the site country default when empty)
   - Voltage (V)
   - Number of phases
   - Feeding phases (a single-phase sub-panel under a three-phase panel, optional)
   - Fed by transformer (optional)
4. Within the panel, click **Add Circuit** to create circuits. Enter:
   - Circuit name
   - Breaker rating (amps)
   - Continuous Load (%) (optional, the site country default when empty)
   - Circuit voltage (single-phase panels, optional, the panel voltage by default)
   - Phase connections (three-phase panels, **Auto** uses all panel phases)
5. On each circuit, click **Add Station** and pick the stations it feeds. **Remove** on the station pane takes the station off the circuit after a confirmation. The station is not deleted. Stations of the site on no circuit show under **Unmanaged**. Run the [Charging Limit Check](https://www.evtivity.com/docs/csms/load-management-limit-methods#run-the-charging-limit-check) on each station you add.
6. Add unmanaged loads to panels or circuits if applicable.
7. Add the site's transformers and link them to their panels (see [Transformers](https://www.evtivity.com/docs/csms/load-management-electrical#transformers)).
8. Add batteries and solar arrays and their connection points (see [Battery and Solar](https://www.evtivity.com/docs/csms/load-management-battery-solar#battery-and-solar)).

A panel also has a **Safety Margin (kW)**, held back from its capacity, and an **Oversubscription Ratio** from 1 to 3 (default 1). A station that takes the panel past the ratio is refused (`400 OVERSUBSCRIPTION_EXCEEDED`). Click **Add Sub-Panel** to place a panel under a **Parent Panel**.

![Add Station dialog of a circuit](https://www.evtivity.com/screenshots/csms/site-load-management-assign-station.png)

### Step 2: Enable Load Management

1. In the Load Management tab, toggle **Enable Load Management**.
2. Select an allocation strategy:

| Strategy | Behavior |
|----------|----------|
| Equal Share (API: `equal_share`) | Distributes available power equally among stations with active sessions. Stations hitting their max cap get capped and surplus is redistributed. |
| Priority Based (API: `priority_based`) | Every session first gets its station minimum. Then stations are grouped by priority (1-10, default 5) and higher priority groups get first claim, with an equal share within each group. On a circuit, the sessions of a priority group are ranked by the **Load Management Priority** of their tariffs next (see [Tariff Load Priority](https://www.evtivity.com/docs/csms/load-management-tariffs#tariff-load-priority)). When the minimums do not fit, the station with the lowest priority stops first. Among stations of the same priority, a car that reported an earlier departure keeps its power longer. |
| Departure Aware | Plans the charging of fleet vehicles so each is ready by its departure, within the site capacity and at the lowest electricity price. Shown while the **Fleet Charging** setting is on. Set the **Finish Buffer (Minutes)**, 0 to 180, to finish charging that long before each departure. See [Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-charging). Not available while a panel of the site is delegated to a Local Controller. |

3. Save the configuration.

Some chargers keep a running session at the default limit it started with (OCPP 1.6 firmware before errata 3.8). On such a charger, a session that already charges when you turn load management on is not held by load management until it ends: the station counts at its rating, and the site's operators get the **Charging Station Not Load Managed** alert.

### Step 3: Set Station Priorities and Minimums

1. In **Electrical Infrastructure**, select a station in the tree. The station pane shows **Type** and **Max Power** on one row, then **Allocated** on its own row while load management gives the station a limit. A bar under it shows **Draw** on the left, **Limit** (the allocated limit) in the middle and **Max** (the station's max power) on the right. Without an allocated limit, **Max Power** shows the draw beside it and the bar shows the draw against the max power. The limit settings follow. The badge and message under the header show the station's [limit status](https://www.evtivity.com/docs/csms/load-management-monitor#station-limit-status).
2. Set the **Priority** (1 = lowest, 10 = highest, default 5). It orders power in the Priority Based strategy. In every strategy it decides which sessions are paused first and resumed first, and under Priority Based the tariff **Load Management Priority** comes next. The field shows only while the saved strategy is **Priority Based**.
3. On a station with a DC EVSE, optionally set **Min Power (kW)**: the least power a DC session there keeps. Leave it empty for no minimum.

Min Power applies to DC EVSEs only. On a station with AC and DC EVSEs it applies only to a DC session. An AC session needs no Min Power, because it always gets 0 A or at least 6 A per phase, the lowest current the charging pilot signal offers (IEC 61851-1, SAE J1772). The field does not show on a station without a DC EVSE, and the CSMS refuses a value there with `LOAD_MIN_POWER_DC_ONLY`.

Min Power is 0 to 1000 kW and at most the station's max power. When you save it, the CSMS adds the Min Power of every DC station under each circuit, panel, transformer and DC unit fuse above the station. When the sum is more than the continuous capacity of one of them, it refuses the value with `LOAD_MIN_POWER_EXCEEDS_CAPACITY` and names it.

When the 6 A floors and the Min Power values do not fit, load management pauses sessions at 0 A or 0 W, lowest priority and newest first, and resumes them when power frees up. See [How Load Management Shares Power](https://www.evtivity.com/docs/csms/load-management-sharing#when-cars-do-not-fit-pausing).

## Balancing Mode

The station pane has a **Balancing** select:

- **Station Shares One Limit** (default): load management sends one limit for the whole station, which the station firmware divides among its EVSEs its own way.
- **Separate Limit per EVSE**: load management gives each charging EVSE its own share, so it holds each session's limit itself.

**Limit Method** next to it decides which OCPP profile carries the limit. **Save** sends both picks together. See [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods) for the methods offered with each balancing mode and for the Charging Limit Check.

An AC session with a tariff current limit gets its own EVSE limit in either mode. Under Priority Based, so does every session of a station whose charging sessions have different tariff priorities (see [Tariff Load Priority](https://www.evtivity.com/docs/csms/load-management-tariffs#tariff-load-priority)). A station that refuses an EVSE limit stays balanced per EVSE. Load management sends the limit again after a wait (30 seconds, doubling up to 5 minutes) and counts the station at its rating meanwhile.

## Station Unit Budgets

On a station with [units](https://www.evtivity.com/docs/csms/station-units) (a master box with extenders, for example), each unit has a **Fuse Rating**: the rating of the box's fuse or breaker, shared by its charging EVSEs. Select the unit in the **Electrical Infrastructure** tree to set it.

- **Fuse Rating per Phase (AC)**: 7.5 to 1000 A, on 1 or 3 phases (the circuit's phases by default).
- **Power Rating (DC)**: 0.01 to 5000 kW.
- **Continuous Load (%)**: the share of the rating the box may carry continuously, 50 to 100. Leave it empty to use the default of the site's country, as for circuits.

Load management keeps each box at its **Continuous Load (%)** of its rating. For example, at 80 percent a 32 A fuse allows 25.6 A, and 25.6 A shared by two charging cars gives each 12.8 A. At 100 percent the same fuse allows 32 A, 16 A for each car. On an AC box, the fuse rating times the percent must reach the 6 A a car needs, or the CSMS refuses it. For example, 7.5 A at 80 percent gives 6 A.

A unit whose EVSEs mix AC and DC takes no fuse rating. An EVSE of the other kind cannot be moved into a unit with a fuse rating (`UNIT_LOAD_BUDGET_EVSE_KIND_MISMATCH`).

How the fuse rating is held depends on the balancing mode:

- **Separate Limit per EVSE**: each box is held under its fuse with one limit per EVSE. Such a station takes EVSE Default Limits only (see [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods#which-methods-are-offered)).
- **Station Shares One Limit**: the station gets one limit, capped at a box's fuse while that box's EVSE ratings together pass it. The station still shares its limit between its EVSEs its own way.

The station pane lists the **EVSE Limit Profiles** grouped by unit. Each unit starts with one summary line: its name, then its total against its continuous limit and the share used, for example "Total 12.8 / Max 25.6 A" and "50 % Used". The EVSEs of the unit follow, one row each.

Unit fuse ratings also count in the oversubscription check of the panel: a unit counts at the lower of its EVSE ratings and its continuous limit.

## Requirements

- Stations must be on a circuit to take part in load management (**Add Station** on the circuit).
- Stations on no circuit show under **Unmanaged** and are excluded from allocation.
- The station must be online to receive power limit commands.
- Set a max power on every connector. A connector without one is capped at its equal share of the circuit, not at its rating, and counts at the continuous capacity of its circuit. OCPP 2.1 stations fill in the max power from their configuration report. For OCPP 1.6 stations, set it on the station **EVSE & Connectors** tab, where a **Max power unknown** badge marks the missing value. See [Max power](https://www.evtivity.com/docs/csms/stations#evse--connectors).
- OCPP 1.6, 2.0.1 and 2.1 stations are supported (command translation handles version differences).
