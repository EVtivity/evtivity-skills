Generated from https://www.evtivity.com/docs/csms/load-management-limit-methods. Do not edit.

# Limit Methods

Choose which OCPP charging profile carries a station's load management limit, and run the Charging Limit Check to see which methods the station follows.

This page shows how to pick the limit method of a station and how to test the station with the Charging Limit Check first.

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
| **Separate Limit per EVSE**, with [unit fuse ratings](https://www.evtivity.com/docs/csms/load-management-setup#station-unit-budgets) | EVSE Default Limits, Stack Level 1 or Stack Level 0 only |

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

Preconditioning rides on the `TxProfile` of the session, so only an OCPP 2.1 station balanced per EVSE on the Whole-Station Limit gets it. See [Bus Depot Systems](https://www.evtivity.com/docs/integrations/bus-depot-systems#preconditioning).

## Run the Charging Limit Check

### Before You Start

- You need the `loadManagement:write` permission. With `loadManagement:read` only, you can view earlier checks.
- The station is on a circuit and online.
- The station is idle: no charging session, and every connector reports Available.
- Every EVSE has a known max power, which the check uses as its test limit. See [Max power](https://www.evtivity.com/docs/csms/stations#evse--connectors).

### Steps

1. Open the site and select the **Load Management** tab.
2. In **Electrical Infrastructure**, select the station in the tree.
3. Click **Run Charging Limit Check**. The dialog **Charging Limit Check** opens with the station ID.
4. Read the notice and click **Run Charging Limit Check** in the dialog. The check reads the station settings and the profiles it already holds.
5. Review the confirmation. It lists every test limit the check will send to each EVSE.
6. Click **Send**. The check runs every remaining step by itself.
7. When it ends, click **Apply** with the name of the method that passed, then confirm in the **Apply** dialog.

The **Add Station** dialog of a circuit also reminds you to run the check.

### What the Check Does

| Step | What it does |
|---|---|
| **Station Settings** | Reads the smart charging settings, such as the rate units and the highest stack level |
| **Existing Profiles** | Reads the profiles the station holds (OCPP 2.x), or the profiles the CSMS sent (OCPP 1.6) |
| Method accepted | Sends the method's test limit to every EVSE and checks the station applies it |
| **Limit Change** | Sends a new limit with the same profile ID and checks the station replaces the old one |
| **Pause Limit** | Sends a 0 limit to one EVSE and checks the station accepts it. This is for your information only |
| **Follows a Change While Charging** | Stays **Pending**. It needs a charging car, so the check does not run it on an idle station |

The check tries the methods in order and stops at the first that passes:

- A station with unit fuse ratings: EVSE Default Limits Stack Level 1, then Stack Level 0, then the Whole-Station Limit.
- Every other station: the Whole-Station Limit, then EVSE Default Limits Stack Level 1, then Stack Level 0.

Each test limit is the EVSE's own rating, so it never limits charging. The check removes every test limit when its step ends. It never replaces a profile the station holds: when another profile holds the same slot, the step shows **Conflict** and names it.

While the check runs, load management sends the station no limit and keeps its full rating reserved.

### What You'll See

Each step shows its result in one line, for example "Followed on 16 EVSEs" or "Refused on 2 of 16 EVSEs". Expand a step to see each EVSE's request, reply, reason code and schedule limit. After **Apply**, the dialog shows **Switching Over** until the new limits are in force and the old ones are cleared.

The station pane shows the method status:

| Status | Meaning |
|---|---|
| Using Confirmed | The station uses the method its newest check passed |
| Not Using Confirmed | A method passed, but the station uses another one |
| Out of Date | The station firmware changed since the check |
| Check Failed | The newest check passed no method |
| Not Checked | No check finished |

A confirmed method also reads **(Confirmed)** in the Limit Method select. **History** in the dialog lists earlier checks.

### If the Check Stops

The check ends as **Incomplete** and removes its test limits when:

- A charging session starts, or a connector stops reporting Available.
- The station goes offline. Its test limits are removed when it reconnects.
- Nobody continues the check for 30 minutes.
- A command to the station fails.

> **Note:**
>
> An OCPP 1.6 station cannot list its charging profiles, so the check sees only the profiles the CSMS sent. A profile set outside EVtivity in the same slot can be replaced by a test limit. The check compares the station's schedule with the profiles it knows before each send and warns you when an EVSE cannot be checked.

## Change the Method Without a Check

1. Select the station in the **Electrical Infrastructure** tree.
2. Pick **Balancing** and **Limit Method**.
3. Click **Save**. The two picks are saved together.

The CSMS refuses the change while the station has a charging session (`STATION_HAS_ACTIVE_SESSION`), and refuses the Whole-Station Limit on a station with unit fuse ratings balanced per EVSE (`LOAD_LIMIT_METHOD_NEEDS_STATION_MODE`). A method the check did not pass can still be picked: its status then reads **Not Using Confirmed** or **Not Checked**.

## Next Steps

- [How Load Management Shares Power](https://www.evtivity.com/docs/csms/load-management-sharing): pausing, resuming and how a station counts.
- [Station Unit Budgets](https://www.evtivity.com/docs/csms/load-management-setup#station-unit-budgets): fuse ratings of master boxes and extenders.
- [Smart Charging](https://www.evtivity.com/docs/csms/smart-charging): charging profile templates on stations outside load management.
