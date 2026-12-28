Generated from https://www.evtivity.com/docs/csms/site-layout-automatic. Do not edit.

# Automatic Layout

Where stations stand before you draw a layout, how large the parking lot is, and where new stations go.

A site without a saved layout is automatic: EVtivity works out the drawing from the site type, the stations and the power equipment.

## Automatic or Saved

| | Automatic layout | Saved layout |
|---|---|---|
| When | Until someone clicks **Save** on the **Layout** tab | From the first **Save** on |
| Where stations stand | Worked out from the site, the same each time you open it | Where the drawing has them |
| Where you change the **Site Type** | **Details** tab | **Layout** tab, in **Edit** mode |
| A new station | Takes its place in the automatic order | Gets a free place on the drawing, marked **New** until the next save |

There is no way back from a saved layout to an automatic one. **Regenerate This Floor** in **Edit** mode draws a floor again from the setup of the site.

## The Size of a Parking Lot

With the **Station Placement** set to **Islands**:

- Up to 20 stations, the lot has rows of 10 spots, and 2 rows or more.
- With more than 20 stations, the rows get longer with the number of spots the stations need: 16, 20, 30, 40, 50 and at most 60 spots. A charger never stands more than 80 m from the end of its row.
- One or two rows stay free between the DC and the AC stations.

A charger that serves two spots counts as two.

**Example.** A site has 8 DC stations and 40 AC stations with one EVSE each, so it needs 48 spots. The lot gets rows of 20 spots. The 8 DC stations fill part of row 1. The 40 AC stations fill rows 3 and 4, 20 in each. Row 2 stays free, so the lot has 4 rows and 80 spots.

With the **Station Placement** set to **Lot Edge**, only the first and the last row have chargers, so the lot is wider. The same 48 stations get 6 rows of 40 spots. A Lot Edge lot has room for 200 chargers. Further stations stand on the grass below it.

## AC and DC Stand Apart

On a Parking Lot, an Office or Retail site and a Curbside site, the two kinds of stations fill the site from opposite ends. DC stations stand nearest to the power equipment, and AC stations farthest from it. A site without a transformer measures from the right end of the first row.

- On a lot for more than 20 stations, each kind fills whole rows. The two never share a row.
- On such a lot, the stations fed by one transformer stand together, and the transformer stands at the end of their rows. When you connect a station to a circuit of another transformer, it moves to the stations of that transformer.
- A station whose connectors are not known yet is placed with the AC stations on a large lot.
- The layout grows with its stations, up to 100 spots along a building, 100 parking spots on each side of a street, and 100 bus bays and 100 truck lanes. Further stations stand on the grass.

On a Depot, stations with a Megawatt Charging System (MCS) connector stand in the truck lanes and the other DC stations in the bus bays. The Depot has one bay or truck position for each such station, and two bays for a plug-in bus charger with two EVSEs. A Depot charges DC only: an AC station stands on the grass behind the yard. On a Custom site, each station stands to the right of the ones before it.

## New Stations on a Saved Layout

A station you create, import or move to the site shows on the drawing at once, with its spaces. It takes the first of these places that is free:

1. The place the automatic layout has for it.
2. Drawn spaces of its size, nearest to the other chargers.
3. New spaces on clear ground beside the other chargers.

It never lands on something you drew. Its **New** mark goes away when someone saves the layout. A station you delete or move to another site leaves the drawing, and its spaces stay.

## Next Steps

- [Site Types in the Layout](https://www.evtivity.com/docs/csms/site-layout-types): What each site type draws.
- [Edit the Layout](https://www.evtivity.com/docs/csms/site-layout-edit): Move chargers, set rows and bays, change the site type and save.
- [Transformers](https://www.evtivity.com/docs/csms/load-management-transformers): Add the transformers of a site and link them to the panels they feed.
