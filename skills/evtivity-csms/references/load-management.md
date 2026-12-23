Generated from https://www.evtivity.com/docs/csms/load-management. Do not edit.

# Load Management

Distribute available power across charging stations within the limits of the site's transformers, panels and circuits, with battery and solar supply and an automatic 10-second control loop.

Start with [How Load Management Works](https://www.evtivity.com/docs/csms/load-management-how-it-works) for a plain overview of the limits it protects, the loop it runs and the rules it follows.

## Overview

Load management prevents electrical infrastructure overload by dynamically distributing available power across charging stations at a site. It models your physical electrical hierarchy (transformers, panels, circuits, unmanaged loads, batteries and solar) and runs a 10-second control loop that sends each station its limit as an OCPP charging profile. The station's [limit method](https://www.evtivity.com/docs/csms/load-management-limit-methods) decides which profile carries it.

Load management is configured per site from the site detail page. [Set Up Load Management](https://www.evtivity.com/docs/csms/load-management-setup) shows the steps. [How Load Management Shares Power](https://www.evtivity.com/docs/csms/load-management-sharing) explains the rules it follows, and [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods) shows how to test a station and pick the profile it follows.

Load management shares power within the limits you enter. It does not replace breakers or correctly sized wiring, so make sure every panel and circuit rating matches the installed equipment. The Load Management tab shows this warning while load management is on.

![Load management tab](https://www.evtivity.com/screenshots/csms/site-load-management-tab.png)

## In This Section

- [Electrical Hierarchy](https://www.evtivity.com/docs/csms/load-management-electrical): How transformers, panels and circuits limit the power of a site.
- [Set Up Load Management](https://www.evtivity.com/docs/csms/load-management-setup): Create the hierarchy, turn on load management and set station priorities and budgets.
- [Single-Phase and Three-Phase Charging](https://www.evtivity.com/docs/csms/load-management-phases): How load management counts the phases a car charges on.
- [Battery and Solar](https://www.evtivity.com/docs/csms/load-management-battery-solar): Add batteries and solar arrays, and report their readings from an energy management system.
- [Tariffs and Load Management](https://www.evtivity.com/docs/csms/load-management-tariffs): How the max current and the priority of a tariff change the power a car gets.
- [Monitor Load Management](https://www.evtivity.com/docs/csms/load-management-monitor): Read the live view, the allocation status, the chart, the log and the station limit status.
- [How Load Management Works](https://www.evtivity.com/docs/csms/load-management-how-it-works): The limits it protects, the loop it runs and the rules it follows.
- [How Load Management Shares Power](https://www.evtivity.com/docs/csms/load-management-sharing): Why a car gets its limit, pauses and resumes.
- [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods): Test a station and pick the OCPP profile that carries its limit.

## Page Tabs

The settings of the site (**Allocation Strategy**, **Enable Load Management** and **Save**) sit at the top of the Load Management tab and apply to every tab below them:

| Tab | What it holds |
|---|---|
| **Electrical Infrastructure** | The tree of transformers, panels, circuits, stations and units, and the details of the selected item. It opens first. |
| **Live View** | One card per station with a charging session, live. See [Live View](https://www.evtivity.com/docs/csms/load-management-monitor#live-view). |
| **Allocation** | The **Allocation Chart** card with the limits sent over time and the CSV export, then the **Allocations** card with the allocation changes, each with its time. See [Allocation Chart](https://www.evtivity.com/docs/csms/load-management-monitor#allocation-chart) and [Allocation Log and Export](https://www.evtivity.com/docs/csms/load-management-monitor#allocation-log-and-export). |
| **Battery and Solar** | The batteries and solar arrays of the site. See [Battery and Solar](https://www.evtivity.com/docs/csms/load-management-battery-solar#battery-and-solar). |

A tab loads its data when you first open it and keeps its state while you switch tabs. A link to a station of the tree opens the **Electrical Infrastructure** tab.

## Allocation Algorithm

The algorithm runs bottom-up through the hierarchy:

1. **Circuit level**: Compute available power (`maxContinuousKw` minus the circuit's unmanaged loads and the power kept for offline stations). Distribute among active stations using the selected strategy.
2. **Panel and transformer level (bottom-up)**: Compute available power (`maxContinuousKw - safetyMarginKw` plus the battery and solar credit, minus every unmanaged load, battery charging load and power kept for offline stations below it). If the stations below need more, the power above their floors is reduced proportionally. When the floors alone do not fit, sessions are paused. On a three-phase panel or transformer, each phase is checked the same way.
3. **Final output**: Per-station limits, each 0 or at least the floors of the sessions it carries.

A station that goes offline, or whose limit is not confirmed, counts at what it may still draw until it answers. See [Stations That Do Not Answer](https://www.evtivity.com/docs/csms/load-management-sharing#stations-that-do-not-answer).

### Per-Phase Split

A station limited per EVSE that is alone on a three-phase circuit, with AC sessions on different phases (a single-phase car on L1 and another on L2, for example), splits its limit over the phases by what its sessions ask for, instead of spreading it evenly. Each phase stays within its circuit, panel and transformer limits, and the station limit is sent at its highest phase. A balanced station, a station limited as a whole and a station that shares its circuit keep the even spread.

### Station Local Generation

An OCPP 2.1 station that reports local generation (a `LocalGeneration` charging profile, OCPP 2.1 K27) may draw its limit plus the power of that generation. Load management counts that power as extra load on the station's circuit and on everything above it, and gives no credit for it, because the CSMS does not know where that generation connects.

## Control Loop

When enabled, the system runs a 10-second polling cycle for each site:

1. Query station status, active sessions, recent meter values, and the latest battery and solar readings.
2. Build the hierarchy tree with current power consumption.
3. Compute new allocations.
4. Compare them with the allocations last sent.
5. If they changed, send each station a `SetChargingProfile` in the shape of its [limit method](https://www.evtivity.com/docs/csms/load-management-limit-methods). Unchanged limits are sent again every 5 minutes, and after a failed send on the next cycle.

Load management also recalculates within seconds after a session starts or ends, a station connects or a connector status changes.

Each cycle sends every lowered limit first and the raised limits only after the lowered ones are accepted, so the stations together never hold more than the capacity while the limits change. When a lowered limit is not accepted within 5 seconds, the raises wait for the next cycle.

A station that refuses its limit or does not support smart charging counts at its full rating until it accepts one. A station that does not answer counts at the higher of its old and new limit. After a refusal load management waits 30 seconds, doubling up to 5 minutes, before it sends the limit again. When such stations alone put a circuit, panel, transformer or unit fuse over its limit, the tab shows an alert and the site's operators are notified. See [The Over Limit Alert](https://www.evtivity.com/docs/csms/load-management-sharing#the-over-limit-alert).

The limit goes out in amps per phase (A) whenever the station reports that it takes amps (OCPP 2.1 `SmartChargingCtrlr.RateUnit`, OCPP 1.6 `ChargingScheduleAllowedChargingRateUnit`), and to a station with an AC EVSE that reports no unit. Such a station gets watts (W) only after it refused a limit in amps. A station that reports units without amps gets watts, and so does a station with no typed AC connector that reports nothing. A limit in amps is computed from the circuit's voltage and phases. The **Limit Unit** on the station pane shows which unit the station gets.

When you turn load management off, or a station leaves its circuit or the site, its limit is removed from the station.

Every limit sent is logged in the [allocation log](https://www.evtivity.com/docs/csms/load-management-monitor#allocation-log-and-export). The Allocations list shows the allocation changes.

Each worker processes up to 20 sites at once.

## Permissions

Viewing transformers, batteries and solar needs `loadManagement:read`. Adding, editing and deleting them, and sending readings, needs `loadManagement:write`. Without it the tab is read only.

## Interaction with Smart Charging

Load management sends a `ChargingStationMaxProfile` with its own profile ID (1000000000 or higher) at stack level 1. This is the limit computed without battery and solar readings. When a fresh reading allows more, it also sends a second `ChargingStationMaxProfile` with the next profile ID (1000000001) at stack level 2, with `validTo` set to the time the reading expires. The station uses the higher stack level while it is valid and returns to stack level 1 when it expires. A station that reports a maximum stack level below 2 (`SmartChargingCtrlr.ProfileStackLevel`, OCPP 1.6 `ChargeProfileMaxStackLevel`) gets the stack level 1 limit only.

| Feature | OCPP Purpose |
|---------|-------------|
| Load management, Whole-Station Limit | `ChargingStationMaxProfile`, stack level 1, and stack level 2 while a battery or solar reading raises the limit |
| Load management, Separate Limit per EVSE | `TxProfile` of the transaction, stack level 1 |
| Load management, EVSE Default Limits | `TxDefaultProfile` per EVSE, stack level 1 or 0 |
| Smart Charging | `ChargingStationMaxProfile` or `TxDefaultProfile` |

A station applies the lowest limit across purposes, so a `TxDefaultProfile` template at stack level 0 still caps sessions below the load management limit. Within the same purpose the highest stack level wins: on a load-managed station, the load management limit replaces a `ChargingStationMaxProfile` template at stack level 0.

On a load-managed station, the CSMS refuses with `CHARGING_PROFILE_LOAD_MANAGED`:

- A `ChargingStationMaxProfile` at stack level 1 or higher, and any profile with a load management profile ID.
- Any `TxProfile`. A load-managed station takes one `TxProfile` per session, the one load management sends. A remote start that carries a charging profile is refused too: start it without the profile.
- A `TxDefaultProfile` at stack level 1 or higher.
- A clear that could remove a load management limit.

So no other profile lifts the breaker limit. The depot plan and ISO 15118 limits of a session go into the limit load management sends for it.

## Notes

- The site layout stores only the positions of transformers, batteries and solar. Their names and ratings come from load management, so an integration of an earlier release that writes them through the layout API is not compatible.
