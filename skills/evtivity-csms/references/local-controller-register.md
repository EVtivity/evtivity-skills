Generated from https://www.evtivity.com/docs/csms/local-controller-register. Do not edit.

# Register a Local Controller

Register a Local Controller before it connects, read its page and tabs, set its functions, and handle a station that reports itself as an unregistered controller.

This page shows you how to register a Local Controller, what its page shows, and how to set what it does for its members.

## Overview

The CSMS accepts a Local Controller only after you register it. You register it on the **Local Controllers** page before its first connection, with the identity and credentials you also put in the controller's bootstrap file.

The EVtivity Local Controller connects to the CSMS in EVtivity mode. Its bootstrap file holds `"mode": "evtivity"`, the CSMS address in `csmsUrl` (for example `wss://csms.example.com:8443`) with the CA in `csmsRootCaFile`, and the credentials in `security`: profile 2 with the commissioning `password`, or profile 3 with `clientCertificateFile` and `clientKeyFile`. A controller from another vendor follows its own setup. See [Controllers From Other Vendors](https://www.evtivity.com/docs/csms/local-controller-other-vendors).

The **Register Local Controller** form says so too: power sharing and held message reports need the EVtivity Local Controller in EVtivity mode. Controllers from other vendors that follow the OCA note connect with fewer features.

The list shows each controller's **Identity**, **Site**, **DNS Name**, **Status**, **Version** and **Members**. Filter it by **Site**, or search by identity, DNS name or site.

## Before You Start

- Turn on **Enable Local Controllers**. See [Turn On Local Controllers](https://www.evtivity.com/docs/csms/local-controllers#turn-on-local-controllers).
- You need `stations:write`. While a Local Controller CA is set up, you also need `certificates:write`.
- The site exists. A controller belongs to one site, and only stations of that site can join it.
- You know the controller's DNS name, the name stations reach it at, for example `lc01.lc.example.com`. Put it under your Controller Domain Suffix for automatic signing. See [Local Controller Certificates](https://www.evtivity.com/docs/csms/local-controller-certificates).

## Register the Controller

1. Open **Local Controllers** in the navigation.
2. Click **Register Local Controller**.
3. Enter the **OCPP Identity**: the identity the controller uses on its own connection to the CSMS, 1 to 128 letters, digits and `* - _ = : + | @ .`
4. Select the **Site**.
5. Enter the **DNS Name**. It must be unique. Wildcards, IP addresses and the hosts the CSMS serves are not allowed.
6. Select the **Security Profile**:
   - **Profile 2: TLS with a password**: enter the **Password**, the commissioning password in the controller's bootstrap file, 16 to 40 letters, digits and `* - _ = : + | @ .`
   - **Profile 3: TLS with a client certificate**: install the controller's client certificate on its station page before it connects.
7. Click **Register Local Controller**.

![The Register Local Controller form.](https://www.evtivity.com/screenshots/csms/local-controller-register.png)

### What You'll See

The controller page opens with the status **Offline**. When the controller connects and boots, the status changes to **Online**, and the **Details** tab fills in the version, the station URL and the functions the controller reports. The controller then requests its server certificate.

The DNS name can be changed later through the API (`PATCH /v1/local-controllers/{id}`). A change holds automatic certificate signing once. See [Automatic Signing Hold](https://www.evtivity.com/docs/csms/local-controller-certificates#automatic-signing-hold).

## The Controller Page

The header shows **Online** or **Offline**, and **Unsupported Version** when the controller runs a version this CSMS does not support. Until you update it, no panel can be delegated to it. See [Update the Controller](https://www.evtivity.com/docs/csms/local-controller-firmware#update-the-controller).

| Tab | What it holds | Needs |
|---|---|---|
| **Details** | The controller fields, the **Member List**, the **Server Certificate**, **Controller Software** and **Functions**. It also holds **CSMS Password**, **Station Certificate Organization** and **Certificate Requests Supported**. | `stations:read` |
| **Members** | The member stations and **Add Member** | `stations:read` |
| **Load Management** | The **Delegated Panel** | `loadManagement:read` |
| **Local Auth List** | The RFID cards the controller authorizes while the CSMS is unreachable | `tokens:read` |
| **History** | Every change to the controller, its members and its certificates | `audit:read` |

### Details Tab

| Field | Meaning |
|---|---|
| **Site** | The controller's site |
| **DNS Name** | The name stations reach the controller at |
| **Security Profile** | 2 or 3, for the controller's own connection |
| **Version** | The software version the controller reports |
| **Last Message** | When the controller last sent a message |
| **Station URL** | The address the controller reports for its stations, which members get when they join |
| **Extension** | **EVtivity Mode** when the controller runs the EVtivity extension, **OCA Standard** for a controller without it, **Not Known Yet** until it answers the CSMS |
| **Own Connection** | **Open its connection, logs and commands**: the controller's own station page, with its OCPP log and **OCPP Commands** tab |

**Member List** shows **Current** when the controller accepted the latest member list, else **Not Current**, with the time it last accepted one. The CSMS sends the list after every membership change and when the controller boots. **Send Again** sends it now. For an **OCA Standard** controller, the card says that the controller keeps its own list of the stations it admits, and **Send Again** is not shown.

**Server Certificate** shows the expiry date and any request waiting for a signature. See [Local Controller Certificates](https://www.evtivity.com/docs/csms/local-controller-certificates).

![The Details tab of a connected Local Controller.](https://www.evtivity.com/screenshots/csms/local-controller-details.png)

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

## Change the CSMS Password

A controller with security profile 2 signs in to the CSMS with a password. Change it when someone who knew it leaves, or when you suspect that it leaked. The controller must be online.

1. Open the controller and go to **CSMS Password**.
2. Click **Rotate Credentials** and confirm.

The CSMS creates a new password and sends it to the controller, which stores it encrypted. The old password stops working once the controller accepts the new one. If the change fails, the old password stays valid.

The password in the controller's bootstrap file no longer works after that. When you replace the gateway, set a new password in the CSMS and enter it in the new bootstrap file.

![The CSMS Password card with the Rotate Credentials button.](https://www.evtivity.com/screenshots/csms/local-controller-password.png)

## Delete a Controller

**Delete Local Controller** on the **Details** tab deletes the controller and its connection record. Remove its members and its delegated panel first, else the CSMS answers `409 LOCAL_CONTROLLER_IN_USE`.

## A Station That Reports Itself as a Controller

When a station that is not registered as a controller reports a local controller component, the CSMS refuses its boots. Its station page shows **Unregistered Local Controller**, and the CSMS sends the **Unregistered Local Controller** email once.

- If it is a controller: delete the station, then register the controller under **Local Controllers**.
- If it is an ordinary station: click **Clear Flag** on its station page. The station boots as an ordinary station again, and its later reports never flag it again. The change is recorded in the station history. It needs `stations:write`.

## Next Steps

- [Controller Hardware](https://www.evtivity.com/docs/csms/local-controller-hardware)
- [Local Controller Members](https://www.evtivity.com/docs/csms/local-controller-members)
- [Local Power Sharing](https://www.evtivity.com/docs/csms/local-controller-power-sharing)
- [Local Controller Certificates](https://www.evtivity.com/docs/csms/local-controller-certificates)
