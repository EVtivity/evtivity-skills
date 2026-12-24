Generated from https://www.evtivity.com/docs/csms/local-controller-how-it-works. Do not edit.

# How a Local Controller Works

A plain overview of what a Local Controller does online and offline, its two modes, and the safety rules it follows, station certificates included.

This page explains what a Local Controller does for a site, online and offline, and the rules it follows to keep every panel and circuit within its limit.

## What the Controller Does

The stations of a site connect to the controller, and the controller opens one connection to the CSMS for each station. The CSMS sees each station as an ordinary station. The controller passes every message between a station and the CSMS unchanged, with two exceptions:

- It keeps the session limits the CSMS sets and applies them itself. See [Session Limits From the CSMS](https://www.evtivity.com/docs/csms/local-controller-session-limits).
- It holds a CSMS command that could lift its own limit on a station until the other stations leave room for it. See [How the Controller Keeps Its Limit](https://www.evtivity.com/docs/csms/local-controller-limit).

The controller does three things on its own:

- It shares the power of one panel among its stations, online and offline.
- It authorizes RFID cards while the CSMS is unreachable.
- It stores the transaction messages of its stations while the CSMS is unreachable, and sends them when the connection is back.

## In This Section

- [Session Limits From the CSMS](https://www.evtivity.com/docs/csms/local-controller-session-limits): How a Local Controller keeps the session limits the CSMS sets and applies them to each EVSE.
- [How the Controller Keeps Its Limit](https://www.evtivity.com/docs/csms/local-controller-limit): Which charging profiles a Local Controller sends to a station, and what it does with CSMS commands that could lift its limit.
- [How the Controller Checks Station Certificates](https://www.evtivity.com/docs/csms/local-controller-certificate-checks): The rules a Local Controller follows for stations that sign in with a client certificate.
- [The Rules a Local Controller Follows](https://www.evtivity.com/docs/csms/local-controller-rules): The safety, offline, power sharing and update rules behind every decision of a Local Controller.

## Two Modes

The EVtivity Local Controller runs in one of two modes. The mode decides where the controller gets its setup. Charging, offline operation and power sharing work the same in both.

- **Universal mode** works with any OCPP CSMS. You set the controller up on its admin page. See [Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-mode).
- **EVtivity mode** works with the EVtivity CSMS. The CSMS registers the controller, sends its member list and its power budget, signs its certificate and updates it. See [Register a Local Controller](https://www.evtivity.com/docs/csms/local-controller-register).

## The Budget

The controller shares one **budget** among its stations. In EVtivity mode, the CSMS allocates the whole site and sends the controller a budget for its delegated panel. In Universal mode, the budget is fixed: it is the continuous capacity of the top of the panel layout you enter on the admin page.

Example: a panel has a 200 A breaker at 230 V per phase, three-phase. At 80 percent continuous load it carries 200 A x 0.8 x 230 V x 3 phases = 110.4 kW. Four 22 kW stations would draw 88 kW, which fits. Six would draw 132 kW, which does not. With **Equal Share**, the controller gives each of the six charging cars 110.4 kW / 6 = 18.4 kW.

## Offline and Back

**No Session Is Lost, No Limit Is Passed**

- 1. The Link Drops: stations stay on the controller
- 2. Keep Charging: RFID cards checked on site, power within the budget
- 3. Store Every Message: per station, in order
- 4. The Link Is Back: messages sent in order, refused ones held

Connections:

- 1. The Link Drops -> 2. Keep Charging
- 2. Keep Charging -> 3. Store Every Message
- 3. Store Every Message -> 4. The Link Is Back

1. The connection to the CSMS drops. OCPP 2.0.1 and 2.1 stations stay connected to the controller. OCPP 1.6 stations continue on their own.
2. Drivers start with their RFID cards. The controller checks each card against its Authorization Cache and, in EVtivity mode, its Local Authorization List. Power sharing goes on within the last budget.
3. The controller stores every transaction message of each station, in order.
4. When the connection is back, the controller sends the stored messages of each station in their original order, with the station's own times. A message the CSMS refuses three times is held until you send it again.

## Next Steps

- [The Rules a Local Controller Follows](https://www.evtivity.com/docs/csms/local-controller-rules)
- [Local Power Sharing](https://www.evtivity.com/docs/csms/local-controller-power-sharing)
- [Controller Hardware](https://www.evtivity.com/docs/csms/local-controller-hardware)
