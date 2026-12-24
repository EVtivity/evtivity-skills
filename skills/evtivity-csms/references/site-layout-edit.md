Generated from https://www.evtivity.com/docs/csms/site-layout-edit. Do not edit.

# Edit the Layout

Move stations and set the spots, rows and bays of a site.

## Before You Start

- You need the `sites:write` permission.
- The site has its stations. See [Create a Station](https://www.evtivity.com/docs/csms/station-create).
- The site has the right **Site Type**. You set it on the **Details** tab. See [Site Types in the Layout](https://www.evtivity.com/docs/csms/site-layout-types).

## Move a Station

1. To move stations, click **Edit Layout** in the 3D view.
2. In 3D, the outlined spots show where a station can go, and a station snaps to the nearest free spot of the layout and never lands on another station.
3. Moves stay pending until you click **Save**, which stores them and leaves edit mode.

Click **Done Editing** to leave edit mode. When the save fails, edit mode stays on with your changes, and the error shows above the layout. **Reset** drops them.

## Set the Spots, Rows and Bays

In edit mode, the **Site Settings** panel shows the **Site Type** with a link to the **Details** tab, where you change it, and only the settings of that type. Spot sizes are standard and have no settings.

- **Parking Lot**: **Spots per Row** and **Rows** (1 to 100 each) and **Facing** (0°, 90°, 180° or 270°, which turns the rows and chargers). The **Station Placement** shows here read-only; change it on the **Details** tab.
- **Office or Retail**: **Stations**, the number of charger positions along the building, one spot each (1 to 100; until you set it, one per station at the site), and **Station Mounting**: **Wall** (the default) or **Stall**.
- **Curbside**: **Stations on the Left Side** and **Stations on the Right Side** (0 to 100 each, at least 1 in all), left and right as seen driving along the street.
- **Depot**: **Bus Bays** and **Truck Lanes** (0 to 100 each, at least 1 in all), and **Facing**. Until you set them, the site has one of the bus bays for each DC station without a Megawatt Charging System (MCS) connector. It has one of the truck lanes for each station with one. AC stations get neither.
- **Custom**: no counts.

![Site Settings of a Depot](https://www.evtivity.com/screenshots/csms/site-layout-3d-fleet-depot-settings.png)

The values of the other site types are kept, and come back when you switch the type back. The 3D view shows every change at once, and **Save** stores it with the station moves. A site that never saved its layout is a Parking Lot with 2 rows of 10 spots. It grows so every station it already has fits on the lot in its group. A station that serves two spots counts two, and the lot keeps room for the access aisle and one row to spare.

## Place Transformers, Batteries and Solar

On a Parking Lot, a Depot or a Custom site, drag a transformer or a battery to move it on the grass. Dragging a switchboard that stands at a transformer moves the transformer with it.

On a Parking Lot, a Depot and a Custom site, a note under the settings links to the **Load Management** tab. There you add transformers, batteries and solar arrays, rename and rate them, connect them and, on a Parking Lot, pick the **Row** a solar carport covers (see [Load Management](https://www.evtivity.com/docs/csms/load-management-transformers)).

In the layout you place them: drag a transformer or a battery, and on a Depot or a Custom site also a solar canopy, then click **Save**. A transformer you have not placed stands next to the stations it feeds: on a Parking Lot 2.5 m past the lot edge, level with them, on a Depot behind the yard, and on a Custom site beside the stations.

## When the Layout Changes Size or Type

When you make the layout smaller, a station outside it moves to the nearest free position, and the save stores its new place. When the layout has fewer positions than the site has stations, **Save** is not available until you add positions. A transformer or a battery that would stand on the lot moves to the grass beside it. A solar canopy over a row the lot no longer has moves to the last row.

## Where New Stations Go

A new station, an imported station and a station moved to this site get a free position automatically. AC and DC chargers are kept apart: on a Parking Lot, an Office or Retail site and a Curbside site, a DC station takes the free spot nearest the site's first transformer. An AC station takes the free spot farthest from it. So the two groups fill from opposite ends. An Office or Retail site and a Curbside site keep their transformers without showing them; a site without a transformer measures from the right end of the first row.

Each group is one continuous run of charging spots. A station never takes a spot past the first spot of the other group: when its own group has no free spot, it stands off the lot until you move it or add positions. A station that serves two spots takes two free spots side by side.

A station whose connectors are not known yet takes the first free spot. When you switch a site to one of these types, the stations regroup the same way. Stations you move by hand keep their place when you save. When every position is taken, the station stands off the lot until you move it or add positions.

## Next Steps

- [Edit a Custom Site or a Depot](https://www.evtivity.com/docs/csms/site-layout-edit-custom): Place and turn the stations of a Custom site, and move stations between the bays of a Depot.
- [Transformers](https://www.evtivity.com/docs/csms/load-management-transformers): Add the transformers of a site and link them to the panels they feed.
- [Use the Live Layout](https://www.evtivity.com/docs/csms/site-layout-live): Move around the layout, open its windows and replay a past day.
