Generated from https://www.evtivity.com/docs/csms/load-management-control-loop. Do not edit.

# Load Management Control Loop

How load management works out the limit of each station every 10 seconds, and when it sends it.

This page explains the cycle that load management runs for each site, and the calculation inside it.

## Control Loop

When enabled, the system runs a 10-second polling cycle for each site:

1. Query station status, active sessions, recent meter values, and the latest battery and solar readings.
2. Build the hierarchy tree with current power consumption.
3. Compute new allocations.
4. Compare them with the allocations last sent.
5. If they changed, send each station a `SetChargingProfile` in the shape of its [limit method](https://www.evtivity.com/docs/csms/load-management-limit-methods). Unchanged limits are sent again every 5 minutes, and after a failed send on the next cycle.

Load management also recalculates within seconds after a session starts or ends, a station connects or a connector status changes.

Each cycle sends every lowered limit first. It sends the raised limits only after the lowered ones are accepted. So the stations together never hold more than the capacity while the limits change. When a lowered limit is not accepted within 5 seconds, the raises wait for the next cycle.

A station that refuses its limit or does not support smart charging counts at its full rating until it accepts one. A station that does not answer counts at the higher of its old and new limit. After a refusal load management waits 30 seconds, doubling up to 5 minutes, before it sends the limit again. When such stations alone put a circuit, panel, transformer or unit fuse over its limit, the tab shows an alert and the site's operators are notified. See [The Over Limit Alert](https://www.evtivity.com/docs/csms/load-management-unconfirmed#the-over-limit-alert).

When you turn load management off, or a station leaves its circuit or the site, its limit is removed from the station.

Every limit sent is logged in the [allocation log](https://www.evtivity.com/docs/csms/load-management-monitor#allocation-log-and-export). The Allocations list shows the allocation changes.

Each worker processes up to 20 sites at once.

## Allocation Algorithm

The algorithm runs bottom-up through the hierarchy:

1. **Circuit level**: Compute available power (`maxContinuousKw` minus the circuit's unmanaged loads and the power kept for offline stations). Distribute among active stations using the selected strategy.
2. **Panel and transformer level (bottom-up)**: Compute available power (`maxContinuousKw - safetyMarginKw` plus the battery and solar credit, minus every unmanaged load, battery charging load and power kept for offline stations below it). If the stations below need more, the power above their floors is reduced proportionally. When the floors alone do not fit, sessions are paused. On a three-phase panel or transformer, each phase is checked the same way.
3. **Final output**: Per-station limits, each 0 or at least the floors of the sessions it carries.

A station that goes offline, or whose limit is not confirmed, counts at what it may still draw until it answers. See [Stations That Do Not Answer](https://www.evtivity.com/docs/csms/load-management-unconfirmed#stations-that-do-not-answer).

### Per-Phase Split

Take a station limited per EVSE that is alone on a three-phase circuit, with AC sessions on different phases (a single-phase car on L1 and another on L2, for example). Load management splits its limit over the phases by what its sessions ask for, instead of spreading it evenly. Each phase stays within its circuit, panel and transformer limits, and the station limit is sent at its highest phase. A balanced station, a station limited as a whole and a station that shares its circuit keep the even spread.

### Station Local Generation

An OCPP 2.1 station that reports local generation (a `LocalGeneration` charging profile, OCPP 2.1 K27) may draw its limit plus the power of that generation. Load management counts that power as extra load on the station's circuit and on everything above it. It gives no credit for that power, because the CSMS does not know where that generation connects.

## Amps or Watts

The unit depends on the connectors of the station and on the units it reports (OCPP 2.1 `SmartChargingCtrlr.RateUnit`, OCPP 1.6 `ChargingScheduleAllowedChargingRateUnit`):

| The station | Unit of its limit |
|---|---|
| Has an AC EVSE and reports amps, or reports no unit | Amps per phase (A). Without a reported unit it gets watts (W) only after it refused a limit in amps. |
| Has DC connectors only and reports watts, watts and amps, or no unit | Watts (W) |
| Has DC connectors only and reports amps only | Amps per phase (A) |
| Reports units without amps | Watts (W) |

A limit in amps is computed from the circuit's voltage and phases. The **Limit Unit** on the station pane shows which unit the station gets.

### DC Stations Get Watts

A DC station can read a limit in amps as the current of its DC output. At 400 V to 920 V, 8 A is 3.2 kW to 7.4 kW at the output, while 8 A on a 240 V circuit is only 1.9 kW. A limit in watts has one meaning, so every station with DC connectors only gets watts when it supports them. The limits of such a station show in kW.

A DC station that refuses watts gets amps when it supports them. Until it accepts a limit, it counts at its full rating, so other cars at the site can get less power or pause for about 30 seconds. This happens once for the station. It can happen again after a reboot, because a station that reports watts then gets watts once more.

## Next Steps

- [How Load Management Shares Power](https://www.evtivity.com/docs/csms/load-management-sharing): How load management splits the power between the charging cars, and the floor no charging car goes below.
- [When a Station Does Not Confirm Its Limit](https://www.evtivity.com/docs/csms/load-management-unconfirmed): How load management counts a station whose limit is late, refused or not followed, and when it alerts you.
- [Load Management Charging Profiles](https://www.evtivity.com/docs/csms/load-management-profiles): Which OCPP charging profiles carry the load management limit, and which other profiles the CSMS refuses.
