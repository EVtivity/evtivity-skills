Generated from https://www.evtivity.com/docs/csms/site-layout. Do not edit.

# Site Layout

See the live site in 3D or as a plan, and draw how the site looks.

The **Layout** tab of a site shows where its stations stand, what they do now and what is around them. The same drawing is also the editor of the layout.

![Site layout in 3D](https://www.evtivity.com/screenshots/csms/site-layout-3d.png)

The tab has two modes and two views:

- **View** mode shows the live site: station states, sessions, power and drivers. The tab always opens in this mode, and nothing you click changes the drawing.
- **Edit** mode changes the drawing. The **Edit** button shows only with the `sites:write` permission.
- **3D View** shows the site as it looks. **2D Plan View** shows it from straight above, true to scale. You can switch between them in both modes.

A site has a layout before anyone draws one: EVtivity arranges the stations by the **Site Type** of the site. Once you click **Save** in the layout, the site keeps your drawing instead. See [Automatic Layout](https://www.evtivity.com/docs/csms/site-layout-automatic).

For example, a new site with 4 DC and 8 AC stations opens as a parking lot of 4 rows with 10 spots each. The DC stations stand nearest to the power equipment and the AC stations farthest from it. You click **Edit**, move two chargers, add the store and the street, and click **Save**. Every user who opens the site then sees that drawing.

## In This Section

- [Automatic Layout](https://www.evtivity.com/docs/csms/site-layout-automatic): Where stations stand before you draw a layout, and where new stations go.
- [Site Types in the Layout](https://www.evtivity.com/docs/csms/site-layout-types): What each of the 14 site types draws.
- [2D Plan View](https://www.evtivity.com/docs/csms/site-layout-2d): The site from above, true to scale, and what each symbol shows.
- [Use the Live Layout](https://www.evtivity.com/docs/csms/site-layout-live): Move around the layout, open its windows and replay a past day.
- [Station States in the Layout](https://www.evtivity.com/docs/csms/site-layout-states): The markers, legend, driver avatars, details popup and screen messages of the live layout.
- [Equipment in the Layout](https://www.evtivity.com/docs/csms/site-layout-equipment): What the chargers, cables, readers, signs and vehicles in the 3D layout show.
- [Power Equipment in the Layout](https://www.evtivity.com/docs/csms/site-layout-power-equipment): What the transformers, batteries, solar canopies, switchboards and power links in the 3D layout show.
- [Layout by Country](https://www.evtivity.com/docs/csms/site-layout-countries): Spot sizes, signs, chargers and transformers in the United States, Germany and other countries.
- [Edit the Layout](https://www.evtivity.com/docs/csms/site-layout-edit): Move chargers, set rows and bays, change the site type and save.
- [Draw the Site](https://www.evtivity.com/docs/csms/site-layout-draw): Add parking, buildings, streets, signs and planting, and give the site floors.
- [Use a Floor Plan](https://www.evtivity.com/docs/csms/site-layout-floor-plan): Put a PDF or a picture of the site under the drawing and set its scale.
- [Choose Charger Styles](https://www.evtivity.com/docs/csms/site-layout-styles): Pick how each station and Local Controller looks.
- [Layout Tools and Keys](https://www.evtivity.com/docs/csms/site-layout-tools): Every tool, key, touch gesture, warning and limit of the editor.

## A Site Without Stations

The tab of an empty site offers **Create Station** and, with `sites:write`, **Draw Layout**. You can draw the site before its stations exist. Each station you add later gets a place on the drawing.

## Stations with Units

A station with [units](https://www.evtivity.com/docs/csms/station-units) is drawn as one charger per unit: each unit has its own charger model, spots, status and cars, in both views.

![A station with units in the 2D layout](https://www.evtivity.com/screenshots/csms/site-layout-2d-units.png)

In 3D each unit charger carries a box number plate in the unit order. The first unit is Box 1, and the units after it are numbered on from there. Point at the plate to see the unit name. A unit with two AC EVSEs is drawn as one dual-port charger with both ports, never as two chargers.

![A station with units in the 3D layout](https://www.evtivity.com/screenshots/csms/site-layout-3d-units.png)

## Demo Sites

The demo data includes these sites:

- **Northgate Fleet Depot**: a Depot. Its bus bays have pantograph poles and plug-in dispensers, and its truck lanes have megawatt and box truck dispensers. It also has a bus charging transformer, a truck charging transformer, a battery and load managed switchboards. Its chargers are all DC.
- **Patroon Creek Charging Plaza**: a Parking Lot of 4 rows with Islands. Its DC fast chargers stand next to the transformer and its Level 2 chargers in the far rows.
- **Harbor Point Charging Hub**: a Parking Lot with Lot Edge.

## Browsers Without 3D

The drawing needs WebGL in the browser. Without it the tab shows a note and the list of stations with their state. Click a station there to open its page.

## Next Steps

- [Use the Live Layout](https://www.evtivity.com/docs/csms/site-layout-live): Move around the layout, open its windows and replay a past day.
- [Edit the Layout](https://www.evtivity.com/docs/csms/site-layout-edit): Move chargers, set rows and bays, change the site type and save.
- [Sites](https://www.evtivity.com/docs/csms/sites): Create and manage physical locations where charging stations are deployed.
