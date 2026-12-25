Generated from https://www.evtivity.com/docs/csms/carbon-footprint. Do not edit.

# How CO₂ Avoided Is Calculated

The formula behind the CO₂ avoided figures, and where they appear in the CSMS.

EVtivity compares the energy of each session with the gasoline a car would have burned for it, and subtracts the emissions of the local grid.

## Sustainability Report

The sustainability report calculates CO₂ avoided per session by comparing EV charging against gasoline vehicle emissions, accounting for regional grid carbon intensity. This is the **Sustainability** tab. The **Sustainability** report type on the **Generate** tab calculates differently: it applies the factors of [Settings > Sustainability](https://www.evtivity.com/docs/csms/settings#sustainability) to every session, so its figures differ.

## Carbon Footprint Tracking

Every completed charging session calculates CO₂ avoided using the formula:

```bash
energyKwh = energyDeliveredWh / 1000
gasolineCo2Kg = energyKwh * 0.46
gridCo2Kg = energyKwh * gridCarbonIntensityKgPerKwh
co2AvoidedKg = max(0, gasolineCo2Kg - gridCo2Kg)
```

The constant `0.46 kg CO₂/kWh` represents the gasoline vehicle baseline (EPA estimate). The grid carbon intensity varies by region and is looked up from the site's assigned carbon region.

Example: a session delivers 30 kWh at a site whose grid emits 0.30 kg CO₂ per kWh. A gasoline car would have emitted 13.8 kg (30 x 0.46), and the grid emitted 9 kg (30 x 0.30). The session avoided 4.8 kg of CO₂.

The result is clamped at zero. When the grid carbon intensity exceeds the gasoline baseline (true for several fossil-heavy grids such as India, Indonesia, Mongolia, and parts of Australia and China) the raw difference is negative. Storing or summing a negative "CO₂ avoided" would corrupt dashboard totals and the trees-equivalent computation, so the system records zero instead. Operators in those regions will see no CO₂-avoided credit until grid intensity drops below the baseline.

Trees equivalent is calculated as `co2AvoidedKg / 21.77` (EPA estimate of kg CO₂ absorbed per tree per year).

## Where Carbon Data Appears

CO₂ avoided values appear throughout the CSMS:

| Location | Display |
|----------|---------|
| Dashboard | **CO₂ Avoided** card |
| Sessions table | CO₂ Avoided column (right-aligned, green text) |
| Session detail | CO₂ row with Leaf icon |
| Sustainability report | Full breakdown with charts and tables |

Sessions without a carbon region assignment show no CO₂ value and are left out of the totals. They are never counted as 0 kg. The **Sustainability** tab says how many sessions it left out. When a site references a carbon region code that no factor row exists for (a typo, or a factor deleted out-of-band), the CSMS skips the calculation. It writes a warning to the log with the session, station, and region code, so operators can spot and correct the assignment.

## Next Steps

- [Assign a Carbon Region to a Site](https://www.evtivity.com/docs/csms/site-carbon-region)
- [View the Sustainability Report](https://www.evtivity.com/docs/csms/sustainability-report)
