Generated from https://www.evtivity.com/docs/csms/local-controller-site-security. Do not edit.

# Local Controller Site Security

Protect a Local Controller at the site: the network, the open ports, remote access, the cabinet and what to do when a gateway is stolen.

This page shows you how to protect a Local Controller and its network at the site.

## Overview

The Local Controller sits between your stations and the CSMS. Whoever controls it can see and change what passes between them. Protect it in three places: the network, the way you manage it and the cabinet it hangs in.

## Before You Start

- You have access to the gateway and to the network settings of the site.
- To lock a stolen gateway out of the CSMS, you need `stations:write`. To end the delegation, you also need `loadManagement:write`. To connect the members directly, you also need `settings.stationConfig:write`.

## Separate the Station Network

Put the stations and the controller in a network of their own, apart from guest Wi-Fi, office computers and cameras. A gateway with two Ethernet ports makes this simple: one port for the stations, one toward the internet.

## Open Only These Ports

| Port | From | To | Why |
|---|---|---|---|
| Station port, `8443` by default | The stations | The controller | Stations connect here over TLS |
| Admin page, `9443` by default | The computers of your site team | The controller | Setup and status |
| The CSMS port, for example `443` or `8443` | The controller | The CSMS | The controller opens every connection itself |

Nothing needs to reach the controller from the internet. Block every incoming connection on the internet side.

> **Warning:**
>
> Never open the admin page to the internet. Whoever signs in there can change the CSMS and the power limits of the site.

## Manage It Remotely

- **EVtivity mode:** you manage the controller in the CSMS, over the controller's own connection. Nothing else is needed.
- **Universal mode:** the CSMS cannot manage the controller. Reach the admin page through a VPN, and install controller updates regularly.

## Protect the Gateway

- Mount the gateway in a locked cabinet.
- Turn off ports and services of the gateway you do not use.
- Encrypt the disk of the gateway when its system supports it.
- Limit who can sign in to its operating system.

## When a Gateway Is Stolen

The store of the controller is encrypted, but its passphrase is on the same gateway. Treat everything on it as known: the RFID card numbers and transactions it kept, its private keys and, in EVtivity mode, its own CSMS password. Station passwords are kept only as hashes.

1. In EVtivity mode, lock the controller out of the CSMS. Open the controller page and look at its status. A controller with security profile 3 is locked out by step 2.
   - **Offline**: click **Open its connection, logs and commands**, open the **Security** tab and set a new password with **Change Password**. The CSMS then refuses the old one.
   - **Online**: do not change the password, because the CSMS would send the new one to the stolen gateway. End the delegation, connect each member directly, and click **Delete Local Controller**. See [Delete a Controller](https://www.evtivity.com/docs/csms/local-controller-manage#delete-a-controller).
2. Have the CSMS stop accepting the controller's client certificate when you use certificate sign-in. That certificate can sign in for every station with security profile 3.
3. Replace the controller's server certificate.
4. Change the passwords of its stations. They passed through the gateway.
5. Set up a new gateway.

![An offline controller whose member stations show Offline (via local controller).](https://www.evtivity.com/screenshots/csms/local-controller-offline.png)

## Next Steps

- [Controller Hardware](https://www.evtivity.com/docs/csms/local-controller-hardware)
- [Local Controller Certificates](https://www.evtivity.com/docs/csms/local-controller-certificates)
- [Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-mode)
