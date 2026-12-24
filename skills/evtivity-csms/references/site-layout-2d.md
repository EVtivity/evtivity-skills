Generated from https://www.evtivity.com/docs/csms/site-layout-2d. Do not edit.

# 2D Layout View

The board of station cards, what each card shows, and how to move around and arrange it.

The 2D view is a board of station cards, the same on every site type.

![Site layout in 2D](https://www.evtivity.com/screenshots/csms/site-layout-tab.png)

## Station Cards

Each card shows the station ID, its connection icon and, when an active payment terminal is paired to the station, a card reader icon, green while the terminal is online.

Below them are:

- A small picture of the station's charger as it looks in 3D, in your charger plate color. It is greyed out while the station is offline.
- The station status badge.
- The power and session energy while the station charges, else its maximum power.

The bottom row shows each port as the face of its connector type, outlined in the connector's status color and grouped by EVSE. Point at a port icon to see its EVSE, type and state. A colored bar along the left edge shows the station state.

Click a card, or focus it and press Enter, to open the same details popup as in the 3D view.

## Move Around the Board

Drag the empty board, or press W, A, S or D, to pan. Scroll, pinch, press + and -, or click **Zoom In** and **Zoom Out** to zoom; a two-finger swipe on a trackpad pans.

**Fit to View**, or Home, frames every card. The board opens with every card in view.

![Custom site in 2D](https://www.evtivity.com/screenshots/csms/site-layout-2d-custom.png)

When the site is load managed, the **Power Draw** strip sits above the board and never covers a card.

## Arrange the Cards

With `sites:write`, drag a card anywhere on the board: it lands where you drop it, with no grid. A card dropped on another moves the shortest distance until it is clear. Focus a card and use the arrow keys to move it in small steps, with Shift for larger ones.

**Save** on the layout stores the card positions for everyone who opens the site, and **Reset** drops your moves. Moving a card on the board never moves the station in the 3D view. A card you never moved stands in its default place, in the order of the site type: on a Depot the bus bays come before the truck lanes, and on a Custom site the cards follow where the stations stand.

![Depot in 2D](https://www.evtivity.com/screenshots/csms/site-layout-2d-fleet-depot.png)
