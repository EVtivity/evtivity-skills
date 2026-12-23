Generated from https://www.evtivity.com/docs/csms/site-layout-edit. Do not edit.

# Edit the Layout

Move stations and set the spots, rows and bays of a site.

## Move Stations and Set the Layout

To move stations, click **Edit Layout** in the 3D view. In 3D, the outlined spots show where a station can go, and a station snaps to the nearest free spot of the layout and never lands on another station. On a Parking Lot, a Depot or a Custom site, drag a transformer or a battery to move it on the grass. Dragging a switchboard that stands at a transformer moves the transformer with it. Click **Done Editing** to leave edit mode. Moves stay pending until you click **Save**, which stores them and leaves edit mode. When the save fails, edit mode stays on with your changes, and the error shows above the layout. **Reset** drops them. You need `sites:write` to edit the layout.

In edit mode, the **Site Settings** panel shows the **Site Type** with a link to the **Details** tab, where you change it, and only the settings of that type. Spot sizes are standard and have no settings.

- **Parking Lot**: **Spots per Row** and **Rows** (1 to 100 each) and **Facing** (0°, 90°, 180° or 270°, which turns the rows and chargers). The **Station Placement** shows here read-only; change it on the **Details** tab.
- **Office or Retail**: **Stations**, the number of charger positions along the building, one spot each (1 to 100; until you set it, one per station at the site), and **Station Mounting**: **Wall** (the default) or **Stall**.
- **Curbside**: **Stations on the Left Side** and **Stations on the Right Side** (0 to 100 each, at least 1 in all), left and right as seen driving along the street.
- **Depot**: **Bus Bays** and **Truck Lanes** (0 to 100 each, at least 1 in all; until you set them, one bus bay for each DC station at the site without a Megawatt Charging System (MCS) connector and one truck lane for each station with one; AC stations get neither), and **Facing**.
- **Custom**: no counts.

On a Parking Lot, a Depot and a Custom site, a note under the settings links to the **Load Management** tab. There you add transformers, batteries and solar arrays, rename and rate them, connect them and, on a Parking Lot, pick the **Row** a solar carport covers (see [Load Management](https://www.evtivity.com/docs/csms/load-management-electrical#transformers)). In the layout you place them: drag a transformer or a battery, and on a Depot or a Custom site also a solar canopy, then click **Save**. A transformer you have not placed stands next to the stations it feeds: on a Parking Lot 2.5 m past the lot edge, level with them, on a Depot behind the yard, and on a Custom site beside the stations.

The values of the other site types are kept, and come back when you switch the type back. The 3D view shows every change at once, and **Save** stores it with the station moves. A site that never saved its layout is a Parking Lot with 2 rows of 10 spots, grown so every station it already has fits on the lot in its group: a station that serves two spots counts two, and the lot keeps room for the access aisle and one row to spare.

When you make the layout smaller, a station outside it moves to the nearest free position, and the save stores its new place. When the layout has fewer positions than the site has stations, **Save** is not available until you add positions. A transformer or a battery that would stand on the lot moves to the grass beside it. A solar canopy over a row the lot no longer has moves to the last row.

## Where New Stations Go

A new station, an imported station and a station moved to this site get a free position automatically. AC and DC chargers are kept apart: on a Parking Lot, an Office or Retail site and a Curbside site, a DC station takes the free spot nearest the site's first transformer, and an AC station takes the free spot farthest from it, so the two groups fill from opposite ends. An Office or Retail site and a Curbside site keep their transformers without showing them; a site without a transformer measures from the right end of the first row. Each group is one continuous run of charging spots. A station never takes a spot past the first spot of the other group: when its own group has no free spot, it stands off the lot until you move it or add positions. A station that serves two spots takes two free spots side by side. A station whose connectors are not known yet takes the first free spot. When you switch a site to one of these types, the stations regroup the same way. Stations you move by hand keep their place when you save. When every position is taken, the station stands off the lot until you move it or add positions.

## Edit a Custom Site

On a Custom site, drag a station anywhere in 3D. It snaps to 0.5 m steps, and dashed guides show when it lines up with another station. Click a station, or Tab to its label, to select it. Drag the ring handle in front of its spots to turn it in 15° steps, or hold Shift to turn it to any angle. Press R to turn the selected station by 15°, Shift+R by 1°, and the arrow keys to move it by 0.5 m. A station whose spots would overlap another station's goes back where it was, and a note says why. Drag transformers, batteries and solar canopies anywhere. Select a canopy and press R to turn it. A new station stands to the right of the others until you move it. When you switch a site to Custom, every station keeps its place, and a station whose spots would overlap a neighbor's slides along its row until they are free. When you switch the site back, the stations return to their spots.

![Editing a Custom site in 3D](https://www.evtivity.com/screenshots/csms/site-layout-3d-custom-edit.png)

## Edit a Depot

On a Depot, drag a station in 3D to another bus bay or truck lane. It snaps to the nearest free one. When you switch a site to Depot, the stations with a Megawatt Charging System (MCS) connector move into the truck lanes and the other DC stations into the bus bays. A new station takes a free spot of its own kind first. A Depot charges DC only: an AC station at a Depot site never takes a bus bay or truck lane. It stands on the grass behind the yard, like a station without a free position.

![Site Settings of a Depot](https://www.evtivity.com/screenshots/csms/site-layout-3d-fleet-depot-settings.png)
