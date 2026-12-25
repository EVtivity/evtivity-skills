Generated from https://www.evtivity.com/docs/csms/local-controller-page. Do not edit.

# The Local Controller Page

Every tab and field of a Local Controller page, with the permission each tab needs.

This page lists every tab of a controller page and every field of its **Details** tab. Open it from **Local Controllers** in the navigation.

The header shows **Online** or **Offline**, and **Unsupported Version** when the controller runs a version this CSMS does not support. Until you update it, no panel can be delegated to it. See [Update the Controller](https://www.evtivity.com/docs/csms/local-controller-update#update-the-controller).

| Tab | What it holds | Needs |
|---|---|---|
| **Details** | The controller fields, the **Member List**, the **Server Certificate**, **Installation**, **Controller Software** and **Functions**. It also holds **CSMS Password**, **Station Certificate Organization** and **Certificate Requests Supported**. | `stations:read` |
| **Members** | The member stations and **Add Member** | `stations:read` |
| **Load Management** | The **Delegated Panel** | `loadManagement:read` |
| **Local Auth List** | The RFID cards the controller authorizes while the CSMS is unreachable | `tokens:read` |
| **History** | Every change to the controller, its members and its certificates | `audit:read` |

## Details Tab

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

**Installation** shows how the controller is installed and creates its setup code. See [Set Up a Local Controller With a Setup Code](https://www.evtivity.com/docs/csms/local-controller-setup-code#the-installation-card).

**Server Certificate** shows the expiry date and any request waiting for a signature. See [Local Controller Certificates](https://www.evtivity.com/docs/csms/local-controller-certificates).

![The Details tab of a connected Local Controller.](https://www.evtivity.com/screenshots/csms/local-controller-details.png)
