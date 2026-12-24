Generated from https://www.evtivity.com/docs/csms/local-controller-delegate-panel. Do not edit.

# Delegate a Panel

Hand a panel of a site to a Local Controller, and take it back.

At the end, the controller shares the budget of the panel among its stations. You also learn how to take the panel back.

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

## End a Delegation

1. Open the controller page and click the **Load Management** tab.
2. Select **No delegated panel**.
3. Click **Save**.

The CSMS manages the panel's stations directly again from its next cycle, and removes **Local Load Balancing** from the controller's functions.

## Next Steps

- [Local Power Sharing](https://www.evtivity.com/docs/csms/local-controller-power-sharing)
- [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods)
- [Local Controller Offline Operation](https://www.evtivity.com/docs/csms/local-controller-offline)
