Generated from https://www.evtivity.com/docs/basics/ev-behaviors-by-brand. Do not edit.

# Charging Behaviors by Car Brand

How Tesla, Hyundai, Kia, Nissan, Ford, VW, Audi and Porsche cars behave while they charge, and what the station reports.

This page lists how the cars of each major brand behave during a charge. For the symptoms and a checklist, see [EV Charging Behaviors](https://www.evtivity.com/docs/basics/ev-charging-behaviors).

## Tesla (Model 3, Y, S, X, Cybertruck)

**Scheduled charging in the car app/screen.** The driver can set a scheduled start time on the vehicle (Charging → Schedule). The car then sits in standby with a **blue charge-port LED** and refuses to draw current until the scheduled window. Over OCPP this looks like a connector that authorized successfully and immediately reports `SuspendedEV`. The session can sit in this state for hours and is normal. It will start at the scheduled time without operator intervention. Confusingly, drivers often forget the timer is set in the car (vs. the wallbox or backend) and report the station as broken.

**Hard stop below the EV's minimum current.** On AC, most vehicles refuse to charge below **6 A** per phase. When OCPP load management or smart-charging schedules drop the offered current under that threshold, the vehicle does not scale down. It **stops** and shows `SuspendedEV`. Worse, when power is restored the vehicle does **not auto-resume**; the driver must unplug and replug to start a new session. Avoid limits below 6 A per phase on AC.

**Scheduled Precondition.** If the driver enabled Scheduled Precondition (separate from Scheduled Charging), the car runs cabin and battery preconditioning immediately before the scheduled departure time. During preconditioning the car may briefly draw power for HVAC even outside the charging window, visible as a short `Charging` window followed by `SuspendedEV` again.

**OCPP support is limited.** Tesla Wall Connector Gen 3 historically had no OCPP support. Newer firmware now offers OCPP 1.6, but field deployment is uneven. If you operate Tesla wall connectors as part of a network, verify the firmware version supports OCPP before commissioning.

**Plug & Charge** is region-locked and depends on the network. Outside Tesla's own Supercharger network, expect the driver to authenticate via RFID or the operator's app rather than ISO 15118 contract certificates.

## Hyundai / Kia (Ioniq 5, Ioniq 6, EV6, EV9, Niro EV, E-GMP Platform)

**Battery preconditioning is gated on navigation.** Modern e-GMP vehicles only auto-precondition the battery when the driver routes to a DC fast charger via the in-car navigation. If the driver shows up cold without nav routing, the vehicle accepts power slowly until the pack warms. This shows as a long `Charging` window with low energy delivery, occasional `SuspendedEV`, and gradual ramp-up over 10 to 20 minutes. Earlier firmware versions don't precondition automatically at all. Manual activation is via a service menu.

**V2L active.** Most e-GMP vehicles support Vehicle-to-Load. The driver may use the V2L adapter while plugged in. The station can then see unusual current draw patterns, or `SuspendedEV` when the V2L load exceeds what the AC EVSE can offer.

**Plug & Charge.** Ioniq 6 is the first Hyundai with native Plug & Charge support; the Ioniq 5's P&C availability depends on the network, currently primarily Electrify America in the US. Stations rolling out ISO 15118 should expect mixed P&C results across the e-GMP fleet.

**Charge port communication delays.** A small percentage of e-GMP units have intermittent CCS handshake delays (4 to 10 seconds extra during the initial cable-check phase). If you see authorize succeed but the actual `StartTransaction` (OCPP 1.6) / `TransactionEvent` (OCPP 2.x) lag, this is often the cause and is benign.

## Nissan Leaf

These notes cover the models with 24, 30, 40 and 62 kWh.

**Onboard charge timer overrides AC sessions.** The Leaf has a per-vehicle charge timer (set on the dash). When the timer is active and the driver plugs into AC, the car ignores the connection until the timer's scheduled start. Same `SuspendedEV` symptom as Tesla. The driver can override by pressing **Charge Timer Off** on the dash or holding the cabin start button.

**CHAdeMO bypasses the timer.** DC fast charging via CHAdeMO ignores the onboard timer entirely. Drivers can plug in and start immediately regardless of timer state.

**Rapidgate (24/30/40 kWh models).** Older Leafs without active battery cooling severely throttle DC fast charging after 1 to 2 consecutive sessions on a warm day. The station reports normal `Charging` but actual delivered power drops from 50 kW to 22 kW to 8 kW over the session. This is a vehicle-side limitation; nothing the CSMS can do.

**12V battery faults.** Leafs are sensitive to weak 12V auxiliary batteries. If the 12V is low, the high-voltage contactors won't close and the station never sees a real `Authorize`: the cable plugs in, the station reports `Preparing` (1.6) or `Occupied` (2.1), and nothing else happens for minutes. If a Leaf is stuck in `Preparing` with no progress, suggest the driver check 12V battery state.

## Ford Mustang Mach-E / F-150 Lightning

**Auto-resume on power restoration.** Unlike Tesla, Ford EVs reliably auto-resume when OCPP load management restores power above the EV's minimum threshold (~6 A). They handle scaling well across the full range.

**Departure schedule (FordPass app).** When a departure time is set in FordPass, the car waits before charging. Identical OCPP signature to Tesla's scheduled charging.

**Pro Power Onboard.** F-150 Lightning supports vehicle-to-grid and bidirectional power. With newer ISO 15118-20 stations the station may report a negative power value (V2G). Most current OCPP 2.1 stations don't support this yet.

## VW / Audi / Porsche (MEB, J1)

**11 kW AC cap on most MEB models.** ID.3, ID.4, ID.5, Q4 e-tron all cap at 11 kW AC charging regardless of station capability. Some early build dates capped at 7.4 kW. A driver firmware update fixes this on most VINs.

**Battery preconditioning is automatic on Porsche Taycan / Audi e-tron GT** when DC fast charger is set as nav destination. No explicit precondition button.

**Departure timer behavior matches Tesla**: set in the car, the vehicle waits, station shows `SuspendedEV`.
