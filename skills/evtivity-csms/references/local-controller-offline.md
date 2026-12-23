Generated from https://www.evtivity.com/docs/csms/local-controller-offline. Do not edit.

# Local Controller Offline Operation

See what a site with a Local Controller does while the CSMS is unreachable, which alerts you get, and how to handle transaction messages the controller holds.

This page explains what you see in the CSMS while a site with a Local Controller is cut off, and what to do when the controller holds transaction messages.

## Overview

When the connection between a site and the CSMS fails, the member stations keep charging through the controller:

- **Authorization**: with the **Local Authorization List** function, the controller authorizes the RFID cards of its **Local Auth List**. With the **Authorization Cache** function, it also uses the answers the CSMS gave for RFID cards earlier.
- **No authorization function**: with the function **Proxy** alone, the controller does not answer RFID cards. A driver can start only where the station itself allows it.
- **Restarted stations**: a station that restarts during the outage waits and does not charge until the CSMS is back. This is the default. Set `LocalBootNotificationResponse` to `Accepted` to let it charge.
- **OCPP 1.6 stations**: the controller closes the connection of an OCPP 1.6 station once the station's power limit is in force. The station then authorizes and stores its messages itself until the CSMS is back.
- **Power sharing**: with a delegated panel, the controller keeps sharing the last budget the CSMS sent. See [Local Power Sharing](https://www.evtivity.com/docs/csms/local-controller-power-sharing).
- **Transactions**: the controller stores the transaction messages of its members and sends them when the CSMS is reachable again.
- **Session limits**: the session limits the CSMS set stay in force. On OCPP 2.1, a limit with a maximum offline duration stops applying once the outage is longer. See [Session Limits From the CSMS](https://www.evtivity.com/docs/csms/local-controller-how-it-works#session-limits-from-the-csms).

In the CSMS, you see the outage as one controller event, not one alert per station.

## What You See During an Outage

- The controller page shows **Offline**.
- Each member that went offline with its controller shows **Offline (via local controller)** on the station list, the station page and the controller's **Members** tab.
- You get one **Local Controller Offline** alert, by email and SMS, naming the controller, its member count and the time it went offline, instead of a station offline notification for each member.
- With AI insights on, the outage gives one insight for the controller, and the members' offline insights are attached to it.

A member counts as part of the controller's outage when it went offline within 90 seconds of the controller, before or after it. A member that goes offline while its controller stays online, or long after the controller, gets its own station offline notification.

The **Local Controller Offline** email goes out at most once per controller every 15 minutes, so a flapping connection does not flood you.

![An offline controller whose member stations show Offline (via local controller).](https://www.evtivity.com/screenshots/csms/local-controller-offline.png)

![The page of a member station while its controller is offline.](https://www.evtivity.com/screenshots/csms/station-offline-via-controller.png)

## When the Site Is Back

The controller looks for the CSMS by itself. It first tries again after about 2 seconds, then waits longer after each try, up to 5 minutes. After a long outage, it can therefore take up to 5 minutes until the controller shows **Online**. A restart of the controller makes it connect at once.

- The controller page shows **Online**, and each member shows its own status again.
- You get one **Local Controller Back Online** alert, with the time the controller went offline and came back. It goes out only after an offline email for the same outage.
- The controller sends the stored transaction messages of each member in their original order, with the station's own times, marked as offline. Each session appears once in **Sessions**, also when the controller sends a message twice.

When a stored transaction message carries an RFID card the CSMS refuses, the CSMS stops that transaction once, with the reason `DeAuthorized`. The same applies when an OCPP 1.6 member starts a transaction late with an ID tag that is blocked, expired or invalid.

- The stop applies to every station that sends a transaction message it stored offline, not only to members. The CSMS sends it also when the station is set to keep charging on an invalid ID (`TxCtrlr.StopTxOnInvalidId` false): a refused card never keeps charging on a late message.
- When the station rejects the stop, the CSMS sends it again with the next message that carries the card.
- A fleet RFID card used outside its charge scope or past a usage limit is handled by the payment rules of the session, not by this stop.

## When the Controller's Storage Fills Up

The controller uses up to 2048 MB for its store by default. That holds about 12 days of messages for 20 EVSEs that report every 10 seconds. When an outage lasts longer:

- **At the limit**, the controller drops some of the meter updates of each transaction. It never drops the start or the end of a transaction. The stations stay connected, and the controller still stores new messages.
- **When the gateway's disk is full**, the controller closes the connection of a station whose transaction message it cannot store, for 60 seconds at a time. The other stations stay connected, and the power limits stay in force.

In EVtivity mode, the **Security** tab of the controller's own connection shows the security events `StoreQuotaHigh` (80 percent used), `TransactionEventDropped` and `TransactionEventNotStored`. In Universal mode, the **Store** row on the admin page **Status** page shows the size and how many meter updates were dropped.

> **Warning:**
>
> Until the messages are delivered, the gateway holds the only copy of these transaction records. A power loss does not harm them, but a broken or stolen gateway loses them. Keep the gateway in a locked place, with free disk space well above 2048 MB.

## Held Transaction Messages

When the CSMS refuses a transaction message of a member three times, the controller does not discard it. It holds the message and sends nothing more for it until you retry.

The controller page then shows, above the **Details** tab content, how many transaction messages are held, with each station, its count and the time of its oldest held message.

1. Open the station page of each listed station and check its OCPP log for the refused messages.
2. Fix the cause, for example a missing tariff or a deleted RFID card.
3. On the controller page, click **Retry Held Messages**.
4. Click **Retry Held Messages** in the dialog.

The message **The controller sends N messages again** appears, and the held list clears once the CSMS accepts them. Retrying needs `stations:write`, `settings.stationConfig:write` and a connected controller.

To keep a record, open **Refused Messages** on the controller's admin page. In EVtivity mode, open that page first as described in [EVtivity Mode](https://www.evtivity.com/docs/csms/local-controller-evtivity-mode#step-3-start-the-controller). Then click **Export JSON**. After an export, you can delete the exported messages there with the admin password. The controller cannot send deleted messages to the CSMS any more.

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

## Keep the Clock Right

While the CSMS cannot be reached, the stations take the time from the controller, and sessions are billed by those times. The controller uses the clock of its gateway.

Turn on time synchronization (NTP) on the gateway, and check it after the installation. On most Linux systems, `timedatectl` shows **System clock synchronized: yes**. Without internet access, use a time server on the site network.

## Troubleshooting

### A Member Shows Offline but Not Offline (via local controller)

Cause: the controller is online, so the member lost its own connection to the controller. Check: open the controller page. It shows **Online**. Fix: check the station's power and network, and that it still has the controller's address.

### Sessions from the Outage Are Missing

Cause: the controller has not delivered its stored messages yet, or the CSMS refused them. Check: the controller page for held transaction messages. Fix: wait for the controller to send them, or fix the cause and click **Retry Held Messages**.

### A Driver Could Not Start Charging During the Outage

Cause: the RFID card was in neither the controller's **Local Auth List** nor its cache. Check: the controller's **Local Auth List** tab and its **Functions**. Fix: add the card to the controller's list and push it, or turn on **Authorization Cache**.

### A Station Charges at 0 kW After a Controller Restart

Cause: the controller could not read the session limits it stored for its stations. It holds each station that had session limits at 0 kW, because it no longer knows them. Without a readable list of those stations, it holds every station with a session. Check: look for the security event `HeldChargingProfilesLost`. In EVtivity mode, open the controller page, click **Open its connection, logs and commands** on the **Details** tab and click the **Security** tab. The event names the held stations. In Universal mode, the controller writes it to its container log. Fix: have the CSMS set or clear a session limit for each held station, for example by sending its `TxProfile` again. Each station is released as soon as the CSMS writes its limits again. Then check the gateway storage, because the store did not read.

### A Station Is Refused With Its Client Certificate

In Universal mode, you fix it on the admin page. In EVtivity mode, the station client CA is in the bootstrap file, and you set the organization on the controller page. Cause: the station's certificate failed one of the controller's checks, so the controller refused the connection (401). Check: on the admin page **Status** page, the **Refused certificates** row shows how many station certificates were refused since the controller started, the time of the last one and its reason. The container log has every refusal as `station credential refused`, with the station identity and the reason. Fix: by the reason.

| Reason | Fix |
|---|---|
| `certificate does not verify` | The certificate does not chain to a CA on the **Certificate** page. Upload its root or issuing CA, or have the station send its intermediate certificates. |
| `certificate not valid now` | Renew the station certificate. When it should be valid, check the gateway clock. |
| `certificate not issued by the station client CA` | The chain ends at a CA no longer uploaded, or uses more than 3 intermediates. Upload the CA again, or issue the station a new certificate. |
| `certificate CN is not the station id` | Issue a certificate whose only CN is the station identity, with the same upper and lower case. |
| `certificate not for client authentication` | Issue a certificate that allows client authentication (`clientAuth`). |
| `certificate O is not the CSO name` | Issue a certificate with the **CSO name** as its organization (O), or clear the **CSO name**. In EVtivity mode, change it under [Station Certificate Organization](https://www.evtivity.com/docs/csms/local-controller-certificates#station-certificate-organization). |
| `certificate denied` | The fingerprint is in **Denied certificates**. Issue the station a new certificate. |
| `profile 3 member without a valid certificate` | No station client CA is uploaded. Upload it on the **Certificate** page. |

A profile 3 station that sends no certificate at all is refused too, and only the container log shows it. The counter starts again at 0 after a controller restart.

### A Station Is Refused After You Upload a Server Certificate

This applies in Universal mode. Cause: the controller no longer serves a certificate the station supports or trusts, so the secure connection fails before the station signs in. Check: **Served Server Certificates** on the admin page **Certificate** page. Fix: by what it shows.

| It shows | Cause | Fix |
|---|---|---|
| Only `RSA` | An RSA certificate was uploaded under **Station-Facing Server Certificate** and replaced the EC certificate of the bootstrap file | Upload an EC certificate under **Station-Facing Server Certificate** and the RSA certificate under **Station-Facing RSA Server Certificate** |
| Only `EC`, and the station supports only RSA | The controller has no RSA certificate | [Certificates in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-certificates#add-an-rsa-server-certificate) |
| `EC` and `RSA`, and only the stations that support only RSA fail | The RSA certificate lacks the key usage `keyEncipherment`, or the stations do not trust its CA | Issue it again with `keyEncipherment`, or install its CA certificate on the stations |
| The new certificate, and every station fails | The stations do not trust the CA that signed the new certificate | Install that CA certificate on the stations, or upload a certificate from the CA they trust |

### The CSMS Gets InternalError for a Station Command

Cause: the command could lift the controller's limit, and the other stations could not leave room for the station at its full rating before the CSMS would time out. It also happens while the controller holds every station at 0 kW, and when the controller cannot store its record of the command. Check: the controller container log shows `no room for a lifting call before its deadline` with the station identity and the command. Fix: send the command again when fewer cars charge. To lower a station's power, send a station maximum below the station's top stack level: it goes out at once. See [How the Controller Keeps Its Limit](https://www.evtivity.com/docs/csms/local-controller-how-it-works#how-the-controller-keeps-its-limit).

### A Station Is Listed Under Members at Their Rating

This applies in Universal mode. Cause: the controller cannot confirm its own limit on the station, so it counts the station at its full rating. That station takes power from the others. Check: the reason after the station identity on the admin page **Status** page. Fix: by the reason.

| Reason | Fix |
|---|---|
| `a CSMS profile at its top stack level overrides the controller` | Your CSMS set a station maximum or `LocalGeneration` profile at or above the station's top stack level, or on an EVSE other than 0. Have your CSMS clear it, or send it below the top stack level. |
| `the CSMS turned smart charging off` | Have your CSMS set `SmartChargingCtrlr.Enabled` to `true`. The controller does not set it back. |
| `the CSMS changed its network settings` | Make sure the station's network profile still points at the controller. The reason clears once the station connects to the controller again. |
| `no readable top stack level` | The station does not report `SmartChargingCtrlr.ProfileStackLevel` (OCPP 1.6 `ChargeProfileMaxStackLevel`). Ask the station maker for firmware that reports it. |
| `refuses a profile at its top stack level` | The station refuses a profile at the stack level it reports as its top. Ask the station maker for a fix. |
| `controller limit not yet confirmed`, `a CSMS call that could lift the limit is going out`, `waiting before the controller limit goes out again` | These clear by themselves once a read shows the controller's limit back. When a station stays listed, check **Repeated CSMS lifts**. |

When **Repeated CSMS lifts** lists the station, your CSMS sent 3 or more commands in the last hour that could lift the controller's limit, often because it clears charging profiles it did not set. Change that CSMS setting, or have it clear only its own profiles.

### A Profile 3 Station Gets 503

This applies in Universal mode. Cause: the controller has no valid client certificate to present to the CSMS. Check: on the **Status** page, the **Profile 3** row shows `no controller client certificate` or `controller client certificate expired` with the date. Fix: upload a valid certificate under **Controller Client Certificate** on the **Certificate** page.

## Next Steps

- [Certificates in Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-certificates#set-up-certificate-sign-in-for-stations)
- [Local Auth List](https://www.evtivity.com/docs/csms/local-auth-list)
- [Notifications](https://www.evtivity.com/docs/csms/notifications)
- [Local Controller Firmware](https://www.evtivity.com/docs/csms/local-controller-firmware)
