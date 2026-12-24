Generated from https://www.evtivity.com/docs/csms/local-controller-universal-layout. Do not edit.

# Panel Layout in Universal Mode

Enter the panel, its circuits and its stations on the admin page, so the controller shares the power among them.

At the end, the controller knows the panel with its circuits and stations, and shares the power among the stations.

## Before You Start

- The controller runs in Universal mode, and you are signed in to its admin page. See [Start the Controller in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-start).
- You know the ratings of the panel and its circuits, and the maximum power and the EVSEs of each station.

## Enter the Panel Layout

The panel layout is the electrical tree the stations sit on: a service transformer or a panel on top, then sub-panels, circuits and stations. A stored layout turns power sharing on, and the controller admits exactly the stations of the layout.

1. Go to **Panel Layout**.
2. Under **Set Up the Top Node**, select the **Type**: **Panel** or **Service transformer**. Select the **Strategy**: **Equal share** or **Priority based**.
3. Enter a **Name** and, if you like, an **Id**. Then enter the top node's ratings: for a panel, the **Breaker rating** (A), **Continuous load** (%), **Phases** and **Voltage** (V, phase to neutral on three-phase). For a service transformer, the **Rated power** (kVA), **Power factor** and **Loading limit** (%). Save it with **Save Top Node**.
4. Under **Add a circuit**, enter each circuit with its **Id**, **Name**, **Breaker rating** and **Phase connections**, for example `L1L2L3`, and click **Add Circuit**. Add sub-panels the same way under **Add a sub-panel**.
5. Under **Add a station**, enter each station: its **Station identity** as the CSMS knows it, its **Circuit**, **Maximum power** (kW) and its **EVSEs**, for example `1:ac:32` for one AC EVSE rated 32 A. Click **Add Station**.

![The Panel Layout page with power sharing on, the layout in use and the Top Node form.](https://www.evtivity.com/screenshots/csms/lc-admin-layout.png)

The **Tree** beside the forms shows every node and station. Click one to open its form.

![The layout tree with a depot panel, two circuits and two 22 kW stations on each.](https://www.evtivity.com/screenshots/csms/lc-admin-layout-tree.png)

Each edit is kept as a draft. When the draft forms a valid layout, it replaces the layout in use. When it does not, the page lists the problems, and the stations keep the last valid layout. For example, a station's **Maximum power** must be at least what its EVSEs can draw: one 32 A EVSE on three phases at 230 V draws 32 A x 230 V x 3 = 22.08 kW.

The budget is the top node's continuous capacity. Example: a 200 A panel at 80 percent continuous load, 230 V and three phases carries 200 A x 0.8 x 230 V x 3 = 110.4 kW.

You can also import and export the whole layout as JSON under **Import and Export**.

## Remove the Layout

**Remove Layout** on the **Panel Layout** page asks you to confirm with a checkbox. It turns power sharing off and holds every station at 0 kW until you store a new layout or turn on open admission. The controller never releases a station to its full rating by itself.

## Next Steps

- [Connect Stations in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-stations)
- [Charging Limits From Your CSMS](https://www.evtivity.com/docs/csms/local-controller-universal-limits)
- [The Rules a Local Controller Follows](https://www.evtivity.com/docs/csms/local-controller-rules)
