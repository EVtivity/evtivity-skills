Generated from https://www.evtivity.com/docs/csms/local-controller-troubleshooting. Do not edit.

# Local Controller Troubleshooting

Find the cause and the fix when a station, a session or a command behind a Local Controller does not work.

This page lists problems behind a Local Controller by what you see, each with its cause, how to check it and how to fix it.

## A Member Is Offline While Its Controller Is Online

The member shows **Offline**, not **Offline (via local controller)**. Cause: the controller is online, so the member lost its own connection to the controller. Check: open the controller page. It shows **Online**. Fix: check the station's power and network, and that it still has the controller's address.

## Sessions from the Outage Are Missing

Cause: the controller has not delivered its stored messages yet, or the CSMS refused them. Check: the controller page for held transaction messages. Fix: wait for the controller to send them, or fix the cause and click **Retry Held Messages**.

## A Driver Could Not Start Charging During the Outage

Cause: the RFID card was in neither the controller's **Local Auth List** nor its cache. Check: the controller's **Local Auth List** tab and its **Functions**. Fix: add the card to the controller's list and push it, or turn on **Authorization Cache**.

## A Station Charges at 0 kW After a Controller Restart

Cause: the controller could not read the session limits it stored for its stations. It holds each station that had session limits at 0 kW, because it no longer knows them. Without a readable list of those stations, it holds every station with a session. Check: look for the security event `HeldChargingProfilesLost`. In EVtivity mode, open the controller page, click **Open its connection, logs and commands** on the **Details** tab and click the **Security** tab. The event names the held stations. In Universal mode, the controller writes it to its container log. Fix: have the CSMS set or clear a session limit for each held station, for example by sending its `TxProfile` again. Each station is released as soon as the CSMS writes its limits again. Then check the gateway storage, because the store did not read.

## A Station Is Refused With Its Client Certificate

In Universal mode, you fix it on the admin page. In EVtivity mode, the station client CA is in the bootstrap file, and you set the organization on the controller page. Cause: the station's certificate failed one of the controller's checks, so the controller refused the connection (401). Check: on the admin page **Status** page, the **Refused certificates** row shows how many station certificates were refused since the controller started, the time of the last one and its reason. The container log has every refusal as `station credential refused`, with the station identity and the reason. Fix: by the reason.

| Reason | Fix |
|---|---|
| `certificate does not verify` | The certificate does not chain to a CA on the **Certificate** page. Upload its root or issuing CA, or have the station send its intermediate certificates. |
| `certificate not valid now` | Renew the station certificate. When it should be valid, check the gateway clock. |
| `certificate not issued by the station client CA` | The chain ends at a CA no longer uploaded, or uses more than 3 intermediates. Upload the CA again, or issue the station a new certificate. |
| `certificate CN is not the station id` | Issue a certificate whose only CN is the station identity, with the same upper and lower case. |
| `certificate not for client authentication` | Issue a certificate that allows client authentication (`clientAuth`). |
| `certificate O is not the CSO name` | Issue a certificate with the **CSO name** as its organization (O), or clear the **CSO name**. In EVtivity mode, change it under [Station Certificate Organization](https://www.evtivity.com/docs/csms/local-controller-station-organization). |
| `certificate denied` | The fingerprint is in **Denied certificates**. Issue the station a new certificate. |
| `profile 3 member without a valid certificate` | No station client CA is uploaded. Upload it on the **Certificate** page. |

A profile 3 station that sends no certificate at all is refused too, and only the container log shows it. The counter starts again at 0 after a controller restart.

## A Station Is Refused After You Upload a Server Certificate

This applies in Universal mode. Cause: the controller no longer serves a certificate the station supports or trusts, so the secure connection fails before the station signs in. Check: **Served Server Certificates** on the admin page **Certificate** page. Fix: by what it shows.

| It shows | Cause | Fix |
|---|---|---|
| Only `RSA` | An RSA certificate was uploaded under **Station-Facing Server Certificate** and replaced the EC certificate of the bootstrap file | Upload an EC certificate under **Station-Facing Server Certificate** and the RSA certificate under **Station-Facing RSA Server Certificate** |
| Only `EC`, and the station supports only RSA | The controller has no RSA certificate | [Add an RSA Server Certificate](https://www.evtivity.com/docs/csms/local-controller-universal-rsa) |
| `EC` and `RSA`, and only the stations that support only RSA fail | The RSA certificate lacks the key usage `keyEncipherment`, or the stations do not trust its CA | Issue it again with `keyEncipherment`, or install its CA certificate on the stations |
| The new certificate, and every station fails | The stations do not trust the CA that signed the new certificate | Install that CA certificate on the stations, or upload a certificate from the CA they trust |

## The CSMS Gets InternalError for a Station Command

Cause: the command could lift the controller's limit, and the other stations could not leave room for the station at its full rating before the CSMS would time out. It also happens while the controller holds every station at 0 kW, and when the controller cannot store its record of the command. Check: the controller container log shows `no room for a lifting call before its deadline` with the station identity and the command. Fix: send the command again when fewer cars charge. To lower a station's power, send a station maximum below the station's top stack level: it goes out at once. See [How the Controller Keeps Its Limit](https://www.evtivity.com/docs/csms/local-controller-limit).

## A Station Is Listed Under Members at Their Rating

This applies in Universal mode. Cause: the controller cannot confirm its own limit on the station, so it counts the station at its full rating. That station takes power from the others. Check: the reason after the station identity on the admin page **Status** page. Fix: by the reason.

| Reason | Fix |
|---|---|
| `a CSMS profile at its top stack level overrides the controller` | Your CSMS set a station maximum or `LocalGeneration` profile at or above the station's top stack level, or on an EVSE other than 0. Have your CSMS clear it, or send it below the top stack level. |
| `the CSMS turned smart charging off` | Have your CSMS set `SmartChargingCtrlr.Enabled` to `true`. The controller does not set it back. |
| `the CSMS changed its network settings` | Make sure the station's network profile still points at the controller. The reason clears once the station connects to the controller again. |
| `no readable top stack level` | The station does not report `SmartChargingCtrlr.ProfileStackLevel` (OCPP 1.6 `ChargeProfileMaxStackLevel`). Ask the station maker for firmware that reports it. |
| `refuses a profile at its top stack level` | The station refuses a profile at the stack level it reports as its top. Ask the station maker for a fix. |
| `controller limit not yet confirmed`, `a CSMS call that could lift the limit is going out`, `waiting before the controller limit goes out again` | These clear by themselves once a read shows the controller's limit back. When a station stays listed, check **Repeated CSMS lifts**. |

When **Repeated CSMS lifts** lists the station, your CSMS sent 3 or more commands in the last hour that could lift the controller's limit. Often it clears charging profiles it did not set. Change that CSMS setting, or have it clear only its own profiles.

## A Profile 3 Station Gets 503

This applies in Universal mode. Cause: the controller has no valid client certificate to present to the CSMS. Check: on the **Status** page, the **Profile 3** row shows `no controller client certificate` or `controller client certificate expired` with the date. Fix: upload a valid certificate under **Controller Client Certificate** on the **Certificate** page.
