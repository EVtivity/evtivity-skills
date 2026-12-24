Generated from https://www.evtivity.com/docs/csms/load-management-unconfirmed. Do not edit.

# When a Station Does Not Confirm Its Limit

How load management counts a station whose limit is late, refused or not followed, and when it alerts you.

Load management assumes the higher draw until a station proves the lower one. A limit point on this page is a circuit, panel, transformer or unit fuse of the site.

## How a Charging Point Counts

Each charging point counts at the higher of its limit and its latest meter reading. After a station accepts a lower limit, the charging point keeps counting at its earlier limit until a new reading shows the car follows. Meanwhile the station shows **Waiting for Reading**, and a station beside it whose higher limit waits for that reading shows **Waiting for** that station, for example **Waiting for CS-0042**. A session the station reported ended counts 0. See [Station Limit Status](https://www.evtivity.com/docs/csms/load-management-station-status).

Example: an EVSE held at 16 A gets a new limit of 10 A. The station accepts it, but the next reading shows 14 A. The EVSE counts at 14 A until a reading shows 10 A or less. This protects the limit points from firmware that accepts a limit and keeps the old one, and from cars that climb back.

A limit in watts (W) bounds the total power only. A single-phase car may draw all of it on one phase. So a W limit to a station with an AC EVSE counts in full on every phase of its circuit. A station with DC EVSEs only spreads a W limit evenly over the phases.

## Stations That Do Not Answer

A station that is offline, or did not answer its limit in time, counts at the higher of its old and new limit, and never below its last reading. A station counts at its full rating when it refused the limit, when it restarted, or when the CSMS knows no earlier limit of it. The rating is the highest connector rating of each EVSE, added up. An EVSE without a rating counts at the continuous capacity of its circuit, so enter every circuit at the rating of the real branch breaker.

After a refusal or a timeout, load management waits before it sends the limit again: 30 seconds, doubling up to 5 minutes. The station shows **Limit Refused, Retrying** or **No Reply, Retrying** as its limit status, and **Offline, Power Kept** while it is offline. See [Station Limit Status](https://www.evtivity.com/docs/csms/load-management-station-status).

A station that holds a charging profile set outside load management counts at its full rating too, as long as the CSMS knows of that profile.

## Lower Limits First

When limits change, load management sends the lower limits first. It sends the higher limits only after every lower limit was accepted. A lower limit not accepted within 5 seconds holds every raise until the next cycle. So the stations together never hold more than the capacity while the limits change.

## How Long a Limit May Be Passed

A limit point may be over its limit only while a new limit, pause or stop is on its way. That lasts at most until the end of the next cycle, about 10 seconds. A breaker carries 1.13 times its rating for an hour without tripping (IEC 60898-1), and CSA C22.2 No. 343 asks an energy management system to respond within 5 seconds on circuits up to 60 A.

## The Over Limit Alert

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

## Next Steps

- [Station Limit Status](https://www.evtivity.com/docs/csms/load-management-station-status): Every limit status of a load-managed station, what it means and what ends it.
- [Test a Station with the Charging Limit Check](https://www.evtivity.com/docs/csms/load-management-limit-check): Find out which limit method a station follows and apply it, or pick a method yourself.
- [Load Management Control Loop](https://www.evtivity.com/docs/csms/load-management-control-loop): How load management works out the limit of each station every 10 seconds, and when it sends it.
