Generated from https://www.evtivity.com/docs/csms/load-management-unit-budgets. Do not edit.

# Station Unit Budgets

The fuse rating of each box of a station, its range, and how load management holds it.

On a station with [units](https://www.evtivity.com/docs/csms/station-units) (a master box with extenders, for example), each unit has a **Fuse Rating**: the rating of the box's fuse or breaker, shared by its charging EVSEs. Select the unit in the **Electrical Infrastructure** tree to set it.

## Fuse Rating Fields

- **Fuse Rating per Phase (AC)**: 7.5 to 1000 A. **Phases** names the phases that feed the box, 1 or 3 (the circuit's phases by default). Select **1 Phase** when the box is connected to one phase.
- **Power Rating (DC)**: 0.01 to 5000 kW, for a box with DC connectors only.
- **Continuous Load (%)**: the share of the rating the box may carry continuously, 50 to 100. Leave it empty to use the default of the site's country, as for circuits. The details of the unit show the percent in use.

Load management keeps each box at its **Continuous Load (%)** of its rating. For example, at 80 percent a 32 A fuse allows 25.6 A, and 25.6 A shared by two charging cars gives each 12.8 A. At 100 percent the same fuse allows 32 A, 16 A for each car. On an AC box, the fuse rating times the percent must reach the 6 A a car needs. The smallest **Fuse Rating** is 7.5 A at 80 percent or more, 8.6 A at 70 percent and 12 A at 50 percent. The form refuses a smaller one and names the lowest value (`UNIT_LOAD_BUDGET_TOO_LOW`).

A box with DC connectors only takes a power rating in kW. When such a box has an AC fuse rating, its card says "This box has an AC budget but only DC connectors. Edit it and enter the power rating in kW." Until you do, load management counts the power of its DC EVSEs evenly on the phases of the box.

A unit whose EVSEs mix AC and DC takes no fuse rating. An EVSE of the other kind cannot be moved into a unit with a fuse rating (`UNIT_LOAD_BUDGET_EVSE_KIND_MISMATCH`).

## How the Fuse Rating Is Held

How the fuse rating is held depends on the balancing mode:

- **Separate Limit per EVSE**: each box is held under its fuse with one limit per EVSE. Such a station takes EVSE Default Limits only (see [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods#which-methods-are-offered)).
- **Station Shares One Limit**: the station gets one limit, capped at a box's fuse while that box's EVSE ratings together pass it. The station still shares its limit between its EVSEs its own way.

The station pane lists the **EVSE Limit Profiles** grouped by unit. Each unit starts with one summary line: its name, then its total against its continuous limit and the share used, for example "Total 12.8 / Max 25.6 A" and "50 % Used". The EVSEs of the unit follow, one row each.

Unit fuse ratings also count in the oversubscription check of the panel: a unit counts at the lower of its EVSE ratings and its continuous limit.
