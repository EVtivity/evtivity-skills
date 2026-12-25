Generated from https://www.evtivity.com/docs/csms/load-management-how-it-works. Do not edit.

# How Load Management Works

A plain overview of load management, the tree of limits it protects, the 10-second loop it runs and the rules it follows.

Load management lets a site charge more cars than its electrical supply could power at full speed. It keeps every part of the site's wiring within its limit, shares what is left fairly, and assumes the worst whenever it is not sure.

## The Site Is a Tree of Limits

Power flows from the grid down through the site's equipment to the chargers. Every step has a limit. Load management checks all of them at once, so no breaker, panel or transformer is ever asked for more than it can carry continuously. See [Electrical Hierarchy](https://www.evtivity.com/docs/csms/load-management-electrical#electrical-hierarchy) and [Transformers](https://www.evtivity.com/docs/csms/load-management-transformers).

**Power Flow and Limits of a Site**

- Utility
- Service Transformer: kVA × power factor × loading limit
- Battery: feeds in at the transformer
- Unmanaged Load: fixed kW draw
- Switchboard (Panel): 80% of the breaker rating
- Solar: feeds in at the switchboard
- Circuit: 80% of the breaker, DC stations
- Step-Down Transformer: kVA × power factor × loading limit
- Sub-Panel: 80% of the breaker rating
- Circuits: 80% of each breaker, AC stations

Connections:

- Utility -> Service Transformer
- Battery -> Service Transformer
- Service Transformer -> Switchboard (Panel)
- Solar -> Switchboard (Panel)
- Switchboard (Panel) -> Unmanaged Load
- Switchboard (Panel) -> Circuit
- Switchboard (Panel) -> Step-Down Transformer
- Step-Down Transformer -> Sub-Panel
- Sub-Panel -> Circuits

