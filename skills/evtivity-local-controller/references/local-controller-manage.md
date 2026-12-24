Generated from https://www.evtivity.com/docs/csms/local-controller-manage. Do not edit.

# Manage a Local Controller

Set what a Local Controller does for its members, fill its Local Auth List, change its CSMS password, or delete it.

This page shows you how to set what a Local Controller does for its members, change its CSMS password and delete it.

## Before You Start

- The controller is registered. See [Register a Local Controller](https://www.evtivity.com/docs/csms/local-controller-register).
- You need `stations:write`. To set the functions, you also need `settings.stationConfig:write`.

## Set the Functions

**Functions** decide what the controller does for its members. The card shows the functions **Set by the CSMS** and those **Reported by the Controller**.

| Function | What the controller does |
|---|---|
| **Authorization Cache** | Remembers the CSMS's answers for RFID cards and uses them while the CSMS is unreachable |
| **Local Authorization List** | Authorizes the RFID cards of its own **Local Auth List** while the CSMS is unreachable |
| **Local Load Balancing** | Shares the budget of a delegated panel among its members |
| **Proxy** | Only relays messages. It cannot be combined with another function |

A new controller gets **Authorization Cache** and **Local Authorization List**. The CSMS adds **Local Load Balancing** when you delegate a panel and removes it when the delegation ends.

1. On the **Details** tab, click **Edit Functions**.
2. Select at least one function.
3. Click **Save**.

The controller reports the OCPP variable `SmartChargingCtrlr.Enabled` as true whenever its software supports power sharing, with or without **Local Load Balancing**. **Functions** show whether power sharing runs.

The CSMS sends the functions to a connected controller at once. An offline controller gets them at its next boot. When the controller reports other functions than the CSMS set, the card says so, and the CSMS sends them again at the next boot. Editing needs `stations:write` and `settings.stationConfig:write`.

## Local Auth List of the Controller

The controller page has a **Local Auth List** tab. It works like the [Local Auth List](https://www.evtivity.com/docs/csms/local-auth-list) of a station: add RFID cards, remove them and push the list. The CSMS pushes it to the controller, which authorizes those cards for all its members while the CSMS is unreachable. Each member keeps its own station list too.

Viewing the tab needs `tokens:read`. While **Enable Local Controllers** is off, the list routes answer `400 LOCAL_CONTROLLER_DISABLED` for a controller.

## Change the CSMS Password

A controller with security profile 2 signs in to the CSMS with a password. Change it when someone who knew it leaves, or when you suspect that it leaked. The controller must be online.

1. Open the controller and go to **CSMS Password**.
2. Click **Rotate Credentials** and confirm.

The CSMS creates a new password and sends it to the controller, which stores it encrypted. The old password stops working once the controller accepts the new one. If the change fails, the old password stays valid.

The password in the controller's bootstrap file no longer works after that. When you replace the gateway, set a new password in the CSMS and enter it in the new bootstrap file.

![The CSMS Password card with the Rotate Credentials button.](https://www.evtivity.com/screenshots/csms/local-controller-password.png)

## Delete a Controller

**Delete Local Controller** on the **Details** tab deletes the controller and its connection record. Remove its members and its delegated panel first, else the CSMS answers `409 LOCAL_CONTROLLER_IN_USE`.

## Next Steps

- [The Local Controller Page](https://www.evtivity.com/docs/csms/local-controller-page)
- [Local Controller Members](https://www.evtivity.com/docs/csms/local-controller-members)
- [Update or Restart a Local Controller](https://www.evtivity.com/docs/csms/local-controller-update)
