Generated from https://www.evtivity.com/docs/csms/site-layout-edit-custom. Do not edit.

# Edit a Custom Site or a Depot

Place and turn the stations of a Custom site, and move stations between the bays of a Depot.

## Before You Start

- You need the `sites:write` permission.
- The **Site Type** of the site is Custom or Depot. You set it on the **Details** tab. See [Site Types in the Layout](https://www.evtivity.com/docs/csms/site-layout-types).

## Edit a Custom Site

1. To move stations, click **Edit Layout** in the 3D view.
2. On a Custom site, drag a station anywhere in 3D. It snaps to 0.5 m steps, and dashed guides show when it lines up with another station.
3. Click a station, or Tab to its label, to select it.
4. Drag the ring handle in front of its spots to turn it in 15° steps, or hold Shift to turn it to any angle. Press R to turn the selected station by 15°, Shift+R by 1°, and the arrow keys to move it by 0.5 m.
5. Drag transformers, batteries and solar canopies anywhere. Select a canopy and press R to turn it.
6. Moves stay pending until you click **Save**, which stores them and leaves edit mode.

![Editing a Custom site in 3D](https://www.evtivity.com/screenshots/csms/site-layout-3d-custom-edit.png)

A station whose spots would overlap another station's goes back where it was, and a note says why.

A new station stands to the right of the others until you move it.

### When You Switch the Site Type

When you switch a site to Custom, every station keeps its place, and a station whose spots would overlap a neighbor's slides along its row until they are free. When you switch the site back, the stations return to their spots.

## Edit a Depot

On a Depot, drag a station in 3D to another of the bus bays or truck lanes. It snaps to the nearest free one. When you switch a site to Depot, the stations with a Megawatt Charging System (MCS) connector move into the truck lanes and the other DC stations into the bus bays. A new station takes a free spot of its own kind first. A Depot charges DC only: an AC station at a Depot site never takes one of the bus bays or truck lanes. It stands on the grass behind the yard, like a station without a free position.

## Next Steps

- [Edit the Layout](https://www.evtivity.com/docs/csms/site-layout-edit): Move stations and set the spots, rows and bays of a site.
- [Equipment in the Layout](https://www.evtivity.com/docs/csms/site-layout-equipment): What the chargers, cables, readers, signs and vehicles in the 3D layout show.
- [Use the Live Layout](https://www.evtivity.com/docs/csms/site-layout-live): Move around the layout, open its windows and replay a past day.
