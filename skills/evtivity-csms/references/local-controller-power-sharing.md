Generated from https://www.evtivity.com/docs/csms/local-controller-power-sharing. Do not edit.

# Local Power Sharing

Hand a panel to a Local Controller so it shares one power budget among its member stations, also while the CSMS is unreachable.

This page shows you how to hand a panel of a site's load management tree to a Local Controller, and what changes for that panel.

## Overview

A **delegated panel** is a panel whose stations a Local Controller manages. The CSMS then treats the whole panel as one load: the controller. Each load management cycle, the CSMS allocates the site as usual and sends the controller one budget for the panel. The controller divides that budget among its members and sets one station limit on each.

Because the controller holds the budget, power sharing goes on while the CSMS is unreachable. The controller keeps the last budget the CSMS sent until a new one arrives.

Each controller manages at most one panel. Inside it, the controller uses the site's strategy, **Equal Share** or **Priority Based**, with the same rules as the CSMS. See [How Load Management Works](https://www.evtivity.com/docs/csms/load-management-how-it-works).

## Which Part the Controller Takes Over

You hand one panel of the site's electrical tree to the controller. The CSMS keeps managing the grid connection, the transformers, the other panels and circuits, and their stations.

**Who Manages Which Part**

- Grid Connection: managed by the CSMS
- Transformer: managed by the CSMS
- Main Panel: managed by the CSMS
- Circuit 1: managed by the CSMS
- Panel Handed Over: the CSMS counts it as one load
- Circuit 2: managed by the Local Controller
- Circuit 3: managed by the Local Controller

Connections:

- Grid Connection -> Transformer
- Transformer -> Main Panel
- Main Panel -> Circuit 1
- Main Panel -> Panel Handed Over
- Panel Handed Over -> Circuit 2
- Panel Handed Over -> Circuit 3

**Who Sends the Limits**

- CSMS: shares the power of the whole site
- Local Controller: gateway on site
- Stations on Circuit 1
- Stations on Circuits 2 and 3

Connections:

- CSMS -> Stations on Circuit 1 (limit over the internet)
- CSMS <-> Local Controller (one budget, status back)
- Local Controller -> Stations on Circuits 2 and 3 (limit on site)

| | Load management only | With a Local Controller |
|---|---|---|
| What decides the panel's budget | The CSMS, as part of the whole site | The CSMS, as part of the whole site |
| Who sends each station its limit | The CSMS, over the internet | The controller, on site |
| When the internet drops | No new limit reaches the stations until the link is back | The controller keeps sharing the last budget among its stations |
| Strategies | Equal Share, Priority Based or Departure Aware | Equal Share or Priority Based |

**Load Management Only**

- CSMS: internet down: no new limit
- Station 1
- Station 2
- Station 3

Connections:

- CSMS -> Station 1 (limit)
- CSMS -> Station 2 (limit)
- CSMS -> Station 3 (limit)

**With a Local Controller**

- CSMS: shares the power of the whole site
- Local Controller: internet down: keeps sharing the last budget
- Station 1
- Station 2
- Station 3

Connections:

- CSMS <-> Local Controller (one budget, status back)
- Local Controller -> Station 1 (limit)
- Local Controller -> Station 2 (limit)
- Local Controller -> Station 3 (limit)

## Before You Start

- Load management is set up for the site, with the panel and its circuits. See [Set Up Load Management](https://www.evtivity.com/docs/csms/load-management-setup).
- The site uses **Equal Share** or **Priority Based**. **Departure Aware** is not supported with a delegated panel.
- Every station on the panel and the circuits below it is a member of the controller, and every member of the controller is on that panel. See [Local Controller Members](https://www.evtivity.com/docs/csms/local-controller-members).
- No panel above or below it is delegated to another controller.
- The controller runs a supported version. A controller marked **Unsupported Version** cannot take a panel.
- You need `loadManagement:write` and `stations:write`.

## Delegate a Panel

1. Open the controller page and click the **Load Management** tab.
2. Select the **Delegated Panel**.
3. Click **Save**.

The CSMS refuses the change with `409` when a requirement above is not met:

| Code | Cause |
|---|---|
| `LOCAL_CONTROLLER_DELEGATION_INVALID` | The panel is at another site, a panel above or below it is delegated, or a station on it is not a member (or a member is not on it) |
| `LOCAL_CONTROLLER_STRATEGY_UNSUPPORTED` | The site uses **Departure Aware** |
| `LOCAL_CONTROLLER_VERSION_UNSUPPORTED` | The controller runs a version this CSMS does not support |
| `LOCAL_CONTROLLER_EXTENSION_UNSUPPORTED` | The controller does not run the EVtivity extension: only the EVtivity Local Controller in EVtivity mode takes a panel |

![The Load Management tab of a Local Controller with a delegated panel.](https://www.evtivity.com/screenshots/csms/local-controller-load-management.png)

### What You'll See

On the site's **Load Management** tab, the panel shows **Managed by local controller** with the controller's name. The CSMS adds **Local Load Balancing** to the controller's functions.

## How the Budget Works

The CSMS counts the delegated panel as one station, the controller, with the panel's capacity as its maximum. The controller's sessions get the highest load priority of its members. The CSMS sends the budget as a station limit in amperes per phase at the panel voltage.

Example: a panel rated 100 A at 230 V, three-phase, can carry 100 A x 230 V x 3 phases = 69 kW. The site's other loads leave 80 A for the panel this cycle. The CSMS sends the controller 80 A per phase, which is 80 A x 230 V x 3 = 55.2 kW. With 4 members charging under **Equal Share**, the controller gives each about 13.8 kW.

The CSMS stays on the safe side while it waits for the controller:

- Until the controller reports a recent status for the current configuration that keeps its members within the budget, the CSMS counts the panel at its full capacity.
- After the CSMS lowers the budget, it raises no limit at the site until the controller confirms the lower budget.
- When the controller of a delegated panel no longer reports the EVtivity extension, its **Load Management** tab shows a warning, and the CSMS keeps counting the panel at its full capacity until a current zone status arrives.

## What Changes for the Panel

- You cannot set a limit on a member or on the controller. Every charging limit and charging profile route answers `400 CHARGING_PROFILE_LOAD_MANAGED`, and the **Charging Limit Check** cannot run on them.
- Inside the panel, the controller sets one station limit on each member, whatever limit method the station has in the CSMS.
- The site cannot switch to **Departure Aware** while a panel is delegated.
- A station move, or a circuit or panel delete, that would put a non-member on the panel or a member off it is refused with `409 LOCAL_CONTROLLER_CIRCUIT_INVALID`.
- A member on the panel cannot leave the controller. Move it off the panel or end the delegation first.

When a delegation starts or ends, the CSMS forgets the limits it stored for the members. Until the new manager's first limit is in force, each member counts at its full rating.

## End a Delegation

1. Open the controller page and click the **Load Management** tab.
2. Select **No delegated panel**.
3. Click **Save**.

The CSMS manages the panel's stations directly again from its next cycle, and removes **Local Load Balancing** from the controller's functions.

## Next Steps

- [How a Local Controller Works](https://www.evtivity.com/docs/csms/local-controller-how-it-works#the-rules-it-follows)
- [Local Controller Offline Operation](https://www.evtivity.com/docs/csms/local-controller-offline)
- [Load Management Sharing](https://www.evtivity.com/docs/csms/load-management-sharing)
- [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods)
