Generated from https://www.evtivity.com/docs/csms/load-management-sharing. Do not edit.

# How Load Management Shares Power

The rules load management follows to share power, pause and resume cars, hold idle charging points at 0 A and stay within every breaker, fuse and transformer limit.

Start with [How Load Management Works](https://www.evtivity.com/docs/csms/load-management-how-it-works) for a plain overview of the limits it protects, the loop it runs and the rules it follows.

This page explains how load management decides the limit of each car, and why a car can be paused, resumed or stopped. The same rules apply to every strategy and every [limit method](https://www.evtivity.com/docs/csms/load-management-limit-methods).

Load management checks every circuit, panel, transformer and unit fuse of the site. This page calls each of them a limit point. It recalculates every 10 seconds, and within seconds after a session starts or ends.

## The 6 A Floor

An AC car gets 0 A or at least 6 A per phase, never a limit in between. Below 6 A the pilot signal offers the car no charging current, so the car stops or reports a fault. 6 A is the lowest charging current of IEC 61851-1 and SAE J1772.

| Supply | 6 A on one phase | 6 A on three phases |
|---|---|---|
| 230 V (Europe) | 1.38 kW | 4.14 kW (6 A x 230 V x 3) |
| 240 V (North America) | 1.44 kW | Not used |
| 120 V of a 208Y/120 V panel | 0.72 kW | 2.16 kW (6 A x 120 V x 3) |

A DC car gets 0 W or at least the station's **Min Power (kW)**. Min Power applies to DC EVSEs only (see [Min Power](https://www.evtivity.com/docs/csms/load-management-setup#step-3-set-station-priorities-and-minimums)). A DC car on a station without Min Power has no floor: it takes a smaller share instead of a pause.

## Sharing

The site strategy shares the free power among the sessions that charge:

- **Equal Share** gives each station with an active session the same share, up to what the station, its EVSEs and the tariff allow. What a capped session leaves goes to the others.
- **Priority Based** gives every session its floor first, then serves stations by **Priority**, highest first. On one circuit, sessions at stations of the same priority are then served by the **Load Management Priority** of their tariffs. See [Tariff Load Priority](https://www.evtivity.com/docs/csms/load-management-tariffs#tariff-load-priority).
- **Departure Aware** follows the depot plan. See [Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-charging).

A paused session and an idle charging point take no share.

## When Cars Do Not Fit: Pausing

When the floors of the charging cars do not fit a limit point, load management pauses sessions until the rest fit:

1. It pauses the session with the lowest station **Priority** first.
2. Under Priority Based, among sessions of equal station priority, it pauses the session with the lowest tariff **Load Management Priority** first.
3. Among sessions of equal rank, it pauses the one that started last.
4. It pauses as many sessions in one cycle as the shortfall needs.

A paused session gets 0 A (0 W on DC). The session stays open: the car stays plugged in and the session continues when it resumes. Station priority decides the pause order in every strategy, also while the **Priority** field is hidden. Tariff priority counts under Priority Based only.

Example: a circuit in Germany has a 32 A breaker on a 230 V three-phase supply. Load management uses 100 percent of it, the default for Germany, 32 A per phase (22.08 kW). Five three-phase cars need 5 x 6 A = 30 A, which fits, so they share 32 A at 6.4 A each. A sixth car would need 36 A, more than 32 A. Load management pauses the newest session of the lowest priority, and five cars keep charging.

The same holds on a North American 240 V single-phase circuit with a 40 A breaker at the default of 80 percent: 32 A continuous fits five cars at 6 A (30 A), and a sixth is paused.

## Resuming and the 15-Minute Hold

A paused session resumes as soon as its floor fits again:

1. The session with the highest station priority resumes first, and under Priority Based, then the highest tariff priority.
2. Among sessions of equal rank, the one that started first resumes first.

A paused session stays paused for at least 15 minutes. It resumes earlier only when another session under the same top-level panel or transformer ends and frees power. The hold protects cars that fail to resume after repeated pauses. A 2024 study by Brinkel and others found that about a third of the car models tested did not resume after a pause. The ElaadNL 2025 smart charging test also pauses for at least 15 minutes.

## A Station That Ignores a Pause

Some stations keep a car at 6 A when they receive a 0 A limit. Load management reads the first meter reading after the pause is in force. When the paused car still draws more than 1 A on any phase (AC) or more than 1 kW (DC), load management ends the session with `RequestStopTransaction`. The driver gets the usual session receipt.

A stop that the station refuses or does not answer is sent again after a wait (30 seconds, doubling up to 5 minutes). Until the station ends the session, it counts at its full rating.

## Idle Charging Points

An idle EVSE or an idle station gets 0 A (0 W), on every limit method. No current is held for an empty connector. When a car plugs in and the session starts, load management recalculates within seconds and sends the car its share.

> **Note:**
>
> Some OCPP 1.6 firmware keeps a running session at the default limit it started with and ignores later changes. On a station limited with EVSE Default Limits, such a car stays at 0 A for its whole session. Nothing is overloaded, but the car does not charge. Check that the station follows a changed limit before you use EVSE Default Limits. See [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods).

## How a Charging Point Counts

Each charging point counts at the higher of its limit and its latest meter reading. After a station accepts a lower limit, the charging point keeps counting at its earlier limit until a new reading shows the car follows. Meanwhile the station shows **Waiting for Reading**, and a station beside it whose higher limit waits for that reading shows **Waiting for** that station, for example **Waiting for CS-0042**. A session the station reported ended counts 0. See [Station Limit Status](https://www.evtivity.com/docs/csms/load-management-monitor#station-limit-status).

Example: an EVSE held at 16 A gets a new limit of 10 A. The station accepts it, but the next reading shows 14 A. The EVSE counts at 14 A until a reading shows 10 A or less. This protects the limit points from firmware that accepts a limit and keeps the old one, and from cars that climb back.

A limit in watts (W) bounds the total power only. A single-phase car may draw all of it on one phase. So a W limit to a station with an AC EVSE counts in full on every phase of its circuit. A station with DC EVSEs only spreads a W limit evenly over the phases.

## Stations That Do Not Answer

A station that is offline, or did not answer its limit in time, counts at the higher of its old and new limit, and never below its last reading. A station counts at its full rating when it refused the limit, when it restarted, or when the CSMS knows no earlier limit of it. The rating is the highest connector rating of each EVSE, added up. An EVSE without a rating counts at the continuous capacity of its circuit, so enter every circuit at the rating of the real branch breaker.

After a refusal or a timeout, load management waits before it sends the limit again: 30 seconds, doubling up to 5 minutes. The station shows **Limit Refused, Retrying** or **No Reply, Retrying** as its limit status, and **Offline, Power Kept** while it is offline. See [Station Limit Status](https://www.evtivity.com/docs/csms/load-management-monitor#station-limit-status).

A station that holds a charging profile set outside load management counts at its full rating too, as long as the CSMS knows of that profile.

### The Over Limit Alert

Sometimes stations whose limits are not in force may put a limit point over its limit on their own, with no other station left whose limit can be lowered. Load management counts each such limit at its full rating, records the breach and alerts at once:

- The **Load Management** tab shows **Charging Limits Not Confirmed** at the top of **Electrical Infrastructure**. It lists each station with each limit that is not in force and the reason. The stations show **Over Limit** while the measured draw of the limit point is above its limit, else **May Exceed Limit**.
- The operators of the site receive the **Charging Station Not Load Managed** system event (`loadManagement.StationHeldCharging`).

The reasons in the alert:

| Reason | Meaning |
|---|---|
| **No Reply, Retrying** | The station did not answer the limit, or the removal of an earlier limit, in time. |
| **Limit Refused, Retrying** | The station refused the limit. |
| **Session Stop Refused** | The station did not stop a session that kept charging while paused. |
| **Other Limit Found** | The station holds a charging profile set outside load management. |
| **Car Above Its Limit** | The car draws more than the limit the station accepted. |
| **Limit Not Sent Yet** | Load management has not sent the limit yet. |
| The station rebooted, its limit was cleared, or settings changed. | A limit of the station was reset. |

Reduce charging at the named stations, for example by stopping a session, and check why the station does not answer its limit.

## Lower Limits First

When limits change, load management sends the lower limits first. It sends the higher limits only after every lower limit was accepted. A lower limit not accepted within 5 seconds holds every raise until the next cycle. So the stations together never hold more than the capacity while the limits change.

## How Long a Limit May Be Passed

A limit point may be over its limit only while a new limit, pause or stop is on its way, and at most until the end of the next cycle, about 10 seconds. A breaker carries 1.13 times its rating for an hour without tripping (IEC 60898-1), and CSA C22.2 No. 343 asks an energy management system to respond within 5 seconds on circuits up to 60 A.

## One Limit per Session

Each limit is the sum of the shares of the sessions it carries. A paused or idle session's share is 0. A load-managed station takes one `TxProfile` per session, the one load management sends. The CSMS refuses every other `TxProfile` to such a station with `CHARGING_PROFILE_LOAD_MANAGED`. See [Interaction with Smart Charging](https://www.evtivity.com/docs/csms/load-management#interaction-with-smart-charging).

## Capacity and Continuous Load

EV charging is a continuous load: a car can draw its full current for hours. A panel, circuit or unit box carries its **Continuous Load (%)** of its breaker or fuse rating continuously. The percent is a whole number from 50 to 100. Leave it empty to use the default of the site's country, which the site's **Country** field sets.

| Where the site is | Default | Standard |
|---|---|---|
| United States, Canada, every other country not listed below, and a site without a known country | 80 percent | NEC 210.20(A), 215.2 and 625.41, CEC Rule 8-104 |
| IEC countries: the CENELEC members (such as Germany, France, the United Kingdom, Switzerland and Norway), Australia and New Zealand | 100 percent | IEC 60364-4-43, clause 433.1, and its national adoptions |

The usable continuous current is the rating times the percent. For example, a 40 A breaker at 80 percent allows 32 A (40 A x 0.8). The same breaker at 100 percent allows 40 A.

When to change the default:

- North America: set 100 only when the breaker and the panel it sits in are listed for 100 percent continuous load (UL 489, the NEC 210.20(A) exception, CEC Rule 8-104). A breaker alone is not enough. The listing covers the breaker in its enclosure.
- IEC countries: your installer may set a lower value when the breaker runs hotter than its reference temperature, or when breakers are grouped in one enclosure and the panel builder declares a rated diversity factor below 1 (IEC 61439).

A transformer has no **Continuous Load (%)**. Its **Loading Limit (%)** sets its share.

Changing the site's **Country** recomputes the capacity of every panel and circuit of the site that uses the default.

Load management assumes every charger is installed to code, at most the continuous capacity of its branch circuit. So an EVSE without a rating counts at the continuous capacity of its circuit.

The Min Power values of all DC stations under a circuit, panel, transformer or DC unit fuse must fit its continuous capacity together. The CSMS checks this when you save Min Power and refuses a value that does not fit with `LOAD_MIN_POWER_EXCEEDS_CAPACITY`. When a capacity is lowered later, DC sessions that do not fit are paused at 0 W until power frees up.

> **Warning:**
>
> Load management works only within the ratings you enter. A breaker or fuse rating entered higher than the installed one can overload a conductor. Enter the rating printed on the installed breaker or fuse.

## Next Steps

- [Set Up Load Management](https://www.evtivity.com/docs/csms/load-management-setup): create the electrical hierarchy and turn load management on.
- [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods): choose how each station receives its limit.
- [Single-Phase and Three-Phase Charging](https://www.evtivity.com/docs/csms/load-management-phases): how phases change what a car can draw.
