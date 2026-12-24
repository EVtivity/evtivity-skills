Generated from https://www.evtivity.com/docs/basics/station-display-messages. Do not edit.

# How Station Screens Work

How EV chargers display messages today, what the OCPP 2.x spec defines, and how EVtivity drives the on-charger screen.

This page explains how the screen of a charger is updated in modern EV charging networks: what hardware vendors do, what OCPP standardizes, and what it doesn't.

## How the Industry Handles On-Charger Messaging

There is no single way to drive a charger's screen. What you see at a public charger today usually comes from one of four layers, often combined.

1. **Firmware-default screens.** The simplest case. The charger ships with a small set of fixed screens baked into firmware (welcome, plug-in prompt, charging stats, error code). The CSMS does not control any of this. Networks that buy commodity hardware and never invest in messaging end up here. Drivers see whatever the manufacturer chose to ship.

2. **Vendor-specific config keys.** Most major hardware vendors expose a handful of OCPP configuration keys that drive on-screen text - things like `welcomeText`, `idleMessage`, `qrUrl0`, or `connCode0`. The keys are vendor-proprietary and usually undocumented in the OCPP spec. Operators tune these once during provisioning and rarely touch them again. Useful for static branding, useless for live data.

3. **Vendor `DataTransfer` extensions.** OCPP 1.6 has no standard "set screen" command, so vendors layered their own on top of the generic `DataTransfer` action. A typical pattern is `DataTransfer(vendorId="com.acme", messageId="DisplayText", data=...)` carrying a JSON or text payload that the firmware parses into the active screen. Each vendor invents its own contract. Networks running mixed fleets end up maintaining a dispatch table that picks the right vendor format per station.

4. **OCPP 2.x `SetDisplayMessage`.** The 2.x spec introduced a real, standardized command for on-charger messaging. The CSMS sends `SetDisplayMessage` with a slot id, a `MessageState` enum (Idle / Charging / Suspended / Discharging / Faulted / Unavailable), a priority, optional time bounds, and the message body. The firmware stores the message and renders the slot whose `MessageState` matches the station's current condition. `ClearDisplayMessage` removes a slot, `GetDisplayMessages` reads them back.

The 2.x design is a big step up because it gives the CSMS deterministic control over which screen the driver sees, but it covers only what 2.x stations support natively. The OCPP 2.x fleet is still small relative to the installed 1.6 base, so most production networks today run a hybrid: standardized `SetDisplayMessage` for new 2.x hardware, vendor `DataTransfer` for some 1.6 vendors, vendor config keys for others, and firmware defaults for the rest.

## In This Section

- [How EVtivity Updates Station Screens](https://www.evtivity.com/docs/basics/evtivity-station-screens): Which screen slots EVtivity manages, what triggers an update, and what OCPP 1.6 stations show.
- [Station Message Templates](https://www.evtivity.com/docs/csms/station-message-templates): The template editor, variables, settings and tax note of the messages on station screens.

## What OCPP 2.x Actually Standardizes

OCPP 2.x splits station state into three different enums and conflating them is the most common source of bugs when integrators wire up display messages.

- **ConnectorStatus** (from `StatusNotification`): `Available`, `Occupied`, `Reserved`, `Unavailable`, `Faulted`. Coarse grained.
- **chargingState** (from `TransactionEvent`): `Charging`, `EVConnected`, `SuspendedEV`, `SuspendedEVSE`, `Idle`. Reported only while a transaction is active.
- **MessageState** (in `SetDisplayMessage`): `Idle`, `Charging`, `Suspended`, `Discharging`, `Faulted`, `Unavailable`. The station automatically renders the slot whose state matches its current condition. OCPP 2.0.1 has only `Idle`, `Charging`, `Faulted`, and `Unavailable`.

The CSMS's job is to take the connector and chargingState signals it receives over OCPP and translate them into the right `MessageState` slot pushes. The firmware then handles slot selection automatically as the underlying state changes.

## Next Steps

- [How EVtivity Updates Station Screens](https://www.evtivity.com/docs/basics/evtivity-station-screens) for the slots and updates EVtivity sends
- [Station Message Templates](https://www.evtivity.com/docs/csms/station-message-templates) to change what the screens say
- [Charging Session Lifecycle](https://www.evtivity.com/docs/basics/station-lifecycle) for how the connector status and `chargingState` change through a session
