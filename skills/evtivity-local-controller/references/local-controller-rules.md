Generated from https://www.evtivity.com/docs/csms/local-controller-rules. Do not edit.

# The Rules a Local Controller Follows

The safety, offline, power sharing and update rules behind every decision of a Local Controller.

Every decision of the controller follows the same short list of rules, grouped here by what they protect. The controller runs the same power sharing rules as the CSMS load management. See [How Load Management Works](https://www.evtivity.com/docs/csms/load-management-how-it-works#the-rules-it-follows).

The rules for stations that sign in with a certificate are in [How the Controller Checks Station Certificates](https://www.evtivity.com/docs/csms/local-controller-certificate-checks).

## Safety

Never over a limit.

- **Every level counts.** No panel, circuit or phase of the controller's layout goes over its limit, counting each station at the most it might still draw.
- **The controller's limit leads.** Its station maximum sits at the highest stack level the station accepts, so no CSMS limit of the same kind outranks it. See [How the Controller Keeps Its Limit](https://www.evtivity.com/docs/csms/local-controller-limit).
- **CSMS limits stay in force.** A station never charges above a session limit or a station maximum the CSMS set, and never above the controller's share. See [Session Limits From the CSMS](https://www.evtivity.com/docs/csms/local-controller-session-limits).
- **A lift waits for room.** A CSMS command that could lift the controller's limit on a station goes out only when the other stations leave room for that station at its full rating. When room does not come in time, the CSMS gets `InternalError`. See the flow below.
- **Unsure means 0 kW.** A panel layout the controller cannot read, or a removed layout, holds every station at 0 kW. The controller never releases a station to its full rating by itself.
- **The budget never rises by itself.** A restart, a mode switch or a lost CSMS connection never raises the budget.

**What Happens to a CSMS Command for a Station**

1. The CSMS sends a station a command.
2. Is it a session limit? Yes: The controller keeps it, answers the CSMS and applies it itself. The station never sees it (OCPP TxProfile or TxDefaultProfile).
3. Could it lift the controller limit on the station? Yes: It waits until the other stations leave room for this one at its full rating, then goes out unchanged. The CSMS gets InternalError when room does not come in time (For example a station maximum at the top stack level, a clear of the controller limit or smart charging turned off).
4. Otherwise: The controller passes it to the station.

- A station maximum below the top stack level goes out at once, and the controller never gives the station more than it.
- The controller checks only the stations it limits. Stations of a controller that only relays get every command.
- A command the controller cannot read safely, or one that is not part of the station's OCPP version, gets an OCPP error. OCPP 1.6 stations keep the earlier checks.

## Caution

Assume the worst when unsure.

- **A new station counts at full power.** A station that joins counts at its full rating until a read confirms the controller's limit at the station's top stack level. A station that reports no readable top stack level stays at its full rating.
- **A CSMS limit on top counts as full power.** A station maximum or `LocalGeneration` profile the CSMS set at or above the top stack level stays on the station. The station counts at its full rating until a read shows that profile gone. The admin page lists it under **Members at their rating**.
- **Smart charging off counts as full power.** A station whose CSMS set `SmartChargingCtrlr.Enabled` to anything but `true` counts at its full rating until a read shows it `true` again. The controller does not set it back.
- **Re-sends are limited.** After a CSMS command lifts its limit, the controller sends its limit to that station again at most 6 times an hour. The first re-send of an hour goes at once. Each next one waits 30 seconds, doubled for each lift in the last hour, up to 1 hour. In between, the station counts at its full rating.
- **No reading counts as full power.** A charging station whose last power reading is older than 180 seconds counts at its full rating until a new reading comes.
- **No answer counts as full power.** A station that has not accepted its limit counts at the most it might draw.
- **Lost session limits mean 0 kW.** After a restart, the controller may be unable to read its stored session limits. Each station that had them then charges at 0 kW until the CSMS sets or clears a session limit for it. The controller raises the security event `HeldChargingProfilesLost`. See [A station charges at 0 kW after a controller restart](https://www.evtivity.com/docs/csms/local-controller-troubleshooting#a-station-charges-at-0-kw-after-a-controller-restart).

## Offline

Keep charging and keep every message.

- **Charging goes on.** RFID cards are checked on site, and power sharing goes on within the last budget.
- **Every start and end of a transaction is kept.** Transaction messages are stored and sent in their original order, per station. A restart, an update or a mode switch drops none. Only when the store is full does the controller drop some meter updates. See [When the Controller's Storage Fills Up](https://www.evtivity.com/docs/csms/local-controller-storage).
- **Refused messages are held.** A message the CSMS refuses three times is kept until you retry it. In EVtivity mode the CSMS shows it. See [Held Transaction Messages](https://www.evtivity.com/docs/csms/local-controller-held-messages). In Universal mode the admin page shows it, to send again, export or delete.

## Power Sharing

Share only within the layout.

- **Only known stations join.** With power sharing on, only the stations of the panel layout are admitted. Any other station is refused, so every station that draws power is counted.
- **Pick how to share.** **Equal Share** or **Priority Based**, the same rules as the CSMS. See [How Load Management Shares Power](https://www.evtivity.com/docs/csms/load-management-sharing).
- **One panel.** The controller shares the power of one panel and everything below it. The CSMS manages the rest of the site.

## Order

Only the operator changes the setup.

- **No OCPP message changes the mode.** Only the operator does, on the admin page or in the controller's bootstrap file.
- **Every change is recorded.** Each change on the admin page needs a signed-in session and is written to the audit log before it applies. Certificate changes, the certificate rules and the profile 3 stations also need the admin password again, so a stolen session alone cannot weaken station sign-in.
- **Updates wait for idle stations.** A controller update installs when no station charges, and rolls back when the new version is not healthy within 10 minutes.

## Next Steps

- [How the Controller Keeps Its Limit](https://www.evtivity.com/docs/csms/local-controller-limit)
- [How the Controller Checks Station Certificates](https://www.evtivity.com/docs/csms/local-controller-certificate-checks)
- [Local Controller Offline Operation](https://www.evtivity.com/docs/csms/local-controller-offline)
