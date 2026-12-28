Generated from https://www.evtivity.com/docs/csms/site-layout-power-equipment. Do not edit.

# Power Equipment in the Layout

What the transformers, batteries, solar canopies, switchboards and power links in the 3D layout show.

The layout shows the power equipment you added on the **Load Management** tab, and nothing else. The sizes and routes here are those of the automatic drawing. In **Edit** mode you move the equipment. See [Edit the Layout](https://www.evtivity.com/docs/csms/site-layout-edit#move-power-equipment). On a touch screen, tap a piece of equipment to see its name until you tap somewhere else.

## Transformers

On a Parking Lot, a Depot and a Custom site, the site's service transformers stand on the grass next to the lot. Point at a transformer, or tap it, to see its name and rated kVA. With load management on, it also shows the transformer's load as a percent of its capacity.

Transformers are load management equipment: a transformer limits power once a panel is linked to it on the **Load Management** tab (see [Transformers](https://www.evtivity.com/docs/csms/load-management-transformers)).

Each top-level switchboard stands at the service transformer that feeds it, connected by a service cable on the ground. On a Parking Lot, a transformer stands 2.5 m from the edge of the lot: there its pad keeps the 3 ft that utilities ask to keep clear at the sides of a pad-mounted transformer, and bollards guard it. A step-down transformer stands on its own pad next to the panelboard it feeds, with its name, kVA and capacity.

Office or Retail and Curbside sites show no transformers. The item list of the layout names them with **Not shown on this site type**. They show again when you switch the site back.

## Batteries and Solar Canopies

Batteries and solar canopies show the batteries and solar arrays of **Battery and Solar** on the **Load Management** tab, on a Parking Lot, a Depot and a Custom site. A battery is a container cabinet on a pad on the grass.

On a Parking Lot, a solar canopy is a galvanized steel carport over the spots of one row. Two rows that share an island get one canopy over both, with a single line of columns on the island. The drive aisles stay open. Columns stand about every three spots at the head of the spots, on the island or past the lot edge. They never stand in a spot or a drive aisle, and never where a dual-port charger or an accessible charging space stands. Each column stands on a concrete pier that rises as its bollard and carries a girder across the spots. Purlins run under the panels. The panels are tilted 7 degrees with 14 ft of clearance underneath.

Point at one, or tap it, to see its name and its capacity in kWh or kWp. With load management on, it also shows the supply that load management counts for it now, in kW, or **No fresh reading**. A connected battery or canopy then has a cable on the ground to its connection point. While it gives supply, the cable carries a green flow toward the equipment. While it gives none, or without a fresh reading, the cable is a dim line without a light.

Office or Retail and Curbside sites show neither. They show again when you switch the site back.

## Switchboards and Panels

A Parking Lot, a Depot and a Custom site show each load management panel as a switchboard cabinet on a concrete pad. The switchboards stand in a row 3 ft beside the pad of their transformer. So the transformer, the switchboards and their feeders share one equipment pad at the edge of the site, next to the DC chargers. A sub-panel stands next to its parent.

A panelboard of AC chargers away from the transformer stands on the island or the curb strip at the end of its row nearest the transformer. It stands inside the lot and never on the grass, so its feeder takes the shortest route: along the lot edge and in along the row. Where another group's chargers hold that end, it stands just before its own chargers. A switchboard of DC chargers in another row stands at the end of that row, right past the lot edge. A panel's own row's cables run straight along the row.

An Office or Retail site shows such a panelboard on the building wall next to its AC chargers, with a cable along the foot of the wall to each charger. The building's own switchboard is inside and does not show. The panels are placed automatically until you move one.

Point at a panel or a cable, or tap it, to see its name, breaker amps and limit. The panels show whether or not the site's load management is on. In **View** mode, panels and links never take a click or a drag.

On a Curbside site the panels sit in cabinets, so the layout shows no panels or links; the station details show the **Allocated Limit**.

## Cables and Limits

The links run on the ground like cables in buried conduit:

- A cable from the transformer to each main switchboard.
- A cable from a switchboard to each sub-panel.
- For each circuit, one cable on its own route out of the switchboard. It runs along the edge of the site to its row, then along the row behind the chargers (on the island of back-to-back rows). A short branch goes to each charger.

The runs keep apart from each other and are laid out so they do not cross on a regular layout. The cable routes are drawn for orientation and are not a wiring plan.

The labels show the circuit limits (breaker amps and kW) and each station's allocated limit. A glowing pulse moves along the cables unless your system reduces motion.

The cables, their glow and the limits show only while it is on; with it off, pointing at a panel shows its name and breaker amps only.

## Live Power on the Links

The links also show live power. A station link carries the station's draw, a circuit link the sum of its stations, and a panel link everything under it. Other loads on a circuit or panel, such as heating, count too. A link grows brighter and thicker as its share of the limit grows. Each panel label carries a bar of its live draw against its limit. The bar is green up to the limit and red above it.

## Circuits of the Demo Sites

In the demo data each charger has its own circuit, sized for its load: DC fast chargers on switchboard breakers and Level 2 chargers on panelboards, the way a site electrical design lays them out. Each Level 2 pedestal with two EVSEs, at Patroon Creek Charging Plaza and at the other demo sites, has one 40 A circuit: load management holds the station to its circuit, and the station shares that limit between its two ports. It is a representation of a site, not an engineering design.
