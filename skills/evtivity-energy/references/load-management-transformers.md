Generated from https://www.evtivity.com/docs/csms/load-management-transformers. Do not edit.

# Transformers

Add the transformers of a site and link them to the panels they feed.

A transformer limits the power of everything it feeds. Two types exist:

| Transformer Type | Where it sits | Linked from |
|---|---|---|
| Service Transformer | Feeds the top-level panels (switchboards) of the site's service, usually the utility's pad-mounted transformer. | A top-level panel |
| Step-Down Transformer | A dry-type unit fed from a panel breaker that feeds a sub-panel, such as 480 V to 208Y/120 V for Level 2 panelboards. | A sub-panel of the panel that feeds it |

## Before You Start

- You need the `loadManagement:write` permission.
- For a step-down transformer, the panel whose breaker feeds it exists. See [Set Up Load Management](https://www.evtivity.com/docs/csms/load-management-setup).
- You know the nameplate rating of the transformer in kVA. Without a rating it limits nothing.

## Add a Transformer

1. Open the **Load Management** tab of the site.
2. Click **Add Transformer** in the **Electrical Infrastructure** header.
3. Enter:
   - **Transformer Type**: **Service Transformer** or **Step-Down Transformer**
   - **Transformer Name**
   - **Rated Power (kVA)**: the nameplate rating. Pick a standard rating (45 to 3750 kVA for a service transformer, 75 to 500 kVA for a step-down transformer), **Custom Rating** for another value, or **Not Rated**.
   - **Phases** and **Secondary Voltage (V)**. A three-phase transformer does not accept a line-to-line secondary voltage, as for panels. A transformer stays three-phase while a three-phase battery or solar array is connected to it.
   - **Power Factor**: turns kVA into kW, 0.80 to 1.00, default 0.95.
   - **Loading Limit (%)**: the share of the nameplate rating load management may use, 50 to 100 percent, default 100.
   - **Safety Margin (kW)**: optional. Power held back from the capacity. It must be below the capacity of the transformer.
   - **Fed from Panel**: for a step-down transformer, the panel whose breaker feeds it (required).
4. Save the form.

![Electrical Infrastructure tab with the Add Transformer and Add Panel buttons above the tree](https://www.evtivity.com/screenshots/csms/site-load-management-tab.png)

## Link a Transformer

A transformer is a limit only once a panel names it. Open the panel's form and pick it in **Fed by Transformer**:

- A top-level panel offers the rated service transformers of the site. The transformer then limits this panel and everything below it. Several top-level panels can name the same service transformer, and a site can have several service transformers.
- A sub-panel offers the rated step-down transformers fed from its parent panel. The transformer then sits between the parent and this sub-panel and limits the sub-panel.
- **None** removes the link.

A transformer without a rating limits nothing and cannot feed a panel. Transformers that limit nothing yet (not rated, or no panel names them) show under **Transformers Not Linked**. Transformers entered in the site layout before they became load management equipment also show there, with their names and ratings, and limit nothing until you link them.

While a transformer feeds a panel, it keeps its type, its feeding panel and a rating. Its form offers no other type, no other panel in **Fed from Panel** and no **Not Rated**, and names the panel it feeds. To change one of them, first choose another transformer or **None** in that panel. The API refuses such a change with `TRANSFORMER_FEEDS_PANEL`.

A linked transformer shows as a row above the panels it feeds. Click it for its type, kVA, power factor, loading limit, phases, its maximum in kW and its load against its capacity in one bar. A three-phase transformer also has one bar per phase.

## Capacity of a Transformer

The capacity of a transformer is:

```bash
maxContinuousKw = ratedKva * powerFactor * loadingLimitPercent / 100
```

For example, a 500 kVA transformer at power factor 0.95 and a loading limit of 100% gives 475 kW. A transformer has no **Continuous Load (%)**. Its **Loading Limit (%)** sets its share instead. A three-phase transformer is also checked per phase, at a third of its capacity on each phase.

Below a three-phase panel, a three-phase step-down transformer carries the load of each secondary phase on two primary phases. Load management counts it that way, so a balanced load counts up to 15 percent high on the primary side, on the safe side.

## Delete a Transformer or Panel

Deleting a transformer keeps the panels it feeds. They no longer have its limit. Deleting a panel also deletes its circuits and the step-down transformers fed from it. The stations on these circuits are then on no circuit, so load management no longer limits them. The sub-panels of the panel stay and become top-level panels.

## Next Steps

- [Set Up Load Management](https://www.evtivity.com/docs/csms/load-management-setup): Create the electrical hierarchy of a site and turn load management on.
- [Battery and Solar](https://www.evtivity.com/docs/csms/load-management-battery-solar): How a battery or solar array raises the power a site can share, and when its credit counts.
- [Monitor Load Management](https://www.evtivity.com/docs/csms/load-management-monitor): What each tab of the Load Management tab shows, from the tree and the live view to the allocation chart and the log.
