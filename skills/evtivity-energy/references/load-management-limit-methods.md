Generated from https://www.evtivity.com/docs/csms/load-management-limit-methods. Do not edit.

# Limit Methods

Which OCPP charging profile carries the load management limit of a station, and what each method supports.

This page helps you pick the limit method of a station. To test the station first, see [Test a Station with the Charging Limit Check](https://www.evtivity.com/docs/csms/load-management-limit-check).

## Overview

Each station on a circuit has two settings on the **Load Management** tab:

- **Balancing** decides how load management splits the station's power. **Station Shares One Limit** sends one limit that the station divides among its EVSEs. **Separate Limit per EVSE** gives each charging EVSE its own share.
- **Limit Method** decides which OCPP charging profile carries the limit.

Stations differ in which profiles they follow. Some refuse a station-wide profile, some refuse stack level 1, and some accept a profile but do not apply it. The Charging Limit Check sends test limits to an idle station and reads back what it applies, so you know which method works before load management relies on it.

## The Three Limit Methods

| Method | Shown in the Limit Method select as | What load management sends |
|---|---|---|
| Whole-Station Limit | `ChargingStationMaxProfile` (OCPP 1.6: `ChargePointMaxProfile`). With **Separate Limit per EVSE**: `ChargingStationMaxProfile + TxProfile per EVSE` | One limit for the whole station on EVSE 0. With per-EVSE balancing, each charging session also gets a `TxProfile` |
| EVSE Default Limits, Stack Level 1 | `TxDefaultProfile, Stack Level 1` | One `TxDefaultProfile` per EVSE, Absolute schedule, stack level 1, above the smart charging templates |
| EVSE Default Limits, Stack Level 0 | `TxDefaultProfile, Stack Level 0` | One `TxDefaultProfile` per EVSE, Relative schedule that starts with each transaction, for stations that refuse stack level 1 |

With EVSE Default Limits every EVSE carries its own limit, so the station is balanced per EVSE whatever the **Balancing** select stores. An idle EVSE holds 0 A, and a charging EVSE holds its share.

A station without a chosen method uses the Whole-Station Limit, shown as the default.

## Which Methods Are Offered

| Station | Methods offered |
|---|---|
| **Station Shares One Limit** | Whole-Station Limit only |
| **Separate Limit per EVSE**, no unit fuse ratings | All three methods |
| **Separate Limit per EVSE**, with [unit fuse ratings](https://www.evtivity.com/docs/csms/load-management-unit-budgets) | EVSE Default Limits, Stack Level 1 or Stack Level 0 only |

A station with unit fuse ratings, such as a master box with extenders, takes only EVSE Default Limits when it is balanced per EVSE. The limit on each EVSE already holds each box under its fuse and the station under its share. A second, station-wide profile would add a second reply that the station can refuse or lose. To use the Whole-Station Limit on such a station, set **Balancing** to **Station Shares One Limit**.

Load management changes the method by itself in these cases only:

- Switching a station with unit fuse ratings to **Separate Limit per EVSE** sets EVSE Default Limits, Stack Level 1.
- Adding the first unit fuse rating to a station balanced per EVSE on the Whole-Station Limit sets EVSE Default Limits, Stack Level 1.
- Switching a station to **Station Shares One Limit** sets the Whole-Station Limit.

Otherwise load management never switches a method, also when a station refuses its limits.

## What Each Method Supports

| Feature | Whole-Station Limit | Whole-Station Limit with a `TxProfile` per EVSE | EVSE Default Limits |
|---|---|---|---|
| Battery and solar credit (a second profile at stack level 2) | Yes | Yes | No |
| Unit fuse ratings | The station limit is capped at a box's fuse | Not offered | Each box held under its fuse |
| Tariff current limit per session | Yes, on its own `TxProfile` | Yes | Yes |
| Preconditioning request of a depot plan (OCPP 2.1) | No | Yes | No |

A station on EVSE Default Limits gets no battery or solar credit. A raised limit could outlast the reading that allowed it if the connection drops. See [When the Credit Is Used](https://www.evtivity.com/docs/csms/load-management-battery-solar#when-the-credit-is-used).

Preconditioning rides on the `TxProfile` of the session, so only an OCPP 2.1 station balanced per EVSE on the Whole-Station Limit gets it. See [Bus Depot Systems](https://www.evtivity.com/docs/integrations/bus-depot-requests#preconditioning).

## Next Steps

- [Test a Station with the Charging Limit Check](https://www.evtivity.com/docs/csms/load-management-limit-check): Find out which limit method a station follows and apply it, or pick a method yourself.
- [Station Unit Budgets](https://www.evtivity.com/docs/csms/load-management-unit-budgets): The fuse rating of each box of a station, its range, and how load management holds it.
- [Load Management Charging Profiles](https://www.evtivity.com/docs/csms/load-management-profiles): Which OCPP charging profiles carry the load management limit, and which other profiles the CSMS refuses.
