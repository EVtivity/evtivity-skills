Generated from https://www.evtivity.com/docs/csms/local-controller-offline. Do not edit.

# Local Controller Offline Operation

See what a site with a Local Controller does while the CSMS is unreachable, which alerts you get, and how to handle transaction messages the controller holds.

This page explains what you see in the CSMS while a site with a Local Controller is cut off, and what to do when the controller holds transaction messages.

## Overview

When the connection between a site and the CSMS fails, the member stations keep charging through the controller:

- **Authorization**: with the **Local Authorization List** function, the controller authorizes the RFID cards of its **Local Auth List**. With the **Authorization Cache** function, it also uses the answers the CSMS gave for RFID cards earlier.
- **Power sharing**: with a delegated panel, the controller keeps sharing the last budget the CSMS sent. See [Local Power Sharing](https://www.evtivity.com/docs/csms/local-controller-power-sharing).
- **Transactions**: the controller stores the transaction messages of its members and sends them when the CSMS is reachable again.
- **Session limits**: the session limits the CSMS set stay in force. On OCPP 2.1, a limit with a maximum offline duration stops applying once the outage is longer. See [Session Limits From the CSMS](https://www.evtivity.com/docs/csms/local-controller-how-it-works#session-limits-from-the-csms).

In the CSMS, you see the outage as one controller event, not one alert per station.

## What You See During an Outage

- The controller page shows **Offline**.
- Each member that went offline with its controller shows **Offline (via local controller)** on the station list, the station page and the controller's **Members** tab.
- You get one **Local Controller Offline** email naming the controller, its member count and the time it went offline, instead of a station offline notification for each member.
- With AI insights on, the outage gives one insight for the controller, and the members' offline insights are attached to it.

A member counts as part of the controller's outage when it went offline within 90 seconds of the controller, before or after it. A member that goes offline while its controller stays online, or long after the controller, gets its own station offline notification.

The **Local Controller Offline** email goes out at most once per controller every 15 minutes, so a flapping connection does not flood you.

## When the Site Is Back

- The controller page shows **Online**, and each member shows its own status again.
- You get one **Local Controller Back Online** email, with the time the controller went offline and came back. It goes out only after an offline email for the same outage.
- The controller sends the stored transaction messages of each member in their original order, with the station's own times, marked as offline. Each session appears once in **Sessions**, also when the controller sends a message twice.

When a stored transaction message carries an RFID card the CSMS refuses, the CSMS stops that transaction once, with the reason `DeAuthorized`. The same applies when an OCPP 1.6 member starts a transaction late with an ID tag that is blocked, expired or invalid.

- The stop applies to every station that sends a transaction message it stored offline, not only to members. The CSMS sends it also when the station is set to keep charging on an invalid ID (`TxCtrlr.StopTxOnInvalidId` false): a refused card never keeps charging on a late message.
- When the station rejects the stop, the CSMS sends it again with the next message that carries the card.
- A fleet RFID card used outside its charge scope or past a usage limit is handled by the payment rules of the session, not by this stop.

## Held Transaction Messages

When the CSMS refuses a transaction message of a member three times, the controller does not discard it. It holds the message and sends nothing more for it until you retry.

The controller page then shows, above the **Details** tab content, how many transaction messages are held, with each station, its count and the time of its oldest held message.

1. Open the station page of each listed station and check its OCPP log for the refused messages.
2. Fix the cause, for example a missing tariff or a deleted RFID card.
3. On the controller page, click **Retry Held Messages**.
4. Click **Retry Held Messages** in the dialog.

The message **The controller sends N messages again** appears, and the held list clears once the CSMS accepts them. Retrying needs `stations:write` and a connected controller.

## Local Auth List of the Controller

The controller page has a **Local Auth List** tab. It works like the [Local Auth List](https://www.evtivity.com/docs/csms/local-auth-list) of a station: add RFID cards, remove them and push the list. The CSMS pushes it to the controller, which authorizes those cards for all its members while the CSMS is unreachable. Each member keeps its own station list too.

Viewing the tab needs `tokens:read`. While **Enable Local Controllers** is off, the list routes answer `400 LOCAL_CONTROLLER_DISABLED` for a controller.

## Email Notifications

The **Local Controller Alerts** group of **System Events** holds four alerts. Like the other operator alerts, they are always on. You can edit their templates on the **Notifications** page.

| Alert | When it goes out |
|---|---|
| **Local Controller Offline** | The controller's own connection dropped. At most once per controller every 15 minutes |
| **Local Controller Back Online** | The controller connected again after an offline alert. Once per outage |
| **Local Controller Certificate Expiring** | The controller's server certificate expires in 30, 14 or 7 days. Once at each step |
| **Unregistered Local Controller** | A station that is not registered as a controller reported itself as one. Once per station |

Each alert goes to every active user with `stations:write` and access to the controller's site, in the user's language and time zone, by email and SMS. See [Notifications](https://www.evtivity.com/docs/csms/notifications#system-events).

## Troubleshooting

### A member shows Offline but not Offline (via local controller)

Cause: the controller is online, so the member lost its own connection to the controller. Check: open the controller page. It shows **Online**. Fix: check the station's power and network, and that it still has the controller's address.

### Sessions from the outage are missing

Cause: the controller has not delivered its stored messages yet, or the CSMS refused them. Check: the controller page for held transaction messages. Fix: wait for the controller to send them, or fix the cause and click **Retry Held Messages**.

### A driver could not start charging during the outage

Cause: the RFID card was in neither the controller's **Local Auth List** nor its cache. Check: the controller's **Local Auth List** tab and its **Functions**. Fix: add the card to the controller's list and push it, or turn on **Authorization Cache**.

### A station charges at 0 kW after a controller restart

Cause: the controller could not read the session limits it stored for its stations. It holds each station that had session limits at 0 kW, because it no longer knows them. Without a readable list of those stations, it holds every station with a session. Check: look for the security event `HeldChargingProfilesLost`. In EVtivity mode, open the controller page, click **Open its connection, logs and commands** on the **Details** tab and click the **Security** tab. The event names the held stations. In Universal mode, the controller writes it to its container log. Fix: have the CSMS set or clear a session limit for each held station, for example by sending its `TxProfile` again. Each station is released as soon as the CSMS writes its limits again. Then check the gateway storage, because the store did not read.

### A Station Is Refused With Its Client Certificate

This applies in Universal mode. Cause: the station's certificate failed one of the controller's checks, so the controller refused the connection (401). Check: on the admin page **Status** page, the **Refused certificates** row shows how many station certificates were refused since the controller started, the time of the last one and its reason. The container log has every refusal as `station credential refused`, with the station identity and the reason. Fix: by the reason.

| Reason | Fix |
|---|---|
| `certificate does not verify` | The certificate does not chain to a CA on the **Certificate** page. Upload its root or issuing CA, or have the station send its intermediate certificates. |
| `certificate not valid now` | Renew the station certificate. When it should be valid, check the gateway clock. |
| `certificate not issued by the station client CA` | The chain ends at a CA no longer uploaded, or uses more than 3 intermediates. Upload the CA again, or issue the station a new certificate. |
| `certificate CN is not the station id` | Issue a certificate whose only CN is the station identity, with the same upper and lower case. |
| `certificate not for client authentication` | Issue a certificate that allows client authentication (`clientAuth`). |
| `certificate O is not the CSO name` | Issue a certificate with the **CSO name** as its organization (O), or clear the **CSO name**. |
| `certificate denied` | The fingerprint is in **Denied certificates**. Issue the station a new certificate. |
| `profile 3 member without a valid certificate` | No station client CA is uploaded. Upload it on the **Certificate** page. |

A profile 3 station that sends no certificate at all is refused too, and only the container log shows it. The counter starts again at 0 after a controller restart.

### A Profile 3 Station Gets 503

This applies in Universal mode. Cause: the controller has no valid client certificate to present to the CSMS. Check: on the **Status** page, the **Profile 3** row shows `no controller client certificate` or `controller client certificate expired` with the date. Fix: upload a valid certificate under **Controller Client Certificate** on the **Certificate** page.

## Next Steps

- [Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-mode#set-up-certificate-sign-in-for-stations)
- [Local Auth List](https://www.evtivity.com/docs/csms/local-auth-list)
- [Notifications](https://www.evtivity.com/docs/csms/notifications)
- [Local Controller Firmware](https://www.evtivity.com/docs/csms/local-controller-firmware)
