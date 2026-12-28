Generated from https://www.evtivity.com/docs/csms/load-management-setup. Do not edit.

# Set Up Load Management

Create the electrical hierarchy of a site and turn load management on.

At the end of this page, the site has its panels, circuits and stations, and load management shares the power between the stations.

## Before You Start

- You need the `loadManagement:write` permission.
- The station must be online to receive power limit commands.
- Set a max power on every connector. A connector without one is capped at its equal share of the circuit, not at its rating, and counts at the continuous capacity of its circuit. OCPP 2.1 stations fill in the max power from their configuration report. For OCPP 1.6 stations, set it on the station **EVSE & Connectors** tab, where a **Max power unknown** badge marks the missing value. See [Max power](https://www.evtivity.com/docs/csms/station-evses).
- OCPP 1.6, 2.0.1 and 2.1 stations are supported (command translation handles version differences).

## Step 1: Create the Electrical Hierarchy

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
5. On each circuit, click **Add Station** and pick the stations it feeds. **Remove** on the station pane takes the station off the circuit after a confirmation. The station is not deleted. Stations of the site on no circuit show under **Stations Not on a Circuit**. Run the [Charging Limit Check](https://www.evtivity.com/docs/csms/load-management-limit-check) on each station you add.
6. Add unmanaged loads to panels or circuits if applicable.
7. Add the site's transformers and link them to their panels (see [Transformers](https://www.evtivity.com/docs/csms/load-management-transformers)).
8. Add batteries and solar arrays and their connection points (see [Battery and Solar](https://www.evtivity.com/docs/csms/load-management-battery-solar)).

A panel also has a **Safety Margin (kW)**, held back from its capacity. It must be below the capacity of the panel, or the form refuses it. For DC chargers, see [DC Chargers Draw More Than They Deliver](https://www.evtivity.com/docs/csms/load-management-capacity#dc-chargers-draw-more-than-they-deliver).

When the CSMS refuses a value, the form names the reason at its field. Nothing is saved until you correct it.

The **Oversubscription Ratio** of a panel, from 1 to 3 (default 1), says how much station power may be connected to it, as a multiple of its capacity. A station that takes the panel past the ratio is refused (`400 OVERSUBSCRIPTION_EXCEEDED`). Raise the ratio to connect more stations. Load management then shares the capacity between the cars that charge. Click **Add Sub-Panel** to place a panel under a **Parent Panel**.

Stations must be on a circuit to take part in load management (**Add Station** on the circuit). Stations on no circuit show under **Stations Not on a Circuit** and are excluded from allocation.

![Add Station dialog of a circuit](https://www.evtivity.com/screenshots/csms/site-load-management-assign-station.png)

### When a Circuit Gives Too Little Power

The circuit form and the circuit details show a warning when the circuit gives less power than one vehicle needs. You can still save the circuit, but expect sessions that do not charge.

- A circuit with an AC station, or without stations, must give 6 A on each of its phases.
- A circuit with DC stations only must give 5 kW.

Example: a 10 A breaker on a 240 V single-phase circuit gives 10 A x 240 V x 0.8 = 1.92 kW. That is enough for one AC car, which needs 6 A x 240 V = 1.44 kW. It is too little for a DC station, so the circuit shows the warning when it feeds DC stations only. Raise the breaker rating or the continuous load to match the installed breaker, or put the station on another circuit.

## Step 2: Enable Load Management

1. In the Load Management tab, toggle **Enable Load Management**.
2. Select an allocation strategy:

| Strategy | Behavior |
|----------|----------|
| Equal Share (API: `equal_share`) | Distributes available power equally among stations with active sessions. Stations hitting their max cap get capped and surplus is redistributed. |
| Priority Based (API: `priority_based`) | Every session first gets its station minimum. Then stations are grouped by priority (1-10, default 5) and higher priority groups get first claim, with an equal share within each group. On a circuit, the sessions of a priority group are ranked by the **Load Management Priority** of their tariffs next (see [Tariff Load Priority](https://www.evtivity.com/docs/csms/load-management-tariffs#tariff-load-priority)). When the minimums do not fit, the station with the lowest priority stops first. Among stations of the same priority, a car that reported an earlier departure keeps its power longer. |
| Departure Aware | Plans the charging of fleet vehicles so each is ready by its departure, within the site capacity and at the lowest electricity price. Shown while the **Fleet Charging** setting is on. Set the **Finish Buffer (Minutes)**, 0 to 180, to finish charging that long before each departure. See [Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-charging). Not available while a panel of the site is delegated to a Local Controller. |

3. Save the configuration.

Some chargers keep a running session at the default limit it started with (OCPP 1.6 firmware before errata 3.8). On such a charger, a session that already charges when you turn load management on is not held by load management until it ends: the station counts at its rating, and the site's operators get the **Charging Station Not Load Managed** alert.

## Change the Settings Through the API

These routes need `loadManagement:write`:

| Route | Fields |
|---|---|
| `PUT /v1/sites/{id}/load-management` | `strategy`, `isEnabled`, `departureBufferMinutes` |
| `PUT /v1/sites/{id}/stations/{stationId}/load-limit-settings` | `mode`, `method` |
| `PUT /v1/sites/{id}/stations/{stationId}/units/{unitId}/load-budget` | `kind`, `maxCurrentA`, `phases`, `maxPowerKw`, `continuousLoadPercent` |

- A field you leave out keeps its stored value. Two people who change different fields keep both changes.
- `null` for `phases` takes the phases of the circuit. `null` for `continuousLoadPercent` takes the default of the site's country.
- A new `mode` also changes a stored `method` that does not fit it.
- The first fuse or power rating of a unit needs `kind` and the rating.
- An unknown field, or `null` for any other field, answers 400 `VALIDATION_ERROR`, and nothing is saved.

Example: a unit has a fuse of 32 A, 3 phases and a continuous load of 80 percent. The request `{ "maxCurrentA": 40 }` raises the fuse to 40 A. The phases and the 80 percent stay, so the unit may draw 40 A x 0.8 = 32 A per phase.

## Next Steps

- [Station Priority, Minimum Power and Balancing](https://www.evtivity.com/docs/csms/load-management-stations): Set which stations keep their power longest, the least power of a DC session, and how a station shares its limit.
- [Test a Station with the Charging Limit Check](https://www.evtivity.com/docs/csms/load-management-limit-check): Find out which limit method a station follows and apply it, or pick a method yourself.
- [Monitor Load Management](https://www.evtivity.com/docs/csms/load-management-monitor): What each tab of the Load Management tab shows, from the tree and the live view to the allocation chart and the log.
