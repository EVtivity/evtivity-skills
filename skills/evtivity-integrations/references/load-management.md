Generated from https://www.evtivity.com/docs/csms/load-management. Do not edit.

# Load Management

Distribute available power across charging stations within the limits of the site's transformers, panels and circuits, with battery and solar supply and an automatic 10-second control loop.

Load management prevents electrical infrastructure overload by dynamically distributing available power across charging stations at a site. It models your physical electrical hierarchy: transformers, panels, circuits, unmanaged loads, batteries and solar. It runs a 10-second control loop that sends each station its limit as an OCPP charging profile. The station's [limit method](https://www.evtivity.com/docs/csms/load-management-limit-methods) decides which profile carries it.

Start with [How Load Management Works](https://www.evtivity.com/docs/csms/load-management-how-it-works) for a plain overview of the limits it protects, the loop it runs and the rules it follows.

Load management is configured per site from the site detail page. [Set Up Load Management](https://www.evtivity.com/docs/csms/load-management-setup) shows the steps. [Test a Station with the Charging Limit Check](https://www.evtivity.com/docs/csms/load-management-limit-check) shows how to test a station and pick the profile it follows.

Load management shares power within the limits you enter. It does not replace breakers or correctly sized wiring, so make sure every panel and circuit rating matches the installed equipment. The Load Management tab shows this warning while load management is on.

![Load management tab](https://www.evtivity.com/screenshots/csms/site-load-management-tab.png)

## In This Section

- [How Load Management Works](https://www.evtivity.com/docs/csms/load-management-how-it-works): A plain overview of load management, the tree of limits it protects, the 10-second loop it runs and the rules it follows.
- [Load Management Control Loop](https://www.evtivity.com/docs/csms/load-management-control-loop): How load management works out the limit of each station every 10 seconds, and when it sends it.
- [How Load Management Shares Power](https://www.evtivity.com/docs/csms/load-management-sharing): How load management splits the power between the charging cars, and the floor no charging car goes below.
- [Pausing and Resuming Cars](https://www.evtivity.com/docs/csms/load-management-pausing): Which car load management pauses when the power does not reach every car, and when it resumes.
- [When a Station Does Not Confirm Its Limit](https://www.evtivity.com/docs/csms/load-management-unconfirmed): How load management counts a station whose limit is late, refused or not followed, and when it alerts you.
- [Capacity and Continuous Load](https://www.evtivity.com/docs/csms/load-management-capacity): Which share of a breaker or fuse rating load management uses, by country, and when to change it.
- [Single-Phase and Three-Phase Charging](https://www.evtivity.com/docs/csms/load-management-phases): How load management counts the phases a car charges on.
- [Tariffs and Load Management](https://www.evtivity.com/docs/csms/load-management-tariffs): How the max current and the priority of a tariff change the power a car gets.
- [Electrical Hierarchy](https://www.evtivity.com/docs/csms/load-management-electrical): How transformers, panels and circuits limit the power of a site.
- [Set Up Load Management](https://www.evtivity.com/docs/csms/load-management-setup): Create the electrical hierarchy of a site and turn load management on.
- [Transformers](https://www.evtivity.com/docs/csms/load-management-transformers): Add the transformers of a site and link them to the panels they feed.
- [Station Priority, Minimum Power and Balancing](https://www.evtivity.com/docs/csms/load-management-stations): Set which stations keep their power longest, the least power of a DC session, and how a station shares its limit.
- [Station Unit Budgets](https://www.evtivity.com/docs/csms/load-management-unit-budgets): The fuse rating of each box of a station, its range, and how load management holds it.
- [Battery and Solar](https://www.evtivity.com/docs/csms/load-management-battery-solar): How a battery or solar array raises the power a site can share, and when its credit counts.
- [Add a Battery or Solar Array](https://www.evtivity.com/docs/csms/load-management-battery-setup): Add a battery or solar array to a site and send its readings through the API.
- [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods): Which OCPP charging profile carries the load management limit of a station, and what each method supports.
- [Test a Station with the Charging Limit Check](https://www.evtivity.com/docs/csms/load-management-limit-check): Find out which limit method a station follows and apply it, or pick a method yourself.
- [Load Management Charging Profiles](https://www.evtivity.com/docs/csms/load-management-profiles): Which OCPP charging profiles carry the load management limit, and which other profiles the CSMS refuses.
- [Monitor Load Management](https://www.evtivity.com/docs/csms/load-management-monitor): What each tab of the Load Management tab shows, from the tree and the live view to the allocation chart and the log.
- [Station Limit Status](https://www.evtivity.com/docs/csms/load-management-station-status): Every limit status of a load-managed station, what it means and what ends it.

## Page Tabs

The settings of the site (**Allocation Strategy**, **Enable Load Management** and **Save**) sit at the top of the Load Management tab and apply to every tab below them:

| Tab | What it holds |
|---|---|
| **Electrical Infrastructure** | The tree of transformers, panels, circuits, stations and units, and the details of the selected item. It opens first. |
| **Live View** | One card per station with a charging session, live. See [Live View](https://www.evtivity.com/docs/csms/load-management-monitor#live-view). |
| **Allocation** | The **Allocation Chart** card with the limits sent over time and the CSV export, then the **Allocations** card with the allocation changes, each with its time. See [Allocation Chart](https://www.evtivity.com/docs/csms/load-management-monitor#allocation-chart) and [Allocation Log and Export](https://www.evtivity.com/docs/csms/load-management-monitor#allocation-log-and-export). |
| **Battery and Solar** | The batteries and solar arrays of the site. See [Battery and Solar](https://www.evtivity.com/docs/csms/load-management-battery-solar). |

A tab loads its data when you first open it and keeps its state while you switch tabs. A link to a station of the tree opens the **Electrical Infrastructure** tab.

## Permissions

Viewing transformers, batteries and solar needs `loadManagement:read`. Adding, editing and deleting them, and sending readings, needs `loadManagement:write`. Without it the tab is read only.

## Notes

- The site layout stores only the positions of transformers, batteries and solar. Their names and ratings come from load management, so an integration of an earlier release that writes them through the layout API is not compatible.

## Next Steps

- [How Load Management Works](https://www.evtivity.com/docs/csms/load-management-how-it-works): A plain overview of load management, the tree of limits it protects, the 10-second loop it runs and the rules it follows.
- [Set Up Load Management](https://www.evtivity.com/docs/csms/load-management-setup): Create the electrical hierarchy of a site and turn load management on.
- [Smart Charging](https://www.evtivity.com/docs/csms/smart-charging): Create charging profile templates with time-of-day power schedules and push them to multiple stations.
