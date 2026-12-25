Generated from https://www.evtivity.com/docs/csms/load-management-phases. Do not edit.

# Single-Phase and Three-Phase Charging

How load management counts the phases a car charges on.

Three different things are called phases. This page keeps them apart:

- **Circuit phases**: what the installation supplies. You set them on each panel and circuit (**Phases**, **Phase Connections**, **Feeding Phases**). They set the capacity load management stays within.
- **Charging phases**: what the car's onboard charger uses in one AC session, one or three. The CSMS learns them for each session from the station's meter values (the current on each phase, or the number of phases it reports). You never enter them on a circuit.
- **Phase rotation**: which panel phase each EVSE's L1, L2 and L3 is wired to.

Charging phases exist for AC charging only. A DC charger converts the power in the station and draws it evenly on all its circuit phases. So a DC session counts a third on each phase of a three-phase circuit.

## How a Car Draws Its Limit

On a three-phase circuit a station limit in amps holds every phase to that current. A three-phase car draws it on all three phases, a single-phase car on its one phase only. At 230 V and 16 A per phase, a three-phase car can draw 11 kW and a single-phase car 3.7 kW from the same limit.

Cars on the same phase share that phase's current. The station gives each session the same current, so a session gets the smallest share of the phases it charges on. Two single-phase cars on L1 under a 16 A limit get 8 A each.

## Limits in Watts and Amps

A limit in watts bounds the total power only. A single-phase car may draw all of it on one phase, so load management counts an AC station's limit in watts in full on every phase of its circuit. A station whose EVSEs are all DC counts its limit in watts a third on each phase. A limit in amps counts a third on each phase. An AC station that takes amps gets the most out of a three-phase circuit.

## When the Phases Are Not Known

Load management learns a session's charging phases from the station only:

- A phase counts when the station reports at least 1 A on it (`Current.Import` per phase in the meter values).
- An OCPP 2.x station can also report the number of phases in use.

The driver's vehicle profile is not used. Until the station reports the phases, load management counts the session on every circuit phase for a limit in amps. For a limit in watts it counts the session as single-phase, in full on any one phase, because the whole limit could land on one phase. A station that never reports phases keeps its sessions counted this way.

Without the phase rotation it knows how many phases a car uses but not which panel phases. So for the 6 A minimums it counts cars of unknown wiring as sharing the same phases. This keeps each limit high enough that every session reaches its 6 A.

Charging phases matter on AC only. On DC the station's rectifier draws evenly from its own supply, so the car's phases do not change the load. A DC station on a single-phase supply puts all its load on that phase.

## Phase Rotation

A circuit's **Phase Rotation** tells load management how its stations are wired to the panel phases: for example, station L1 on panel L3. An OCPP 2.x station can report it, shown as **Reported by the station**. Set it on the circuit when the stations do not report it or report it wrong. With it, load management counts each single-phase car on its real panel phase.

## Phase Selection

Load management can tell a station which phase to use for each single-phase car (`phaseToUse` in the EVSE limit). The station must be an OCPP 2.x station limited per EVSE that reports phase switching for an EVSE (`ACPhaseSwitchingSupported`). It must be on a three-phase circuit with a known phase rotation. Load management picks the panel phase with the most free capacity. It moves a car only when another phase has at least 1.5 kW or 10 percent more free capacity, whichever is larger. It counts the car on both phases until the station reports it moved. The EVSE row shows the chosen phase.

The **AC Phases** of a vehicle (CSMS vehicle page, operators only) record which charger the vehicle has. Load management uses what the station measures.

## Next Steps

- [Electrical Hierarchy](https://www.evtivity.com/docs/csms/load-management-electrical): How transformers, panels and circuits limit the power of a site.
- [How Load Management Shares Power](https://www.evtivity.com/docs/csms/load-management-sharing): How load management splits the power between the charging cars, and the floor no charging car goes below.
- [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods): Which OCPP charging profile carries the load management limit of a station, and what each method supports.
