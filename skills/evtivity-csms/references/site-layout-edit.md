Generated from https://www.evtivity.com/docs/csms/site-layout-edit. Do not edit.

# Edit the Layout

Move chargers and power equipment, set rows and bays, change the site type and save.

At the end the layout shows the site as it is, and every user who opens the site sees it.

## Before You Start

- You need the `sites:write` permission.
- The site has its stations. See [Create a Station](https://www.evtivity.com/docs/csms/station-create). You can also draw an empty site first: click **Draw Layout** on its **Layout** tab.
- To move power equipment, you need `loadManagement:read` to see it.

## Move a Charger

1. Open the site and click the **Layout** tab.
2. Click **Edit**. The toolbar opens out, and the live data is hidden.
3. Click a charger to select it, or choose it under **Stations and Controllers** in the **Items** panel.
4. Drag it to its place. Its parking spots move with it. The arrow keys move it by 0.1 m, or by 1 m with Shift.
5. Press R to turn it by 15 degrees, or Shift+R to turn it by 1 degree.
6. Click **Save** in the toolbar.

You can move chargers on every site type. A charger may stand anywhere. A red outline and a note warn you when it stands in a bad place, for example on the spot of another station. See [Warnings](https://www.evtivity.com/docs/csms/site-layout-tools#warnings).

You cannot copy or delete a charger here. Stations are added and deleted on the **Stations** tab.

## Set the Rows, Spots and Bays

The **Site Layout** bar at the bottom changes the size of the drawing. Click **Site Layout** to open it. It shows the values of the site type:

| Site type | Values |
|---|---|
| **Parking Lot** | **Spots per Row** and **Rows** (1 to 100 each), **Turn 90 Degrees**, **Islands** or **Lot Edge** |
| **Office or Retail** | **Charger Spots** (1 to 100), **Wall Boxes on the Facade** or **Posts at the Spots** |
| **Curbside** | **Left Curb Chargers** and **Right Curb Chargers** (0 to 100 each, at least 1 in all), left and right as seen driving along the street |
| **Depot** | **Bus Bays** and **Truck Lanes** (0 to 100 each, at least 1 in all), **Turn 90 Degrees** |

Click plus or minus to change a count by one, or click the number to type it. The other site types have no such values.

What you drew or moved stays where it still fits. When something must go, the layout first asks and names it, for example "This removes 1 tree".

You cannot make the site smaller than its stations need. **Example:** a parking lot of 2 rows with 10 spots has 20 spots and holds 16 stations. **Rows** cannot go down to 1, because 10 spots cannot hold 16 stations.

![Edit mode of a Depot with the Site Layout bar](https://www.evtivity.com/screenshots/csms/site-layout-3d-fleet-depot-settings.png)

## Change the Site Type

1. In **Edit** mode, click **Site Type** in the toolbar.
2. Choose one of the 14 tiles, or drag it onto the drawing. See [Site Types in the Layout](https://www.evtivity.com/docs/csms/site-layout-types).
3. Read what the question says, then click **Change Site Type**.
4. Click **Save**.

The site is drawn as the new type around the same stations and equipment. The question tells you what you drew that has no place on it. It also tells you what the type change turns off:

- A site that stops being a **Depot** loses its **Fleet Readiness** tab, and depot systems cannot choose it. Its counts of bays and truck positions are kept for when it is a Depot again.
- A **Parking Lot** with **Lot Edge** gives that placement up. A parking lot drawn later starts with **Islands**.
- **Office or Retail** and **Curbside** do not show transformers, switchboards, batteries and solar canopies. They stay in Load Management.

## Move Power Equipment

Drag a transformer, a switchboard, a panelboard or a battery to its place. On a Parking Lot and a Depot, a transformer stays on the grass, clear of the paving. The cables follow the equipment. Select a transformer and press R to turn it.

Solar canopies move and turn on every type but the **Parking Lot**. There a canopy covers one row. You pick the **Row** on the **Load Management** tab before you save the layout for the first time.

You add, rename, rate and delete this equipment on the **Load Management** tab. See [Transformers](https://www.evtivity.com/docs/csms/load-management-transformers).

## Save or Discard

- **Not Saved** shows while the server does not have your changes. They are kept in this browser, so a reload keeps them. Other users do not see them.
- **Save** stores the whole drawing. The site then has a saved layout, and you change its **Site Type** here, not on the **Details** tab.
- **Discard Changes** in the **File** menu deletes your changes and opens the saved layout again.
- Signing out, or signing in as another user, deletes changes you did not save.

## When Someone Else Saved First

When another user saved the layout after you opened it, **Save** asks what to do:

- **Keep My Version** saves your drawing over theirs.
- **Open Their Version** opens their drawing and removes your unsaved changes.

Changes from an earlier visit can also be older than the saved layout. A note then offers **Open My Changes** and **Delete My Changes**.

## Undo and History

**Undo** and **Redo** step through your changes since you opened the layout. **History** at the bottom shows each change as an icon. Click one to go back to it. To take out only some changes, select them with Ctrl or Cmd and a click, then press Delete. Later changes stay.

## Keep a Copy

**Export Draft** in the **File** menu downloads the drawing as a JSON file. **Import Draft** loads such a file into the same site as an unsaved change. A file of another site is refused.

## Next Steps

- [Draw the Site](https://www.evtivity.com/docs/csms/site-layout-draw): Add parking, buildings, streets, signs and planting, and give the site floors.
- [Choose Charger Styles](https://www.evtivity.com/docs/csms/site-layout-styles): Pick how each station and Local Controller looks.
- [Layout Tools and Keys](https://www.evtivity.com/docs/csms/site-layout-tools): Every tool, key, touch gesture, warning and limit of the editor.
