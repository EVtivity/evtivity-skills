Generated from the page titles and descriptions of https://www.evtivity.com/docs. Do not edit.

# Page index

Every documentation page of this skill, in website menu order. The files are in this directory.

- `charging-site-connection-setups.md`: Charging Site Connection Setups. The five ways a charging site connects to EVtivity over OCPP, what the CSMS sees in each, and when station units apply.
- `ev-charging-behaviors.md`: EV Charging Behaviors. Vehicle-specific quirks that surface in OCPP states. When a station reports SuspendedEV, prolonged EVConnected, or unusual stop reasons, the cause is usually on the vehicle side.
- `ev-behaviors-by-brand.md`: Charging Behaviors by Car Brand. How Tesla, Hyundai, Kia, Nissan, Ford, VW, Audi and Porsche cars behave while they charge, and what the station reports.
- `load-management.md`: Load Management. Distribute available power across charging stations within the limits of the site's transformers, panels and circuits, with battery and solar supply and an automatic 10-second control loop.
- `load-management-how-it-works.md`: How Load Management Works. A plain overview of load management, the tree of limits it protects, the 10-second loop it runs and the rules it follows.
- `load-management-control-loop.md`: Load Management Control Loop. How load management works out the limit of each station every 10 seconds, and when it sends it.
- `load-management-sharing.md`: How Load Management Shares Power. How load management splits the power between the charging cars, and the floor no charging car goes below.
- `load-management-pausing.md`: Pausing and Resuming Cars. Which car load management pauses when the power does not reach every car, and when it resumes.
- `load-management-unconfirmed.md`: When a Station Does Not Confirm Its Limit. How load management counts a station whose limit is late, refused or not followed, and when it alerts you.
- `load-management-capacity.md`: Capacity and Continuous Load. Which share of a breaker or fuse rating load management uses, by country, and when to change it.
- `load-management-phases.md`: Single-Phase and Three-Phase Charging. How load management counts the phases a car charges on.
- `load-management-tariffs.md`: Tariffs and Load Management. How the max current and the priority of a tariff change the power a car gets.
- `load-management-setup.md`: Set Up Load Management. Create the electrical hierarchy of a site and turn load management on.
- `load-management-electrical.md`: Electrical Hierarchy. How transformers, panels and circuits limit the power of a site.
- `load-management-transformers.md`: Transformers. Add the transformers of a site and link them to the panels they feed.
- `load-management-stations.md`: Station Priority, Minimum Power and Balancing. Set which stations keep their power longest, the least power of a DC session, and how a station shares its limit.
- `load-management-unit-budgets.md`: Station Unit Budgets. The fuse rating of each box of a station, its range, and how load management holds it.
- `load-management-battery-solar.md`: Battery and Solar. How a battery or solar array raises the power a site can share, and when its credit counts.
- `load-management-battery-setup.md`: Add a Battery or Solar Array. Add a battery or solar array to a site and send its readings through the API.
- `load-management-limit-methods.md`: Limit Methods. Which OCPP charging profile carries the load management limit of a station, and what each method supports.
- `load-management-limit-check.md`: Test a Station with the Charging Limit Check. Find out which limit method a station follows and apply it, or pick a method yourself.
- `load-management-profiles.md`: Load Management Charging Profiles. Which OCPP charging profiles carry the load management limit, and which other profiles the CSMS refuses.
- `load-management-monitor.md`: Monitor Load Management. What each tab of the Load Management tab shows, from the tree and the live view to the allocation chart and the log.
- `load-management-station-status.md`: Station Limit Status. Every limit status of a load-managed station, what it means and what ends it.
- `smart-charging.md`: Smart Charging. Create charging profile templates with time-of-day power schedules and push them to multiple stations.
- `smart-charging-schedules.md`: How Charging Schedules Take Effect. Choose between scheduling in the car and a charging profile, and know what each does to a session.
- `smart-charging-profiles.md`: Charging Profile Concepts. What the purposes, schedule kinds and stack levels of a charging profile mean, and how profiles combine on a station.
- `smart-charging-templates.md`: Charging Profile Templates. Create a charging profile template, push it to the matching stations and check the result.
- `smart-charging-stations.md`: Charging Profiles of a Station. See, push, clear and refresh the charging profiles of one station.
- `smart-charging-needs.md`: Charging Needs and Monitors. What EVs ask for over ISO 15118, how the CSMS answers, and the variable monitors of a station.
- `smart-charging-grid-control.md`: Grid Control Commands. The API routes that let an energy management system or grid operator steer OCPP 2.1 stations.
- `route-aware-charging.md`: Route Aware Charging. Charge every fleet vehicle at a Depot by its departure time with the energy its next route needs, within the site power limits and in the cheapest hours.
- `route-aware-plan.md`: How Departure Planning Works. How the CSMS plans power for the vehicles of a Depot by departure, priority and price, and what the plan cannot do.
- `route-aware-setup.md`: Set Up Route Aware Charging. Turn on Fleet Charging, enter the vehicle data and choose the Departure Aware strategy.
- `route-aware-departures.md`: Enter Departures. Enter weekly schedules and one-off departures, and see the departures a bus depot system sends.
- `route-aware-import.md`: Departures CSV File. The columns, limits and rules of the CSV file that imports departures.
- `route-aware-readiness.md`: Fleet Readiness. The Fleet Readiness tab, the readiness states and reasons, and the alerts of a Depot.
- `bus-depot-systems.md`: Bus Depot Systems. Connect a bus depot management system or ITCS to EVtivity. It sends the charging requests of its buses and gets the charging information of its depots back.
- `bus-depot-setup.md`: Set Up a Bus Depot System. Prepare the depot, create the depot system in the CSMS and give your vendor the connection details.
- `bus-depot-requests.md`: Bus Depot Charging Requests. What a charging request of a bus depot system can hold, how EVtivity plans it and why it refuses one.
