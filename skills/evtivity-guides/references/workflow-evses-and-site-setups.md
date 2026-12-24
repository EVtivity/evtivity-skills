# EVSEs, connectors and site setups

Part of the evtivity-guides skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/evses-and-connectors.md`, `references/charging-site-connection-setups.md`.

- OCPP 2.0.1 and 2.1 have three levels (station, EVSE, connector); one EVSE charges one car at a time. OCPP 1.6 has connectors only, and EVtivity stores each 1.6 connector as an EVSE with one connector of the same number.
- Five site setups: a station with its own link, stations behind one router, a local proxy, a local controller with OCPP chargers, and a master with non-OCPP extenders. Only the last one, in its one-station form, shows many chargers as one station with many EVSEs.
- For that form, station units group the EVSEs by physical charger so the portal, the app, the site layout and OCPI (`physical_reference`) name each charger. Sessions, commands and billing stay with the station. Setup: evtivity-csms (Stations, Units).
