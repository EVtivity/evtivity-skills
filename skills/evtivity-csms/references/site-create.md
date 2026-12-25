Generated from https://www.evtivity.com/docs/csms/site-create. Do not edit.

# Create or Import Sites

Add a charging site by hand, or many sites with their stations from a CSV file.

Create the site where your stations stand first. Add one by hand, or import many from a CSV file.

## Before You Start

- You have the `sites:write` permission and access to every site.
- To import stations with the sites, you also have `stations:write`.
- You know the address of the site.

## Create a Site

1. Navigate to **Sites** in the sidebar.
2. Click **Create Site**.
3. Enter the name (required) and the address.
   Pick the **Site Type**: **Parking Lot** (the default), **Office or Retail**, **Curbside**, **Depot** or **Custom**. It decides how the [layout](https://www.evtivity.com/docs/csms/site-layout) shows the site. More types are in the layout itself, see [Site Types in the Layout](https://www.evtivity.com/docs/csms/site-layout-types). For a Parking Lot, also pick the **Station Placement**: **Islands** (the default) or **Lot Edge**.
4. Optionally add coordinates (latitude/longitude) for map display, contact information, and hours of operation.
   The **Country** field takes an ISO 3166-1 code (for example `US` or `DE`) or an English country name (for example `Germany`). It also sets the default **Continuous Load (%)** of the site's panels and circuits for [load management](https://www.evtivity.com/docs/csms/load-management-capacity), and the spots, signs and chargers the [layout](https://www.evtivity.com/docs/csms/site-layout-countries) draws.
   Choose the **Timezone** of the site. Its times and the times of its stations, sessions and reservations show in it.
5. Click **Create**.

![Create Site form with the name, address and site type](https://www.evtivity.com/screenshots/csms/sites-create.png)

## Import and Export

**Export CSV** downloads the sites that match the current search and filters, with their stations, EVSEs, and connectors. **Download Template** downloads an example file. **Import CSV** creates sites by name and, from rows with a station ID, creates stations with their EVSEs and connectors. Turn on **Update existing records** to change sites and stations that already exist. Rows with a station ID need the `stations:write` permission as well as `sites:write`.

The last column, **stationUsesUnits**, holds `true` or `false` for each station row: the station's **This station has multiple physical units** checkbox. On import, an empty cell leaves an existing station unchanged and a new station unchecked. A refused row changes nothing of its station, and the other rows still import. A row is refused when it does one of these:

- It sets `true` while **Enable Station Units** is off.
- It sets `false` for a station that has units.
- It changes a model or serial number the station reported at its boot.
- It creates a station whose ID has other characters than letters, digits and `* - _ = : + | @ .`, or more than 128 characters. Such a station could not connect.

## Next Steps

- [Create a Station](https://www.evtivity.com/docs/csms/station-create) to add the stations of the site
- [Electricity Rates](https://www.evtivity.com/docs/csms/site-electricity-rates) to see cost and profit for the site
- [Site Page](https://www.evtivity.com/docs/csms/site-page) for every other setting of a site
