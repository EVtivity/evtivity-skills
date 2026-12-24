Generated from https://www.evtivity.com/docs/csms/local-controller-offline. Do not edit.

# Local Controller Offline Operation

See what a site with a Local Controller does while the CSMS is unreachable, which alerts you get, and what happens when the site is back.

This page explains what a site with a Local Controller does while the CSMS is unreachable, what you see in the CSMS, and what happens when the connection is back.

## Overview

When the connection between a site and the CSMS fails, the member stations keep charging through the controller:

- **Authorization**: with the **Local Authorization List** function, the controller authorizes the RFID cards of its **Local Auth List**. With the **Authorization Cache** function, it also uses the answers the CSMS gave for RFID cards earlier.
- **No authorization function**: with the function **Proxy** alone, the controller does not answer RFID cards. A driver can start only where the station itself allows it.
- **Restarted stations**: a station that restarts during the outage waits and does not charge until the CSMS is back. This is the default. Set `LocalBootNotificationResponse` to `Accepted` to let it charge.
- **OCPP 1.6 stations**: the controller closes the connection of an OCPP 1.6 station once the station's power limit is in force. The station then authorizes and stores its messages itself until the CSMS is back.
- **Power sharing**: with a delegated panel, the controller keeps sharing the last budget the CSMS sent. See [Local Power Sharing](https://www.evtivity.com/docs/csms/local-controller-power-sharing).
- **Transactions**: the controller stores the transaction messages of its members and sends them when the CSMS is reachable again.
- **Session limits**: the session limits the CSMS set stay in force. On OCPP 2.1, a limit with a maximum offline duration stops applying once the outage is longer. See [Session Limits From the CSMS](https://www.evtivity.com/docs/csms/local-controller-session-limits).

In the CSMS, you see the outage as one controller event, not one alert per station.

## In This Section

- [When the Controller's Storage Fills Up](https://www.evtivity.com/docs/csms/local-controller-storage): How long a Local Controller can store messages during an outage, and what it drops when its storage is full.
- [Held Transaction Messages](https://www.evtivity.com/docs/csms/local-controller-held-messages): Find out why the CSMS refused a transaction message a Local Controller holds, and have the controller send it again.
- [Local Controller Troubleshooting](https://www.evtivity.com/docs/csms/local-controller-troubleshooting): Find the cause and the fix when a station, a session or a command behind a Local Controller does not work.

## What You See During an Outage

- The controller page shows **Offline**.
- Each member that went offline with its controller shows **Offline (via local controller)** on the station list, the station page and the controller's **Members** tab.
- You get one **Local Controller Offline** alert, by email and SMS, instead of a station offline notification for each member. It names the controller, its member count and the time it went offline.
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

## Email Notifications

The **Local Controller Alerts** group of **System Events** holds four alerts. Like the other operator alerts, they are always on. You can edit their templates on the **Notifications** page.

| Alert | When it goes out |
|---|---|
| **Local Controller Offline** | The controller's own connection dropped. At most once per controller every 15 minutes |
| **Local Controller Back Online** | The controller connected again after an offline alert. Once per outage |
| **Local Controller Certificate Expiring** | The controller's server certificate expires in 30, 14 or 7 days. Once at each step |
| **Unregistered Local Controller** | A station that is not registered as a controller reported itself as one. Once per station |

Each alert goes to every active user with `stations:write` and access to the controller's site, in the user's language and time zone, by email and SMS. See [System Events](https://www.evtivity.com/docs/csms/notifications-system-events).

## Keep the Clock Right

While the CSMS cannot be reached, the stations take the time from the controller, and sessions are billed by those times. The controller uses the clock of its gateway.

Turn on time synchronization (NTP) on the gateway, and check it after the installation. On most Linux systems, `timedatectl` shows **System clock synchronized: yes**. Without internet access, use a time server on the site network.

## Next Steps

- [Held Transaction Messages](https://www.evtivity.com/docs/csms/local-controller-held-messages)
- [Local Controller Troubleshooting](https://www.evtivity.com/docs/csms/local-controller-troubleshooting)
- [Local Auth List](https://www.evtivity.com/docs/csms/local-auth-list)
