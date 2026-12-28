Generated from https://www.evtivity.com/docs/csms/load-management-stations. Do not edit.

# Station Priority, Minimum Power and Balancing

Set which stations keep their power longest, the least power of a DC session, and how a station shares its limit.

## Before You Start

- You need the `loadManagement:write` permission.
- The station is on a circuit of the site. See [Set Up Load Management](https://www.evtivity.com/docs/csms/load-management-setup).

## Set the Priority and the Minimum Power

1. In **Electrical Infrastructure**, select a station in the tree. The station pane shows **Type** and **Max Power** on one row, then **Allocated** on its own row while load management gives the station a limit. A bar under it shows **Draw** on the left, **Limit** (the allocated limit) in the middle and **Max** (the station's max power) on the right. Without an allocated limit, **Max Power** shows the draw beside it and the bar shows the draw against the max power. The limit settings follow. The badge and message under the header show the station's [limit status](https://www.evtivity.com/docs/csms/load-management-station-status).
2. Set the **Priority** (1 = lowest, 10 = highest, default 5). It orders power in the Priority Based strategy. In every strategy it decides which sessions are paused first and resumed first, and under Priority Based the tariff **Load Management Priority** comes next. The field shows only while the saved strategy is **Priority Based**.
3. On a station with a DC EVSE, optionally set **Min Power (kW)**: the least power a DC session there keeps. Leave it empty for no minimum.

![Station pane with the draw, the limit, Min Power, Balancing and Limit Method](https://www.evtivity.com/screenshots/csms/site-load-management-tab.png)

Min Power applies to DC EVSEs only. On a station with AC and DC EVSEs it applies only to a DC session. An AC session needs no Min Power. It always gets 0 A or at least 6 A per phase, the lowest current the charging pilot signal offers (IEC 61851-1, SAE J1772). The field does not show on a station without a DC EVSE, and the CSMS refuses a value there with `LOAD_MIN_POWER_DC_ONLY`.

Min Power is 0 to 1000 kW and at most the station's max power. A higher value is refused with `LOAD_MIN_POWER_EXCEEDS_STATION`, and the field names both values. When you save it, the CSMS adds the Min Power of every DC station under each circuit, panel, transformer and DC unit fuse above the station. When the sum is more than the continuous capacity of one of them, it refuses the value with `LOAD_MIN_POWER_EXCEEDS_CAPACITY` and names it.

When the 6 A floors and the Min Power values do not fit, load management pauses sessions at 0 A or 0 W. It pauses the lowest priority and the newest first, and resumes them when power frees up. See [How Load Management Shares Power](https://www.evtivity.com/docs/csms/load-management-pausing#when-cars-do-not-fit-pausing).

## Balancing Mode

The station pane has a **Balancing** select:

- **Station Shares One Limit** (default): load management sends one limit for the whole station, which the station firmware divides among its EVSEs its own way.
- **Separate Limit per EVSE**: load management gives each charging EVSE its own share, so it holds each session's limit itself.

**Limit Method** next to it decides which OCPP profile carries the limit. **Save** stores the picks you changed in one step. See [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods) for the methods offered with each balancing mode and for the Charging Limit Check.

An AC session with a tariff current limit gets its own EVSE limit in either mode. Under Priority Based, so does every session of a station whose charging sessions have different tariff priorities (see [Tariff Load Priority](https://www.evtivity.com/docs/csms/load-management-tariffs#tariff-load-priority)). A station that refuses an EVSE limit stays balanced per EVSE. Load management sends the limit again after a wait (30 seconds, doubling up to 5 minutes) and counts the station at its rating meanwhile.

## Next Steps

- [Tariffs and Load Management](https://www.evtivity.com/docs/csms/load-management-tariffs): How the max current and the priority of a tariff change the power a car gets.
- [Station Unit Budgets](https://www.evtivity.com/docs/csms/load-management-unit-budgets): The fuse rating of each box of a station, its range, and how load management holds it.
- [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods): Which OCPP charging profile carries the load management limit of a station, and what each method supports.
