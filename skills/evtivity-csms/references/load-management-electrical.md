Generated from https://www.evtivity.com/docs/csms/load-management-electrical. Do not edit.

# Electrical Hierarchy

How transformers, panels and circuits limit the power of a site.

## Electrical Safety

Load management shares power within the limits you enter. It does not replace breakers, correctly sized wiring, listed equipment or a licensed electrical design. Make sure every transformer, panel and circuit rating you enter matches the installed equipment. The site layout is a representation of the site, never a certified or compliant design.

## Electrical Hierarchy

**Power Flow and Limits of a Site**

- Utility
- Service Transformer: kVA × power factor × loading limit
- Battery: feeds in at the transformer
- Unmanaged Load: fixed kW draw
- Switchboard (Panel): 80% of the breaker rating
- Solar: feeds in at the switchboard
- Circuit: 80% of the breaker, DC stations
- Step-Down Transformer: kVA × power factor × loading limit
- Sub-Panel: 80% of the breaker rating
- Circuits: 80% of each breaker, AC stations

Connections:

- Utility -> Service Transformer
- Battery -> Service Transformer
- Service Transformer -> Switchboard (Panel)
- Solar -> Switchboard (Panel)
- Switchboard (Panel) -> Unmanaged Load
- Switchboard (Panel) -> Circuit
- Switchboard (Panel) -> Step-Down Transformer
- Step-Down Transformer -> Sub-Panel
- Sub-Panel -> Circuits

The system models the physical electrical tree:

```bash
Site
  Service Transformer (kVA, power factor, loading limit)
    Panel (breaker rating, voltage, phases)
      Circuit (breaker rating)
        Station 1
        Station 2
      Circuit
        Station 3
      Unmanaged Load (fixed kW draw)
      Step-Down Transformer (kVA)
        Sub-Panel
          Circuit
            Station 4
    Battery or Solar (connection point)
```

**Transformers** feed the panels: a service transformer feeds the top-level panels of the site, and a step-down transformer sits between a panel and a sub-panel. **Panels** represent electrical panels with breaker ratings, voltage, and phase count. Panels can contain sub-panels (nested hierarchy). **Circuits** represent individual breakers within a panel. Stations attach to circuits. **Unmanaged loads** represent non-EV electrical loads (HVAC, lighting) attached to a panel or circuit. Their power draw is subtracted from available capacity. **Batteries and solar** connect at a transformer or a panel and add capacity above that point while they report fresh readings.

The maximum continuous power of panels and circuits is computed automatically from the breaker rating and its **Continuous Load (%)**, the share of the rating that may carry a continuous load such as EV charging:

```bash
maxContinuousKw = breakerRatingAmps * voltageV * phaseFactor * continuousLoadPercent / 100 / 1000
```

The phase factor is 1 for one phase, 3 for three phases, and the square root of 3 (1.73) for a circuit on two phases of a three-phase panel, which runs at the line-to-line voltage.

Leave **Continuous Load (%)** empty to use the default of the site's country: 80 percent in the United States, Canada and every country not on the IEC list, and 100 percent in IEC countries such as Germany. For example, a 40 A circuit on a 240 V single-phase panel in the United States gives 40 A x 240 V x 0.8 = 7.68 kW. A 40 A circuit on a 230 V three-phase panel in Germany gives 40 A x 230 V x 3 x 1.0 = 27.6 kW. See [Capacity and Continuous Load](https://www.evtivity.com/docs/csms/load-management-sharing#capacity-and-continuous-load).

Enter the rating of the real branch breaker on every circuit. An EVSE without a rating counts at the continuous capacity of its circuit.

The panel voltage is the voltage of a single-phase panel or the phase-to-neutral voltage of a three-phase panel: 120 V for 208Y/120, 230 V for 400Y/230, 277 V for 480Y/277. The voltages offered are 120, 208, 220, 230, 240, 277 and 480 V. A three-phase panel does not accept 208 V or 480 V, because those are line-to-line voltages.

