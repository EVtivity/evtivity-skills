Generated from https://www.evtivity.com/docs/csms/local-controller-register. Do not edit.

# Register a Local Controller

Register a Local Controller before it connects, and handle a station that reports itself as an unregistered controller.

This page shows you how to register a Local Controller, and what to do when a station reports itself as a controller you have not registered.

## Overview

The CSMS accepts a Local Controller only after you register it. You register it on the **Local Controllers** page before its first connection, with the identity and credentials you also put in the controller's bootstrap file.

The EVtivity Local Controller connects to the CSMS in EVtivity mode. Its bootstrap file holds `"mode": "evtivity"`, the CSMS address in `csmsUrl` (for example `wss://csms.example.com:8443`) with the CA in `csmsRootCaFile`, and the credentials in `security`: profile 2 with the commissioning `password`, or profile 3 with `clientCertificateFile` and `clientKeyFile`. A controller from another vendor follows its own setup. See [Controllers From Other Vendors](https://www.evtivity.com/docs/csms/local-controller-other-vendors).

The **Register Local Controller** form says so too: power sharing and held message reports need the EVtivity Local Controller in EVtivity mode. Controllers from other vendors that follow the OCA note connect with fewer features.

The list shows each controller's **Identity**, **Site**, **DNS Name**, **Status**, **Version** and **Members**. Filter it by **Site**, or search by identity, DNS name or site.

## In This Section

- [The Local Controller Page](https://www.evtivity.com/docs/csms/local-controller-page): Every tab and field of a Local Controller page, with the permission each tab needs.
- [Set Up a Local Controller With a Setup Code](https://www.evtivity.com/docs/csms/local-controller-setup-code): Create a one-time code in the CSMS and enter it on the controller, in place of a complete bootstrap file.
- [Manage a Local Controller](https://www.evtivity.com/docs/csms/local-controller-manage): Set what a Local Controller does for its members, fill its Local Auth List, change its CSMS password, or delete it.

## Before You Start

- Turn on **Enable Local Controllers**. See [Turn On Local Controllers](https://www.evtivity.com/docs/csms/local-controller-turn-on).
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

## A Station That Reports Itself as a Controller

When a station that is not registered as a controller reports a local controller component, the CSMS refuses its boots. Its station page shows **Unregistered Local Controller**, and the CSMS sends the **Unregistered Local Controller** email once.

- If it is a controller: delete the station, then register the controller under **Local Controllers**.
- If it is an ordinary station: click **Clear Flag** on its station page. The station boots as an ordinary station again, and its later reports never flag it again. The change is recorded in the station history. It needs `stations:write`.

## Next Steps

- [Local Controller Members](https://www.evtivity.com/docs/csms/local-controller-members)
- [Local Power Sharing](https://www.evtivity.com/docs/csms/local-controller-power-sharing)
- [Local Controller Certificates](https://www.evtivity.com/docs/csms/local-controller-certificates)