Every box is a limit. A panel or circuit carries the continuous share of its breaker rating: 80 percent in North America (NEC), as shown, and 100 percent in IEC countries such as Germany. See [Capacity and Continuous Load](https://www.evtivity.com/docs/csms/load-management-capacity). A transformer, the service transformer or a step-down transformer, carries its kVA times its power factor and loading limit. An unmanaged load takes its fixed draw from the panel it is on. Battery and solar raise the limits above their connection point only while their readings are fresh. See [Battery and Solar](https://www.evtivity.com/docs/csms/load-management-battery-solar).

## Every 10 Seconds, It Decides Again

Load management runs a short loop every 10 seconds, and right away when something changes: a car plugs in or leaves, a charger goes offline, a setting changes. See [Control Loop](https://www.evtivity.com/docs/csms/load-management-control-loop#control-loop).

**The Loop Repeats Every 10 Seconds, or Sooner When Something Changes**

- 1. See What Is Happening: cars, readings, chargers
- 2. Work Out Each Share: within every limit
- 3. Lower Limits First: wait for chargers to accept
- 4. Then Raise: where room was made

Connections:

- 1. See What Is Happening -> 2. Work Out Each Share
- 2. Work Out Each Share -> 3. Lower Limits First
- 3. Lower Limits First -> 4. Then Raise
- 4. Then Raise -> 1. See What Is Happening

Each pass lowers limits first and raises others only after the chargers accepted the lowered ones. See [Lower Limits First](https://www.evtivity.com/docs/csms/load-management-unconfirmed#lower-limits-first).

## The Rules It Follows

Every decision follows the same short list of rules, grouped here by what they protect.

### Safety

Never over a limit.

- **Every level counts.** Each circuit, panel, transformer and charger box stays within its own limit, on every phase. See [Electrical Hierarchy](https://www.evtivity.com/docs/csms/load-management-electrical#electrical-hierarchy).
- **Lower before raise.** One car's limit comes down and the charger accepts it before another car's goes up, so the total never passes the limit while things change. See [Lower Limits First](https://www.evtivity.com/docs/csms/load-management-unconfirmed#lower-limits-first).
- **Battery and solar expire.** Extra power from them counts only while their readings are fresh, and chargers drop back on their own when the readings stop. See [Battery and Solar](https://www.evtivity.com/docs/csms/load-management-battery-solar).

### Caution

Assume the worst when unsure.

- **No answer counts as the higher limit.** An offline charger, or one that has not answered, is counted at the most it might draw. See [Stations That Do Not Answer](https://www.evtivity.com/docs/csms/load-management-unconfirmed#stations-that-do-not-answer).
- **Proof before trust.** After a limit goes down, the car still counts at its earlier draw until a meter reading shows it slowed down. See [How a Charging Point Counts](https://www.evtivity.com/docs/csms/load-management-unconfirmed#how-a-charging-point-counts).
- **Refusals are retried.** A charger that refuses a limit gets it again, after 30 seconds, then longer each time, and is counted high meanwhile. See [Stations That Do Not Answer](https://www.evtivity.com/docs/csms/load-management-unconfirmed#stations-that-do-not-answer).
- **Everything is resent every 5 minutes**, so a lost message or a rebooted charger never keeps a stale limit. See [Control Loop](https://www.evtivity.com/docs/csms/load-management-control-loop#control-loop).

Each station shows which of these waits it is in as its [Station Limit Status](https://www.evtivity.com/docs/csms/load-management-station-status).

### Fairness

Share what is left.

- **Pick how to share:** equally, by priority (charger, then tariff), or by bus departure times at a depot. See [Sharing](https://www.evtivity.com/docs/csms/load-management-sharing#sharing), [Tariff Load Priority](https://www.evtivity.com/docs/csms/load-management-tariffs#tariff-load-priority) and [Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-charging).
- **A real minimum or nothing.** A charging car gets at least 6 A, the least it can charge with. Below that it pauses rather than crawls. See [The 6 A Floor](https://www.evtivity.com/docs/csms/load-management-sharing#the-6-a-floor).
- **Too many cars?** The lowest priority and newest sessions pause first, and resume in priority order when room returns. See [When Cars Do Not Fit: Pausing](https://www.evtivity.com/docs/csms/load-management-pausing#when-cars-do-not-fit-pausing) and [Resuming and the 15-Minute Hold](https://www.evtivity.com/docs/csms/load-management-pausing#resuming-and-the-15-minute-hold).
- **Idle chargers hold nothing.** A charger with no car gets zero, so its share goes to cars that are charging. See [Idle Charging Points](https://www.evtivity.com/docs/csms/load-management-sharing#idle-charging-points).

### Order

Act clearly, fix what ignores the rules.

- **One limit per charging session**, owned by load management, so no other setting overrules it. See [One Limit per Session](https://www.evtivity.com/docs/csms/load-management-sharing#one-limit-for-each-session) and [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods).
- **A car that ignores a pause** and keeps drawing has its session stopped. See [A Station That Ignores a Pause](https://www.evtivity.com/docs/csms/load-management-pausing#a-station-that-ignores-a-pause).
- **A station above its limit is shown.** When a station draws more than the limit it accepted, it shows **Above Its Limit** and the tab lists it in an alert. See [Above Its Limit](https://www.evtivity.com/docs/csms/load-management-station-status#above-its-limit).
- **Anything it cannot keep in bounds is recorded.** If a charger refuses every limit and could push a level over, that is logged for the operator. See [The Over Limit Alert](https://www.evtivity.com/docs/csms/load-management-unconfirmed#the-over-limit-alert) and [How Long a Limit May Be Passed](https://www.evtivity.com/docs/csms/load-management-unconfirmed#how-long-a-limit-may-be-passed).

## Next Steps

- [Set Up Load Management](https://www.evtivity.com/docs/csms/load-management-setup): create the electrical hierarchy and turn load management on.
- [How Load Management Shares Power](https://www.evtivity.com/docs/csms/load-management-sharing): every sharing rule in detail.
- [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods): how the limit reaches each station.
