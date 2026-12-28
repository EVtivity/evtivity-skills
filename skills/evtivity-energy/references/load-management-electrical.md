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

- **Transformers** feed the panels: a service transformer feeds the top-level panels of the site, and a step-down transformer sits between a panel and a sub-panel.
- **Panels** represent electrical panels with breaker ratings, voltage, and phase count. Panels can contain sub-panels (nested hierarchy).
- **Circuits** represent individual breakers within a panel. Stations attach to circuits.
- **Unmanaged loads** represent non-EV electrical loads (HVAC, lighting) attached to a panel or circuit. Their power draw is subtracted from available capacity.
- **Batteries and solar** connect at a transformer or a panel and add capacity above that point while they report fresh readings.

## Capacity of a Panel or Circuit

The maximum continuous power of panels and circuits is computed automatically from the breaker rating and its **Continuous Load (%)**. That is the share of the rating that may carry a continuous load such as EV charging:

```bash
maxContinuousKw = breakerRatingAmps * voltageV * phaseFactor * continuousLoadPercent / 100 / 1000
```

The phase factor is 1 for one phase and 3 for three phases. A circuit on two phases of a three-phase panel runs at the line-to-line voltage, and its factor is the square root of 3 (1.73).

Leave **Continuous Load (%)** empty to use the default of the site's country: 80 percent in the United States, Canada and every country not on the IEC list, and 100 percent in IEC countries such as Germany. For example, a 40 A circuit on a 240 V single-phase panel in the United States gives 40 A x 240 V x 0.8 = 7.68 kW. A 40 A circuit on a 230 V three-phase panel in Germany gives 40 A x 230 V x 3 x 1.0 = 27.6 kW. See [Capacity and Continuous Load](https://www.evtivity.com/docs/csms/load-management-capacity).

Enter the rating of the real branch breaker on every circuit. An EVSE without a rating counts at the continuous capacity of its circuit.

## Voltage and Phases

The panel voltage is the voltage of a single-phase panel or the phase-to-neutral voltage of a three-phase panel: 120 V for 208Y/120, 230 V for 400Y/230, 277 V for 480Y/277. The voltages offered are 120, 208, 220, 230, 240, 277 and 480 V. A three-phase panel does not accept 208 V or 480 V, because those are line-to-line voltages.

A circuit uses the panel voltage unless you set its **Circuit Voltage (V)**. Only a circuit on a single-phase panel can set one, at or below the panel voltage, for example a 120 V circuit on a 240 V split-phase panel. Capacity and current limits use the circuit voltage. A lower-voltage circuit draws from one leg of the panel, so the panel check counts its load in proportion: a 120 V load counts twice on a 240 V panel.

A circuit uses all panel phases unless its **Phase Connections** name one or two of them, and its capacity counts only the phases it uses. A panel stays three-phase while a three-phase battery or solar array is connected to it.

A single-phase sub-panel under a three-phase panel can name the parent phases that feed it in **Feeding Phases**. The choices are L1, L2 or L3 line to neutral, or L1-L2, L1-L3 or L2-L3 line to line. Its load then counts only on those phases. With **Unknown (counts on every phase)**, the default, its load counts in full on every phase of the parent panel.

## Next Steps

- [Transformers](https://www.evtivity.com/docs/csms/load-management-transformers): Add the transformers of a site and link them to the panels they feed.
- [Capacity and Continuous Load](https://www.evtivity.com/docs/csms/load-management-capacity): Which share of a breaker or fuse rating load management uses, by country, and when to change it.
- [Set Up Load Management](https://www.evtivity.com/docs/csms/load-management-setup): Create the electrical hierarchy of a site and turn load management on.
