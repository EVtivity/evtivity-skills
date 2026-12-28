Generated from https://www.evtivity.com/docs/csms/site-layout-types. Do not edit.

# Site Types in the Layout

What each of the 14 site types of the layout draws, and where you pick the type.

The site type decides what stands around the stations when EVtivity draws the site. You can change and extend every drawing by hand. See [Draw the Site](https://www.evtivity.com/docs/csms/site-layout-draw).

Five types can be picked before a layout is saved: **Parking Lot**, **Office or Retail**, **Curbside**, **Depot** and **Custom**. You pick them when you create the site or on the **Details** tab. The other nine are in the **Site Type** menu of the layout, in **Edit** mode. See [Change the Site Type](https://www.evtivity.com/docs/csms/site-layout-edit#change-the-site-type).

The sizes on this page are those of a site in the United States: 2.6 by 5.5 m spots, a 7.3 m (24 ft) two-way drive aisle, 2.4 by 6 m parallel spots and 3.5 m travel lanes. [Layout by Country](https://www.evtivity.com/docs/csms/site-layout-countries) lists the others.

## Parking Lot

A **Parking Lot** is an outdoor hub: a paved lot with painted spots and a curb, on grass that fills the whole view at any zoom and angle. Rows that face each other share a drive aisle. Rows that stand back to back share a raised 2.4 m island, and the chargers of both rows stand on it. The first and the last row have their chargers at the lot edge.

The **Station Placement** on the **Details** tab and the Create Site page decides where the chargers go:

- **Islands** (the default): the chargers stand on the islands between rows and in the edge rows.
- **Lot Edge**: only the first and the last row have chargers, along the lot edge, and the inner rows are plain parking. The edge nearest the transformer gets the DC chargers, and the AC chargers fill from the far edge.

Changing the **Station Placement** arranges the stations again on the new charging spots.

Transformers, batteries and solar canopies show only on a Parking Lot, a Depot and a Custom site; load management panels also show on an Office or Retail site.

## Office or Retail

An **Office or Retail** site is one row of spots along a building, with a sidewalk between them and a drive aisle in front. The building has its windows and an entrance with a canopy.

![Office or Retail site in 3D](https://www.evtivity.com/screenshots/csms/site-layout-3d-office-retail.png)

With **Wall Boxes on the Facade** (the default), an AC charger is a wall box on the facade, with its cable across the sidewalk to the car. A DC charger still stands at the curb. With **Posts at the Spots**, every AC charger stands on a post on the sidewalk behind the curb. It stands at the head of its spot, with its cable straight to the car. A DC charger stands at the head of its spot.

## Curbside

A **Curbside** site is a street with road markings, curbs and sidewalks. Cars park parallel to the curb, and the chargers stand on posts at the curb on one or both sides of the street. Each side has room for 100 parking spots.

![Curbside site in 3D](https://www.evtivity.com/screenshots/csms/site-layout-3d-curbside.png)

## Depot

A **Depot** is a paved fleet yard for buses and trucks. Buses park nose in to a row of straight 4.3 by 14 m bus bays, with their chargers on a strip at the head of the bays. Trucks drive through 5 by 25 m pull-through lanes beside them and never reverse. The dispensers of the lanes stand on islands on the driver's left, as CharIN recommends for drive-through bays (4.7 to 5.05 m wide, charger on the left). Arrows mark the one-way roads into and out of the lanes. A two-way drive aisle runs along the front. The drive aisle and the roads are as wide as the design turning radius of the vehicle that turns there (the AASHTO design vehicles): 12.7 m in front of the bus bays for a city bus, 13.7 m in front of the truck lanes and on the truck roads for a tractor-trailer. The radius serves as a minimum width, not as a published aisle width, so the yard is no larger than its bays and lanes need. One station charges at each of the bus bays and truck lanes:

- A station with a pantograph connector (OCPP connector type **OppCharge**, pantograph down, or **Pan**, pantograph up) shows a depot pantograph pole with its boom over the bay.
- A plug-in DC station in a bus bay shows a dispenser with a cable arm above the bus. With two EVSEs, it stands between two bus bays and serves both.
- A DC station in the truck lanes shows a megawatt dispenser with its short heavy cable and connector holder.

![Northgate Fleet Depot in 3D](https://www.evtivity.com/screenshots/csms/site-layout-3d-fleet-depot.png)

Stations with a Megawatt Charging System (MCS) connector stand in the truck lanes, and the other DC stations in the bus bays. A Depot charges DC only: an AC station stands on the grass behind the yard.

### Vehicles in a Depot

In the bus bays and truck lanes, the 3D layout draws the session's vehicle at its real size and in its color: a box truck, a bus, or a semi truck with its trailer. A bus stands nose in. A truck stands in the driving direction. The charging cable or the pantograph is connected. A car never shows in the bus bays or truck lanes: the bus bays hold a bus or a box truck, and the truck lanes a semi truck, a box truck or a bus. A session without such a vehicle shows a bus in the bus bays and a semi truck in the truck lanes.

![A depot pantograph pole over its bus bay](https://www.evtivity.com/screenshots/csms/site-layout-3d-fleet-depot-bus.png)

A parked vehicle with a departure carries a label with its departure time and readiness (see [Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-readiness#3d-layout)).

![A megawatt dispenser in the truck lanes](https://www.evtivity.com/screenshots/csms/site-layout-3d-fleet-depot-truck.png)

### Power Equipment in a Depot

Like a Parking Lot, a Depot shows transformers, batteries, solar canopies, and load management switchboards and links. Each transformer and its switchboards stand on the grass right behind the bus bays or truck lanes they feed, and their cables follow the row ends and islands. The yard has no curb, so each transformer, battery and switchboard pad has bollards on the sides that face the yard. On a Parking Lot and a Custom site, whose paving has a curb, a pad gets bollards on a side that stands closer than 5 ft to the paving. A solar canopy stands where you place it, over staff parking behind the yard until you move it.

## Custom

A **Custom** site has no lot, street or building: the stations stand on grass wherever you place them, each turned its own way, for example along a curved access road. Each station has its own parking spots in front of it on a paved apron. There is one for each EVSE and two at most, side by side with the charger between them. Until you move them, the stations stand in one line from left to right. The charger stands on the apron 0.6 m behind the head of its spots. Like a Parking Lot, a Custom site shows transformers, batteries, solar canopies, and load management switchboards and links. A solar canopy stands where you place it, and its length follows its peak power. Its columns stand along its back side and move aside, so none stands on a station or its spots.

![Custom site in 3D](https://www.evtivity.com/screenshots/csms/site-layout-3d-custom.png)

## Types Drawn in the Layout Only

These types are in the **Site Type** menu of the layout. Each one draws real surroundings around the stations of the site, with a space for every EVSE:

| Site type | What it draws |
|---|---|
| **Blank** | Only the chargers with their spaces on the grass, so you can draw everything else |
| **Single-Family Home** | A house with a garage and a driveway, a walkway and the street. More than 2 spaces go on a parking pad beside the house |
| **Multifamily Residential** | An apartment block with a parking area of at least 12 spaces, lighting poles, trees and the street |
| **Underground Garage** | One floor below ground of at least 24 spaces, with pillars, walls, ramps, a stair and an elevator core, entrance and exit signs and a height clearance bar |
| **Multi-Storey Car Park** | Three floors with the roof, each with at least 20 spaces, joined by ramps, a stair and an elevator core |
| **Large Public Car Park** | At least 60 spaces in rows of 20 in front of a retail store, with an entrance, an exit and a pedestrian crossing |
| **Fast-Charging Hub** | One row of spaces under a canopy, at least 2 truck lanes, a convenience store, and a one-way road through the hub |
| **Truck and Coach Site** | At least 4 truck lanes with one-way roads and a convenience store. AC stations stand on a row beside the store |
| **Campus** | Three parking areas with at least 60 spaces in all, each in front of an office building, with walkways between them |

The CSMS treats a site with one of these types as **Custom** everywhere else, for example in the API.

**Example.** A site with 6 AC stations of one EVSE each is drawn as **Multifamily Residential**. It gets the least number of spaces, 12: 6 with a charger and 6 without.

## Next Steps

- [Edit the Layout](https://www.evtivity.com/docs/csms/site-layout-edit): Move chargers, set rows and bays, change the site type and save.
- [Automatic Layout](https://www.evtivity.com/docs/csms/site-layout-automatic): Where stations stand before you draw a layout, and where new stations go.
