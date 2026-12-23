Generated from https://www.evtivity.com/docs/csms/site-layout. Do not edit.

# Site Layout

See where the stations of a site stand, in 3D and 2D, for each site type.

The **Layout** tab shows where the site's stations stand. Switch between the **3D** and **2D** views in the tab header. **3D** is the default, and the browser remembers your choice.

A station with [units](https://www.evtivity.com/docs/csms/station-units) is drawn as one charger per unit: each unit has its own charger model, spots, status and cars, and its own card in the 2D view. In 3D each unit charger carries a box number plate in the unit order, so the first unit is Box 1 and the units after it are numbered on from there. Point at the plate to see the unit name. A unit with two AC EVSEs is drawn as one dual-port charger with both ports, never as two chargers.

![A station with units in the 3D layout](https://www.evtivity.com/screenshots/csms/site-layout-3d-units.png)

![A station with units in the 2D layout](https://www.evtivity.com/screenshots/csms/site-layout-2d-units.png)

![Site layout in 3D](https://www.evtivity.com/screenshots/csms/site-layout-3d.png)

## Site Types

The 3D view shows the site by its site type, drawn with standard real dimensions: 2.6 by 5.5 m spots, a 7.3 m (24 ft) two-way drive aisle, 2.4 by 6 m parallel spots and 3.5 m travel lanes.

- A **Parking Lot** is an outdoor hub: a paved lot with painted spots and a curb, on grass that fills the whole view at any zoom and angle. Rows that face each other share a drive aisle. Rows that stand back to back share a raised 2.4 m island, and the chargers of both rows stand on it. The first and the last row have their chargers at the lot edge. The **Station Placement** on the **Details** tab and the Create Site page decides where the chargers go: with **Islands** (the default) they stand on the islands between rows and in the edge rows; with **Lot Edge** only the first and the last row have chargers, along the lot edge, and the inner rows are plain parking. With Lot Edge, the edge nearest the transformer gets the DC chargers, and the AC chargers fill from the far edge. Changing the **Station Placement** moves the stations to the new charging spots. Transformers, batteries and solar canopies show only on a Parking Lot, a Depot and a Custom site; load management panels also show on an Office or Retail site.
- An **Office or Retail** site is one row of spots along a building, with a sidewalk between them and a drive aisle in front. The building has its windows and an entrance with a canopy. With **Wall** mounting, an AC charger is a wall box on the facade, with its cable across the sidewalk to the car; a DC charger still stands at the curb. With **Stall** mounting, every AC charger stands on a post on the sidewalk behind the curb at the head of its spot, with its cable straight to the car, and a DC charger stands at the head of its spot.
- A **Curbside** site is a street with lane markings, curbs and sidewalks. Cars park parallel to the curb, and the chargers stand on posts at the curb on one or both sides of the street.

![Office or Retail site in 3D](https://www.evtivity.com/screenshots/csms/site-layout-3d-office-retail.png)

![Curbside site in 3D](https://www.evtivity.com/screenshots/csms/site-layout-3d-curbside.png)

A **Depot** is a paved fleet yard for buses and trucks. Buses park nose in to a row of straight 4.3 by 14 m bus bays, with their chargers on a strip at the head of the bays. Trucks drive through 5 by 25 m pull-through lanes beside them and never reverse: each lane has its dispenser on an island on the driver's left, as CharIN recommends for drive-through bays (4.7 to 5.05 m wide, charger on the left), and arrows mark the one-way roads into and out of the lanes. A two-way drive lane runs along the front. The drive lane and the roads are as wide as the design turning radius of the vehicle that turns there (the AASHTO design vehicles): 12.7 m in front of the bus bays for a city bus, 13.7 m in front of the truck lanes and on the truck roads for a tractor-trailer. The radius serves as a minimum width, not as a published lane width, so the yard is no larger than its bays and lanes need. One station charges at each bus bay or truck lane:

- A station with a pantograph connector (OCPP connector type **OppCharge**, pantograph down, or **Pan**, pantograph up) shows a depot pantograph pole with its boom over the bay.
- A plug-in DC station in a bus bay shows a dispenser with a cable arm above the bus.
- A DC station in a truck lane shows a megawatt dispenser with its short heavy cable and connector holder.

Like a Parking Lot, a Depot shows transformers, batteries, solar canopies, and load management switchboards and links. Each transformer and its switchboards stand on the grass right behind the bus bays or truck lanes they feed, and their cables follow the row ends and islands. The yard has no curb, so each transformer, battery and switchboard pad has bollards on the sides that face the yard. On a Parking Lot and a Custom site, whose paving has a curb, a pad gets bollards on a side that stands closer than 5 ft to the paving. A solar canopy stands where you place it, over staff parking behind the yard until you move it.

In a bus bay or a truck lane, the 3D layout draws the session's vehicle at its real size and in its color: a box truck, a bus, or a semi truck with its trailer. A bus stands nose in. A truck stands in its lane in the driving direction. The charging cable or the pantograph is connected. A car never shows in a bus bay or a truck lane: a bus bay holds a bus or a box truck, and a truck lane a semi truck, a box truck or a bus. A session without such a vehicle shows a bus in a bus bay and a semi truck in a truck lane.

A parked vehicle with a departure carries a label with its departure time and readiness (see [Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-charging#3d-layout)).

The demo data includes the Depot **Northgate Fleet Depot**, with pantograph poles and plug-in dispensers in its bus bays, megawatt and box truck dispensers in its truck lanes, a bus charging transformer and a truck charging transformer, a battery and load managed switchboards. Its chargers are all DC.

The demo data also includes two Parking Lots: **Patroon Creek Charging Plaza**, 4 rows with Islands, its DC fast chargers next to the transformer and its Level 2 chargers in the far rows, and **Harbor Point Charging Hub**, with Lot Edge.

![Northgate Fleet Depot in 3D](https://www.evtivity.com/screenshots/csms/site-layout-3d-fleet-depot.png)

![A depot pantograph pole over its bus bay](https://www.evtivity.com/screenshots/csms/site-layout-3d-fleet-depot-bus.png)

![A megawatt dispenser at its truck lane](https://www.evtivity.com/screenshots/csms/site-layout-3d-fleet-depot-truck.png)

A **Custom** site has no lot, street or building: the stations stand on grass wherever you place them, each turned its own way, for example along a curved access road. Each station has its own parking spots in front of it on a paved apron, one for each EVSE and two at most, side by side with the charger between them. The charger stands on the apron 0.6 m behind the head of its spots. The spots of two stations may touch but never overlap. Like a Parking Lot, a Custom site shows transformers, batteries, solar canopies, and load management switchboards and links. A solar canopy stands where you place it, and its length follows its peak power. Its columns stand along its back side and move aside, so none stands on a station or its spots.

![Custom site in 3D](https://www.evtivity.com/screenshots/csms/site-layout-3d-custom.png)

## 2D View

The 2D view is a board of station cards, the same on every site type. Each card shows the station ID, its connection icon and, when an active payment terminal is paired to the station, a card reader icon, green while the terminal is online. Below them are a small picture of the station's charger as it looks in 3D, in your charger plate color and greyed out while the station is offline, the station status badge, and the power and session energy while it charges, else its maximum power. The bottom row shows each port as the face of its connector type, outlined in the connector's status color and grouped by EVSE. Point at a port icon to see its EVSE, type and state. A colored bar along the left edge shows the station state. Click a card, or focus it and press Enter, to open the same details popup as in the 3D view.

![Site layout in 2D](https://www.evtivity.com/screenshots/csms/site-layout-tab.png)

Drag the empty board, or press W, A, S or D, to pan. Scroll, pinch, press + and -, or click **Zoom In** and **Zoom Out** to zoom; a two-finger swipe on a trackpad pans. **Fit to View**, or Home, frames every card. The board opens with every card in view. When the site is load managed, the **Power Draw** strip sits above the board and never covers a card.

![Custom site in 2D](https://www.evtivity.com/screenshots/csms/site-layout-2d-custom.png)

With `sites:write`, drag a card anywhere on the board: it lands where you drop it, with no grid. A card dropped on another moves the shortest distance until it is clear. Focus a card and use the arrow keys to move it in small steps, with Shift for larger ones. **Save** on the layout stores the card positions for everyone who opens the site, and **Reset** drops your moves. Moving a card on the board never moves the station in the 3D view. A card you never moved stands in its default place, in the order of the site type: on a Depot the bus bays come before the truck lanes, and on a Custom site the cards follow where the stations stand.

![Depot in 2D](https://www.evtivity.com/screenshots/csms/site-layout-2d-fleet-depot.png)