A circuit uses the panel voltage unless you set its **Circuit Voltage (V)**. Only a circuit on a single-phase panel can set one, at or below the panel voltage, for example a 120 V circuit on a 240 V split-phase panel. Capacity and current limits use the circuit voltage. A lower-voltage circuit draws from one leg of the panel, so the panel check counts its load in proportion: a 120 V load counts twice on a 240 V panel.

A circuit uses all panel phases unless its **Phase Connections** name one or two of them, and its capacity counts only the phases it uses.

A single-phase sub-panel under a three-phase panel can name the parent phases that feed it in **Feeding Phases** (L1, L2 or L3 line to neutral, or L1-L2, L1-L3 or L2-L3 line to line). Its load then counts only on those phases. With **Unknown (counts on every phase)**, the default, its load counts in full on every phase of the parent panel.

## Transformers

A transformer limits the power of everything it feeds. Two types exist:

| Transformer Type | Where it sits | Linked from |
|---|---|---|
| Service Transformer | Feeds the top-level panels (switchboards) of the site's service, usually the utility's pad-mounted transformer. | A top-level panel |
| Step-Down Transformer | A dry-type unit fed from a panel breaker that feeds a sub-panel, such as 480 V to 208Y/120 V for Level 2 panelboards. | A sub-panel of the panel that feeds it |

### Add a Transformer

1. Open the **Load Management** tab of the site.
2. Click **Add Transformer** in the **Electrical Infrastructure** header.
3. Enter:
   - **Transformer Type**: **Service Transformer** or **Step-Down Transformer**
   - **Transformer Name**
   - **Rated Power (kVA)**: the nameplate rating. Pick a standard rating (45 to 3750 kVA for a service transformer, 75 to 500 kVA for a step-down transformer), **Custom Rating** for another value, or **Not Rated**.
   - **Phases** and **Secondary Voltage (V)**. A three-phase transformer does not accept a line-to-line secondary voltage, as for panels.
   - **Power Factor**: turns kVA into kW, 0.80 to 1.00, default 0.95.
   - **Loading Limit (%)**: the share of the nameplate rating load management may use, 50 to 100 percent, default 100.
   - **Safety Margin (kW)**: optional.
   - **Fed from Panel**: for a step-down transformer, the panel whose breaker feeds it (required).
4. Save the form.

The capacity of a transformer is:

```bash
maxContinuousKw = ratedKva * powerFactor * loadingLimitPercent / 100
```

For example, a 500 kVA transformer at power factor 0.95 and a loading limit of 100% gives 475 kW. A transformer has no **Continuous Load (%)**. Its **Loading Limit (%)** sets its share instead. A three-phase transformer is also checked per phase, at a third of its capacity on each phase.

### Link a Transformer

A transformer is a limit only once a panel names it. Open the panel's form and pick it in **Fed by Transformer**:

- A top-level panel offers the rated service transformers of the site. The transformer then limits this panel and everything below it. Several top-level panels can name the same service transformer, and a site can have several service transformers.
- A sub-panel offers the rated step-down transformers fed from its parent panel. The transformer then sits between the parent and this sub-panel and limits the sub-panel.
- **None** removes the link.

A transformer without a rating limits nothing and cannot feed a panel. Transformers that limit nothing yet (not rated, or no panel names them) show under **Transformers Not Linked**. Transformers entered in the site layout before they became load management equipment also show there, with their names and ratings, and limit nothing until you link them.

A linked transformer shows as a row above the panels it feeds. Click it for its type, kVA, power factor, loading limit, phases, its maximum in kW and its load against its capacity, with one bar per phase for a three-phase transformer.

Below a three-phase panel, a three-phase step-down transformer carries the load of each secondary phase on two primary phases. Load management counts it that way, so a balanced load counts up to 15 percent high on the primary side, on the safe side.

Deleting a transformer keeps the panels it feeds. They no longer have its limit. Deleting a panel also deletes the step-down transformers fed from it.
