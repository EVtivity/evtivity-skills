Generated from https://www.evtivity.com/docs/csms/site-layout-tools. Do not edit.

# Layout Tools and Keys

Every tool, key, touch gesture, warning and limit of the layout editor.

All tools on this page need **Edit** mode, except where the page says otherwise. **Help** in the toolbar shows the gestures and keys while you work.

## Toolbar

Click the name of a group to open its menu with all tools.

| Group | Tools |
|---|---|
| **File** | **Save Layout**, **Export Draft**, **Import Draft**, **Discard Changes**. **Undo** and **Redo** stand beside it |
| **Mode** | **Edit** and **View** |
| **Site** | **Site Type** and **Regenerate This Floor**, which draws the floor again from the setup of the site and keeps what you drew where it still fits |
| **Create** | The tiles of everything you can draw. See [Draw the Site](https://www.evtivity.com/docs/csms/site-layout-draw) |
| **Modify** | **Turn 90 Degrees**, **Mirror**, **Duplicate**, **Delete**, **Group**, **Ungroup**, **Lock in Place** |
| **Insert** | The floor plan. See [Use a Floor Plan](https://www.evtivity.com/docs/csms/site-layout-floor-plan) |
| **Inspect** | **Distances** and **Warnings** turn the distances and the warnings on and off |
| **Select** | **Select All**, **Clear Selection** and **Box Select** |

In **View** mode the toolbar is small: **Stations**, **Full Screen**, **Edit** and **Keys**. **Save** shows there too while something is not saved.

## Navigation Bar

| Tool | What it does | Mode |
|---|---|---|
| **Orbit**, **Pan** | What a plain drag does | Both |
| **Zoom In**, **Zoom Out**, **Fit to View** | Come closer, go back, show the whole site | Both |
| **3D View**, **2D Plan View** | Switch the view | Both |
| **Look at Selection** | Moves the view to the selected items | Edit |
| **Set Pivot** | The next click sets the point the view turns around | Edit |
| **Center Pivot** | Puts that point back in the middle of the site | Edit |
| **Snap** | Changes how items snap while you drag | Edit |

## Snapping

| Setting | What a drag does |
|---|---|
| **Snap: Grid** | Moves in steps of 0.5 m, turns in steps of 15 degrees |
| **Snap: Alignment** | Lines items up with their neighbors, turns freely |
| **Snap: Angles** | Moves freely, turns in steps of 15 degrees |
| **Snap: Off** | Moves and turns freely |

## Keys

| Key | What it does |
|---|---|
| Arrow keys | Move the selection by 0.1 m, with Shift by 1 m |
| R | Turns the selection by 15 degrees, with Shift by 1 degree |
| Delete or Backspace | Deletes the selection |
| Ctrl+D (Cmd+D on a Mac) | Duplicates the selection beside itself |
| Alt and drag (Option on a Mac) | Moves a copy |
| Shift and click | Adds an item to the selection or takes it away |
| Shift and drag in 2D | Selects everything in the box |
| Ctrl+Z, Ctrl+Shift+Z or Ctrl+Y (Cmd on a Mac) | Undo, redo |
| G | Changes the snap setting |
| Escape | Closes an open menu, else clears the selection or stops a drag. In a field, drops what you typed |
| Double-click | Zooms to an item |

With nothing selected, the arrow keys and R move the view, as in [View mode](https://www.evtivity.com/docs/csms/site-layout-live#use-the-keyboard).

## Touch

On a phone or tablet the toolbar is one row. **More Tools** (**More**) holds every group.

- Tap an item to select it. Press and hold an item to add it to the selection or take it away.
- Drag a selected item to move it. A second finger cancels the move. Drag its handles to turn or resize it.
- Drag with one finger to turn or pan the view, pinch to zoom, and drag with two fingers to pan. Two fingers always move the view, also when they start on an item, a handle or a station.
- Tap a tile to place it in the middle of the view. **Box Select** draws a selection box with one finger.

These need a mouse and keyboard: dragging tiles or files onto the drawing, the keys, and taking single changes out of the history.

## Items Panel

| Part | What it lists |
|---|---|
| **Floors** | The floors, the highest on top |
| **Floor Plan** | The plan of the shown floor, when it has one |
| **Stations and Controllers** | Every station with its state, and every Local Controller. Click a Local Controller to turn the view to it |
| **Layers** | The drawn items by layer: **Ground**, **Spaces**, **Markings**, **Structures**, **Site Furniture**, **Signs**, **Planting**, **Labels**. Each item has the name of its tile, for example **Retail Store** or **Chain-Link Fence** |
| **Equipment** | Chargers, transformers, switchboards and panelboards, batteries, solar canopies |
| **Groups** | The groups you made |

Click an entry to select it, double-click it to zoom to it. You can fold the panel and the bars at the bottom away. This browser remembers your choice.

## Warnings

A warning never stops you from saving.

| Warning | When it shows |
|---|---|
| **Overlaps another item** | A space, building, island, pond or piece of equipment stands on another one. A charger stands less than about 1 m from another charger, on power equipment, or in a street, a lane, a building, a pond or the space of another station. Power equipment stands in a street or a lane |
| **Aisle narrower than 7.3 m** | Two rows of spaces stand closer than a two-way drive aisle of the country of the site: 7.3 m in the United States, 6.0 m in Germany and the other EU countries. The warning names the value. |
| **This floor has no accessible charging space.** | A floor with chargers on a public site type has none. Public types are **Parking Lot**, **Office or Retail**, **Underground Garage**, **Multi-Storey Car Park**, **Large Public Car Park**, **Fast-Charging Hub** and **Campus** |

## Limits

| Value | Range |
|---|---|
| Length of a side | 0.3 to 1,000 m |
| Width of a street, walkway or wall | 0.05 to 100 m |
| Spaces in one row | 1 to 200 |
| Text on a sign | 40 characters |
| Text of a label | 80 characters |
| Number of a space | 12 characters |
| Name of a floor | 80 characters |

You can type numbers with a point or a comma as the decimal separator. A value outside the range is refused, and the field stays open. The layout always measures in meters. A text that is too long stays open too, with its limit. Press Enter or leave the field to apply what you typed.

## Next Steps

- [Edit the Layout](https://www.evtivity.com/docs/csms/site-layout-edit): Move chargers, set rows and bays, change the site type and save.
- [Use the Live Layout](https://www.evtivity.com/docs/csms/site-layout-live): Move around the layout, open its windows and replay a past day.
