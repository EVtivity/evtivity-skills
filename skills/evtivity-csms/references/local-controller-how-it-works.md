Generated from https://www.evtivity.com/docs/csms/local-controller-how-it-works. Do not edit.

# How a Local Controller Works

A plain overview of what a Local Controller does online and offline, its two modes, and the safety rules it follows.

This page explains what a Local Controller does for a site, online and offline, and the rules it follows to keep every panel and circuit within its limit.

## What the Controller Does

The stations of a site connect to the controller, and the controller opens one connection to the CSMS for each station. The CSMS sees each station as an ordinary station. The controller passes every message between a station and the CSMS, with one exception: it refuses CSMS commands that could lift its own limit on a station. See [The Rules It Follows](#the-rules-it-follows).

The controller does three things on its own:

- It shares the power of one panel among its stations, online and offline.
- It authorizes RFID cards while the CSMS is unreachable.
- It stores the transaction messages of its stations while the CSMS is unreachable, and sends them when the connection is back.

## Two Modes

The EVtivity Local Controller runs in one of two modes. The mode decides where the controller gets its setup. Charging, offline operation and power sharing work the same in both.

- **Universal mode** works with any OCPP CSMS. You set the controller up on its admin page. See [Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-mode).
- **EVtivity mode** works with the EVtivity CSMS. The CSMS registers the controller, sends its member list and its power budget, signs its certificate and updates it. See [Register a Local Controller](https://www.evtivity.com/docs/csms/local-controller-register).

## The Budget

The controller shares one **budget** among its stations. In EVtivity mode, the CSMS allocates the whole site and sends the controller a budget for its delegated panel. In Universal mode, the budget is fixed: it is the continuous capacity of the top of the panel layout you enter on the admin page.

Example: a panel with a 200 A breaker at 230 V per phase, three-phase, at 80 percent continuous load carries 200 A x 0.8 x 230 V x 3 phases = 110.4 kW. Four 22 kW stations would draw 88 kW, which fits. Six would draw 132 kW, which does not. With **Equal Share**, the controller gives each of the six charging cars 110.4 kW / 6 = 18.4 kW.

## Offline and Back

![The CSMS link drops, the stations keep charging with RFID cards checked by the controller and power shared within the last budget, the controller stores each station's transaction messages in order, and when the link is back it sends them in their original order and keeps any message the CSMS refuses.](https://www.evtivity.com/images/docs-lc-offline.png)

1. The connection to the CSMS drops. The stations stay connected to the controller.
2. Drivers start with their RFID cards. The controller checks each card against its Authorization Cache and, in EVtivity mode, its Local Authorization List. Power sharing goes on within the last budget.
3. The controller stores every transaction message of each station, in order.
4. When the connection is back, the controller sends the stored messages of each station in their original order, with the station's own times. A message the CSMS refuses three times is held, never deleted.

## The Rules It Follows

Every decision of the controller follows the same short list of rules, grouped here by what they protect. The controller runs the same power sharing rules as the CSMS load management. See [How Load Management Works](https://www.evtivity.com/docs/csms/load-management-how-it-works#the-rules-it-follows).

### Safety

Never over a limit.

- **Every level counts.** No panel, circuit or phase of the controller's layout goes over its limit, counting each station at the most it might still draw.
- **The CSMS cannot lift the limit.** A CSMS command that would raise or replace the controller's limit on a station is refused by the controller. The station never sees it. See the flow below.
- **A clear waits for room.** A CSMS command that would remove the controller's limit on a station goes out only when the other stations leave room for that station at its full rating. When room does not come in time, the controller refuses it.
- **Unsure means 0 kW.** A panel layout the controller cannot read, or a removed layout, holds every station at 0 kW. The controller never releases a station to its full rating by itself.
- **The budget never rises by itself.** A restart, a mode switch or a lost CSMS connection never raises the budget.

**What Happens to a CSMS Command for a Station**

1. The CSMS sends a station a command.
2. Would it raise or replace the controller limit on the station? Yes: The controller refuses it. The station never sees it (For example a station-wide maximum limit).
3. Would it remove the controller limit on the station? Yes: It waits until the other stations leave room for this one at its full rating, then goes out. Refused when room does not come in time.
4. Otherwise: The controller passes it to the station.

- The controller checks only the stations it limits. Stations of a controller that only relays get every command.
- A command the controller cannot read safely is refused.

### Caution

Assume the worst when unsure.

- **A new station counts at full power.** A station that joins counts at its full rating until the controller has read its limits and removed any station-wide maximum another system set.
- **No reading counts as full power.** A charging station whose last power reading is older than 180 seconds counts at its full rating until a new reading comes.
- **No answer counts as full power.** A station that has not accepted its limit counts at the most it might draw.

### Offline

Keep charging and keep every message.

- **Charging goes on.** RFID cards are checked on site, and power sharing goes on within the last budget.
- **No message is lost.** Transaction messages are stored and sent in their original order, per station. A restart, an update or a mode switch drops none.
- **Refused messages are held.** A message the CSMS refuses three times is kept until you retry it. In EVtivity mode the CSMS shows it. See [Held Transaction Messages](https://www.evtivity.com/docs/csms/local-controller-offline#held-transaction-messages). In Universal mode the admin page shows it, to retry or export.

### Power Sharing

Share only within the layout.

- **Only known stations join.** With power sharing on, only the stations of the panel layout are admitted. Any other station is refused, so every station that draws power is counted.
- **Pick how to share.** **Equal Share** or **Priority Based**, the same rules as the CSMS. See [How Load Management Shares Power](https://www.evtivity.com/docs/csms/load-management-sharing).
- **One panel.** The controller shares the power of one panel and everything below it. The CSMS manages the rest of the site.

### Order

Only the operator changes the setup.

- **No OCPP message changes the mode.** Only the operator does, on the admin page or in the controller's bootstrap file.
- **Every change is recorded.** Each change on the admin page needs a signed-in session and is written to the audit log before it applies.
- **Updates wait for idle stations.** A controller update installs when no station charges, and rolls back when the new version is not healthy within 10 minutes.

## Next Steps

- [Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-mode): set up the controller for any OCPP CSMS.
- [Local Power Sharing](https://www.evtivity.com/docs/csms/local-controller-power-sharing): hand a panel to the controller in EVtivity mode.
- [Controller Hardware](https://www.evtivity.com/docs/csms/local-controller-hardware): pick the gateway the controller runs on.
