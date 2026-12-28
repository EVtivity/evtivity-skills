Generated from https://www.evtivity.com/docs/csms/site-layout-equipment. Do not edit.

# Equipment in the Layout

What the chargers, cables, readers, signs and vehicles in the 3D layout show.

This page describes the drawing of a site in the United States. [Layout by Country](https://www.evtivity.com/docs/csms/site-layout-countries) lists what differs at a site in Germany or another EU country.

## Charger Models

An AC station shows as an **AC Pedestal** (or a wall box or curbside post), a DC station as a **DC Fast Charger**. A station is DC when one of its connectors is DC. Megawatt Charging System (MCS) and pantograph connectors count as DC.

A DC station with three or more EVSEs is a split system, as Kempower and other makers build them: one power cabinet beside the switchboards and one slim dispenser per EVSE, each in its own spot, side by side in the DC group. A dispenser with more connectors than EVSEs shows one holstered cable per connector.

The chargers, vehicles and power equipment are generic models of their kind, sized from typical products and not copied from one product. You can pick another look for a station. See [Choose Charger Styles](https://www.evtivity.com/docs/csms/site-layout-styles).

While Local Controllers are on, each Local Controller of the site shows too: an enclosure beside the switchboard, or the style you picked. The enclosure hangs on the building wall beside a wall panelboard. Where no wall stands, it hangs on a frame. On a site without a switchboard or transformer, a Local Controller stands on free ground near a charger, never in a parking space or where vehicles drive.

## Chargers That Serve Two Spots

On a Parking Lot, an AC station with two EVSEs and a DC dispenser with two EVSEs stand on the line between two spots and serve both. Each spot that is plugged in has a car. EVSE 1 serves the left spot, seen from the front of the charger. Spots pair up along each row from the first spot.

On an Office or Retail site, a two-port wall box (**Wall Boxes on the Facade**) hangs on the facade between two spots. A two-port post (**Posts at the Spots**) stands on the sidewalk between two stalls. Both take one car per port. A DC charger there keeps one spot.

On a Curbside site, an AC station with two EVSEs stands between two parking spots and serves both. On a Depot, a plug-in bus charger with two EVSEs stands between two bus bays and serves both.

A station with one EVSE keeps its own spot. On an automatic layout, a station keeps both spots only while the second one is free: when another station holds it, the station serves its own spot only. When every charger of a group serves two spots, the accessible charging space is one of the paired spots.

## Where Chargers Stand

Where a curb heads its spot, an AC charger stands behind the head of the spot, so the spot keeps its full 5.5 m depth. It stands on the island, behind the curb at the edge of the lot, or on the sidewalk of an Office or Retail site. On a Custom site it stands on the apron of the station. A wall box hangs on the facade. The next to last row of a Parking Lot with an odd number of rows is different, because its spots face a drive aisle. There the AC charger stands at the head of its spot, with the wheel stop 3 ft in front of its pad.

Every other AC charging spot on a Parking Lot, an Office or Retail site or a Custom site has a concrete wheel stop. It is 0.61 m (2 ft) from the head of the spot, as many municipal parking standards place it. A parked car stands with its front wheels at the stop. DC chargers keep their bollards instead, and curbside spots and depot bays have no wheel stops.

## Status Lights and Number Plates

The status light on each charger has the color of the station's state.

A charger with two or more EVSEs has a number plate (1, 2) next to the holsters of each EVSE, on the side that faces its spot. Every split system dispenser has the plate of its EVSE. Each plate carries a light in the color of its own EVSE's state, and the connectors of one EVSE share it. Point at a plate to see its EVSE and connector types, for example "EVSE 1, CCS1 and CHAdeMO".

Some chargers have a light for each port: the lenses of a dual-port AC pedestal and the rings of a two-port wall box. Each light shows the EVSE state of its own port: one port can charge while the other is available or faulted.

A charging station has a car parked in its spot on the charging cable, and a light around its screen or connector that glows in the charging color. The glow pulses gently, and stays steady when your system reduces motion.

## Reserved and Maintenance Overlays

A reserved station and a station in maintenance show a translucent **Reserved** or **Maintenance** overlay over the spot. It is a marker of the view and not a sign on the site. A station in maintenance also has a traffic cone. Point at the overlay, or tap it, to see the reservation time (with `reservations:read`) or the maintenance window.

## Logo and Plate Colors

The back panel of every DC charger and AC pedestal carries your company logo from **Settings** > **Company Info**, or stays plain without one. On a split system, the back of each dispenser carries it. A wall box carries no logo. The front plate of each charger takes the **AC Station Plate Color** or the **DC Station Plate Color** from **Settings** > **Company Info**, else the **Brand Color**.

## Connectors and Cables

Each connector shows its real type, in its holster and in the car. An idle cable runs in one piece from the charger. It hangs in loops over a simple J hook close to the charger body and ends in the handle in its holster. The cable falls in natural bends, never tighter than a real cable bends, and never crosses itself or another cable. A plugged cable lays only the length the charge port of the car needs, outside the car. The rest stays in turns on the hook.

A DC dispenser that serves two spots has 6 m cables, which reach the car in either spot; another DC dispenser has 3.6 m cables. A wall box docks its handle in the middle of its front, angled down along the face of the box. A two-port wall box has two docks side by side, each with its own cable and hook, and its signs hang above the box. A megawatt truck dispenser carries its heavy cable on a cable management arm, which swings toward the truck while it charges.

Only the cable of a connector that is charging or discharging carries a flowing green light from the charger toward the vehicle. A plugged cable that delivers no power shows no light, and the light stands still when your system reduces motion. A car that is plugged in when its charger faults stays in its spot until the connector is unplugged.

## RFID Readers

Every charger has an RFID reader where a driver taps an RFID card: a pad with a card and waves symbol and the line "Tap RFID card" in your CSMS language. The pad is within the reach range of the ADA Standards. It is on the DC dispenser, on each port of an AC pedestal, on the curbside post and on each split system dispenser. It is also on the bus and megawatt dispensers and on the pantograph control module. On a wall box the lit ring of each port is its reader, with the tap symbol inside the ring and the line below it. The contactless payment mark shows only on payment card readers, never on an RFID reader.

## Payment Terminals

A payment terminal paired to a station shows as a small card reader on the front of the charger, on every site type: on the left for connector 1, on the right for connector 2, and in the middle when it is paired to the whole station. On a split system it is on the front of the dispenser of its EVSE, below the screen. A reader with its own screen (VP6825) shows the screen; a VP7200 shows its contactless area. The light on the reader is green while it is online and grey otherwise.

Click the reader to open the details of its station. You need `paymentTerminals:read` to see terminals.

On the public demo sites every DC fast charger has a card reader of its own, paired to the whole charger. The Level 2 chargers and the fleet depot have none. That is a choice of the demo: payment rules such as the US NEVI rules and California's also allow a nearby payment kiosk or other payment options.

## Parking Signs

Each charging stall on a Parking Lot, an Office or Retail site and a Curbside site shows a **No Parking Except While Charging** sign. The car spots of a Custom site show it too. It is modeled on the US MUTCD R7-113 sign, with its bottom 7 ft above the ground. It stands on a galvanized post set in the ground at the head of the stall, on the facade above a wall box, or on a post along the curb. The text on the sign faces shows in your CSMS language; real signs in the US are in English.

A stall off the street at a site in California also shows a tow-away sign below it; a Curbside stall, on a public street, does not. A Depot, a private fleet yard, shows no parking signs. The signs show a typical installation; they are not a sign plan for your site.

## Accessible Charging Space

A Parking Lot and an Office or Retail site show one accessible charging space, after the US Access Board guidance for accessible EV charging: the station spot at the end of a group of charging spots, nearest the electrical equipment. It gets a wider vehicle space and a striped 5 ft (60 in) access aisle in the spot beside it. On an automatic layout, a new station continues the group past the aisle. The accessible space moves to the group's new end, so no empty spot stays inside a group. A saved layout keeps the space where it is drawn, and you can draw more. See [Draw the Site](https://www.evtivity.com/docs/csms/site-layout-draw). The space shows no International Symbol of Accessibility sign, which the Access Board does not recommend at EV charging spaces unless a state or local code requires it. The automatic layout of a Depot, a Custom site and a Curbside site shows none. It shows where such a space could go; it is not an accessibility plan for your site.

## Vehicles

A charging car has the body type and color of the session's vehicle: a sedan, hatchback, SUV, pickup truck, van, box truck, bus or semi truck in its color. The layout takes the session's vehicle, else the driver's only vehicle, else the vehicle the driver used last. Without a vehicle, color or body type it shows a grey sedan. The color and body type show with `sessions:read`, also without `drivers:read`; the make, model and license plate never show on the layout.
