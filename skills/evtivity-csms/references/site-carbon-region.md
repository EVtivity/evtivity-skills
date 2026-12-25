Generated from https://www.evtivity.com/docs/csms/site-carbon-region. Do not edit.

# Assign a Carbon Region to a Site

Pick the grid region of a site so that its sessions count the CO₂ they avoid.

Before carbon tracking works, each site needs a carbon region assignment.

## Before You Start

- You have the `sites:write` permission.
- The site exists, and you know which electricity grid supplies it.

## Choose the Region

1. Open the site and click its **Carbon Region** tab.
2. Find the **Carbon Region** dropdown.
3. Select a region from the list. Regions are grouped by country and include:
   - 27 EPA eGRID US subregions (e.g., CAMX, RFCW, SRSO)
   - 33 Ember country-level factors (e.g., Germany, France, United Kingdom)
4. The CSMS saves your choice at once. Every session that ends after that uses the carbon intensity of the region. Sessions that already ended do not change.

![Carbon Region tab of a site](https://www.evtivity.com/screenshots/csms/site-carbon-region-tab.png)

To clear a region assignment, select **No carbon region assigned**. This saves at once too.

The tab tells you when the figures of the site need attention:

- Without a region, the sessions of the site have no CO₂ avoided figure and are left out of the CO₂ totals.
- In some regions, electricity causes at least as much CO₂ per kWh as the gasoline car it is compared with. Sessions there show 0 kg CO₂ avoided. An example is Thailand: 0.466 kg per kWh against 0.46 kg.

## Next Steps

- [View the Sustainability Report](https://www.evtivity.com/docs/csms/sustainability-report)
- [How CO₂ Avoided Is Calculated](https://www.evtivity.com/docs/csms/carbon-footprint)
