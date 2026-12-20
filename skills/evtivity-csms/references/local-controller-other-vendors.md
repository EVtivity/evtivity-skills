Generated from https://www.evtivity.com/docs/csms/local-controller-other-vendors. Do not edit.

# Controllers From Other Vendors

Connect an OCA Local Controller from another vendor to the EVtivity CSMS, and see what works with it today.

This page shows you how to connect another vendor's Local Controller to the EVtivity CSMS, and which features work with it.

## Overview

The EVtivity CSMS follows the Open Charge Alliance (OCA) application note "Local Controllers in OCPP 2.x". A controller from another vendor that follows the note connects on its own OCPP 2.x connection, like the EVtivity Local Controller in EVtivity mode. You register it, it requests its server certificate, and its stations join as members.

> **Warning:**
>
> The EVtivity CSMS is tested only with the EVtivity Local Controller. Power sharing from the CSMS works only with the EVtivity controller. Test another vendor's controller at one site before you roll it out.

## What Works Today

| Feature | Another vendor's controller |
|---|---|
| Registration and its own connection | Yes |
| Server certificate signed by the CSMS | Yes, when the controller supports the OCA certificate customization |
| Functions set by the CSMS | Yes |
| Local Authorization List from the CSMS | Yes |
| OCPP 1.6 and offline stations as members | Yes, you enter the controller address on the station |
| Connected OCPP 2.0.1 and 2.1 stations as members | Yes. The CSMS moves the station with SetNetworkProfile, without the EVtivity member list |
| Local power sharing (delegated panel) | No. The CSMS refuses it with `409 LOCAL_CONTROLLER_EXTENSION_UNSUPPORTED` |
| Held message reports and controller updates from the CSMS | No |

On the controller's own connection, the CSMS accepts only BootNotification, Heartbeat, NotifyReport, NotifyEvent, SignCertificate, SecurityEventNotification, FirmwareStatusNotification, PublishFirmwareStatusNotification, LogStatusNotification and DataTransfer messages of the EVtivity controller. It refuses every other message there.

## Before You Start

- Turn on **Enable Local Controllers**. See [Turn On Local Controllers](https://www.evtivity.com/docs/csms/local-controllers#turn-on-local-controllers).
- Set up the **Local Controller CA** for automatic certificate signing, or have your own CA ready. See [Local Controller Certificates](https://www.evtivity.com/docs/csms/local-controller-certificates).
- You need `stations:write`. While a Local Controller CA is set up, you also need `certificates:write`.
- The controller supports OCPP 2.0.1 or 2.1 on its own connection, and security profile 2 or 3.

## Register the Controller

1. Open **Local Controllers** and click **Register Local Controller**.
2. Enter the **OCPP Identity** the controller uses on its own connection.
3. Select the **Site**.
4. Enter the **DNS Name** the stations reach the controller at, for example `lc01.depot.example.com`.
5. Select the **Security Profile**:
   - **Profile 2: TLS with a password**: enter the **Password**, 16 to 40 characters. Enter the same password on the controller.
   - **Profile 3: TLS with a client certificate**: install the controller's client certificate on its station page before it connects.
6. Click **Register Local Controller**.

See [Register a Local Controller](https://www.evtivity.com/docs/csms/local-controller-register) for the field rules.

## Point the Controller at the CSMS

On the controller, set the CSMS address to:

```
wss://<csms-host>:8443/<identity>
```

For example `wss://csms.example.com:8443/LC-DEPOT-01`. The port is the TLS port of the CSMS OCPP server, `8443` by default. See [OCPP Settings](https://www.evtivity.com/docs/configuration/ocpp-settings).

### What You'll See

When the controller boots, its page shows **Online**. The CSMS reads the controller's station address, ports and functions, sends the functions it set, and sends the member list only to a controller that runs the EVtivity extension. The **Details** tab shows **Extension**: **OCA Standard** for a controller without it. The **Version** shows what the controller reports. The CSMS marks a version outside the EVtivity controller line **Unsupported Version**, which blocks only a delegated panel.

## Get the Server Certificate Signed

The controller requests its server certificate as the OCA note describes:

- It reports `CustomizationCtrlr.CustomImplementationEnabled["org.openchargealliance.othercertificate"]` as `true`.
- It sends SignCertificate on its own connection, without `certificateType`, with the custom data vendor `org.openchargealliance.othercertificate` and `otherCertificateType` `LCCertificate`.
- The request names exactly the controller's registered DNS name.

With a Local Controller CA, the CSMS signs the request at once, when the DNS name is under the Controller Domain Suffix. Otherwise the request waits on the controller's **Details** tab for you to sign. The CSMS refuses a request that comes on another connection or names another DNS name. See [Sign a Request by Hand](https://www.evtivity.com/docs/csms/local-controller-certificates#sign-a-request-by-hand).

The stations must trust the CA that signed the certificate. See [Install the CA on Members](https://www.evtivity.com/docs/csms/local-controller-certificates#install-the-ca-on-members).

## Add Members

Add stations on the controller's **Members** tab or with **Connect Through Local Controller** on the station page. See [Local Controller Members](https://www.evtivity.com/docs/csms/local-controller-members). A member uses security profile 2 or 3 and belongs to the controller's site.

- **OCPP 1.6 station, or a station that is offline**: the CSMS stores the membership and shows the controller's `wss://` address. Enter it on the station. Make sure the controller admits the station in its own setup.
- **Connected OCPP 2.0.1 or 2.1 station**: the CSMS first reads the controller's variables. When the controller answers `UnknownComponent` or `UnknownVariable` for `EVtivityLocalController.ZoneConfigSchemaVersions`, it gets no member list: the CSMS sends the station SetNetworkProfile with the controller's address and resets it when idle. Make sure the controller admits the station in its own setup. After any other answer, or no answer, for example while the controller is offline, the station moves only when the controller accepts the EVtivity member list, a DataTransfer message with vendor `com.evtivity.lc` and message `MemberList`. If the controller does not accept the list, or the CSMS cannot read a controller that answered as a standard controller before, the reply is `409 STATION_OFFLINE`, and the station stays connected to the CSMS directly.

A security profile 2 member signs in with its own password, which the controller passes to the CSMS. The CSMS cannot tell which security profile 2 stations a controller from another vendor relays: its own setup decides which stations it admits, and each station still needs its own password. For a security profile 3 member, the controller connects to the CSMS with its own client certificate. The CSMS accepts it only when it is the controller's active certificate and the member belongs to that controller.

## Next Steps

- [Local Controller Certificates](https://www.evtivity.com/docs/csms/local-controller-certificates)
- [Local Controller Offline Operation](https://www.evtivity.com/docs/csms/local-controller-offline)
- [How a Local Controller Works](https://www.evtivity.com/docs/csms/local-controller-how-it-works)
