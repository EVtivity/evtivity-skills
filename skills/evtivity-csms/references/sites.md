Generated from https://www.evtivity.com/docs/csms/sites. Do not edit.

# Sites

Create and manage physical locations where charging stations are deployed.

A site represents a physical location (parking garage, office building, retail center) where one or more charging stations are installed. Sites hold address information, coordinates, hours of operation, and configuration for features like free vend, load management, carbon tracking, pricing, and electricity cost.

![Sites list with the location and the station count of each site](https://www.evtivity.com/screenshots/csms/sites-list.png)

The search matches any part of a site's ID, name, address, city, state, postal code or country, or the **Location** the list shows (for example `Springs, NY`). It runs as you type, after a short pause, and stays in the page address, so a reload or a shared link keeps it.

The filters **Location**, **Load Management** and **AI Insights** and the sort order stay in the page address too.

With the `loadManagement:read` permission, the **Power Draw** column shows the draw and the capacity of a site, for example `42 kW / 475 kW`. The capacity is the sum of the site's top-level panels. A rated service transformer counts in place of the panels it feeds. Safety margins are taken off. A site without a panel shows no capacity.

## In This Section

- [Create or Import Sites](https://www.evtivity.com/docs/csms/site-create): Add a charging site by hand, or many sites with their stations from a CSV file.
- [Electricity Rates](https://www.evtivity.com/docs/csms/site-electricity-rates): Record what you pay for electricity at a site, so EVtivity can work out cost and profit.
- [Site Page](https://www.evtivity.com/docs/csms/site-page): Every tab of the site page, what it shows and which permission it needs.
- [Site Layout](https://www.evtivity.com/docs/csms/site-layout): See the live site in 3D or as a plan, and draw how the site looks.
- [Use the Live Layout](https://www.evtivity.com/docs/csms/site-layout-live): Move around the layout, read station states and details, and replay a past day.
- [Equipment in the Layout](https://www.evtivity.com/docs/csms/site-layout-equipment): What the chargers, signs, vehicles and power equipment in the 3D layout show.
- [Edit the Layout](https://www.evtivity.com/docs/csms/site-layout-edit): Move chargers, set rows and bays, change the site type and save.

## Next Steps

- [Stations](https://www.evtivity.com/docs/csms/stations) to add the charging stations of a site
- [Load Management](https://www.evtivity.com/docs/csms/load-management) to share the power of a site between its stations
- [Site Access Control](https://www.evtivity.com/docs/csms/site-access) to limit a user to chosen sites
