Generated from https://www.evtivity.com/docs/csms/local-controller-how-it-works. Do not edit.

# How a Local Controller Works

A plain overview of what a Local Controller does online and offline, its two modes, and the safety rules it follows, station certificates included.

This page explains what a Local Controller does for a site, online and offline, and the rules it follows to keep every panel and circuit within its limit.

## What the Controller Does

The stations of a site connect to the controller, and the controller opens one connection to the CSMS for each station. The CSMS sees each station as an ordinary station. The controller passes every message between a station and the CSMS unchanged, with two exceptions: it keeps the session limits the CSMS sets and applies them itself, and it holds a CSMS command that could lift its own limit on a station until the other stations leave room for it. See [Session Limits From the CSMS](#session-limits-from-the-csms) and [How the Controller Keeps Its Limit](#how-the-controller-keeps-its-limit).

The controller does three things on its own:

- It shares the power of one panel among its stations, online and offline.
- It authorizes RFID cards while the CSMS is unreachable.
- It stores the transaction messages of its stations while the CSMS is unreachable, and sends them when the connection is back.

## Two Modes

The EVtivity Local Controller runs in one of two modes. The mode decides where the controller gets its setup. Charging, offline operation and power sharing work the same in both.

- **Universal mode** works with any OCPP CSMS. You set the controller up on its admin page. See [Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-mode).
- **EVtivity mode** works with the EVtivity CSMS. The CSMS registers the controller, sends its member list and its power budget, signs its certificate and updates it. See [Register a Local Controller](https://www.evtivity.com/docs/csms/local-controller-register).

## The Budget

The controller shares one **budget** among its stations. In EVtivity mode, the CSMS allocates the whole site and sends the controller a budget for its delegated panel. In Universal mode, the budget is fixed: it is the continuous capacity of the top of the panel layout you enter on the admin page.

Example: a panel with a 200 A breaker at 230 V per phase, three-phase, at 80 percent continuous load carries 200 A x 0.8 x 230 V x 3 phases = 110.4 kW. Four 22 kW stations would draw 88 kW, which fits. Six would draw 132 kW, which does not. With **Equal Share**, the controller gives each of the six charging cars 110.4 kW / 6 = 18.4 kW.

## Offline and Back

**No Session Is Lost, No Limit Is Passed**

- 1. The Link Drops: stations stay on the controller
- 2. Keep Charging: RFID cards checked on site, power within the budget
- 3. Store Every Message: per station, in order
- 4. The Link Is Back: messages sent in order, refused ones held

Connections:

- 1. The Link Drops -> 2. Keep Charging
- 2. Keep Charging -> 3. Store Every Message
- 3. Store Every Message -> 4. The Link Is Back

1. The connection to the CSMS drops. OCPP 2.0.1 and 2.1 stations stay connected to the controller. OCPP 1.6 stations continue on their own.
2. Drivers start with their RFID cards. The controller checks each card against its Authorization Cache and, in EVtivity mode, its Local Authorization List. Power sharing goes on within the last budget.
3. The controller stores every transaction message of each station, in order.
4. When the connection is back, the controller sends the stored messages of each station in their original order, with the station's own times. A message the CSMS refuses three times is held until you send it again.

## Session Limits From the CSMS

A **session limit** is a charging limit the CSMS sets for one charging session (OCPP `TxProfile`) or as the default for new sessions (OCPP `TxDefaultProfile`). It applies to one EVSE, the charging point a car plugs into, or to every EVSE of a station. This works the same in both modes, for OCPP 2.0.1, 2.1 and 1.6 stations.

On a station the controller limits, a session limit never reaches the station. The controller:

1. Stores the limit, then answers the CSMS **Accepted**. It answers **Rejected** when the OCPP rules say so or it cannot apply the limit, for example a dynamic or V2X schedule, or a limit in amperes on a DC EVSE.
2. Counts each charging EVSE at no more than the session limit when it shares the budget.
3. Sends each charging EVSE its own limit: the lower of the session limit and the EVSE's share of the budget. The station never gets more than the CSMS set.

Example: a station has two EVSEs, each rated 16 A x 230 V x 3 phases = 11 kW. The CSMS sets a session limit of 10 A on EVSE 1. The controller counts EVSE 1 at 10 A x 230 V x 3 = 6.9 kW and sends it 10 A. When the budget later leaves EVSE 1 only 8 A, the controller sends 8 A. EVSE 2 follows the budget alone.

What else the controller does with session limits:

- **Remote start.** A limit the CSMS sends with a remote start (`RequestStartTransaction`, OCPP 1.6 `RemoteStartTransaction`) goes to the station. Once the session starts, the controller keeps it as a session limit too.
- **Reads and clears.** `GetChargingProfiles` goes to the station. The CSMS gets every limit the station reports, the controller's own limits included, and then the kept session limits. A `ClearChargingProfile` by the id of a kept limit is answered from the kept limits. Any other clear goes to the station, and the controller also removes the kept limits it matches.
- **Schedules.** A lower limit later in a schedule counts shortly before it starts. The start of each session is stored with the limits, so a schedule goes on after a controller restart.
- **Expiry.** A limit past its end time or duration is removed. The EVSE then follows the budget alone until the session ends.
- **Offline duration.** On OCPP 2.1, a limit with a maximum offline duration (`maxOfflineDuration`) stops applying when the station's CSMS connection is down longer than that. With `invalidAfterOfflineDuration` set, the controller removes it.
- **Priority charging.** When an OCPP 2.1 station reports a session in priority charging, or accepts a CSMS `UsePriorityCharging`, the kept limits no longer apply to that session. The controller's power sharing limit still does.
- **A station leaves.** A station the controller no longer limits gets each kept limit as the CSMS sent it, a session limit only while its session runs. A refused hand-back is tried again after 30 seconds, up to 3 times.

A station the controller does not limit gets every session limit unchanged.

## How the Controller Keeps Its Limit

The controller limits each station with OCPP charging profiles. It places them where no CSMS profile of the same kind can outrank them, and it passes CSMS commands to the station unchanged. This works the same in both modes. In EVtivity mode, the CSMS never sends the commands below, so these checks are a second layer.

### Its Own Limits

When a station joins, the controller reads the highest stack level the station accepts: `SmartChargingCtrlr.ProfileStackLevel` on OCPP 2.0.1 and 2.1, `ChargeProfileMaxStackLevel` on OCPP 1.6. Among profiles of the same kind, the one at the higher stack level leads. The controller sends these profiles at that top level:

- A station maximum (`ChargingStationMaxProfile`, OCPP 1.6 `ChargePointMaxProfile`) on EVSE 0 with the station's whole share. This is the safety backstop.
- On OCPP 2.1, a `LocalGeneration` profile of 0 kW on EVSE 0, so no CSMS profile adds power from local generation.
- On OCPP 2.0.1 and 2.1, a session limit (`TxProfile`) on each charging EVSE at the station's share, never above the EVSE rating or a session limit the CSMS set.
- On OCPP 2.0.1 and 2.1, a default limit (`TxDefaultProfile`) of 0 W on EVSE 0 as the safe minimum. It is cleared when the controller stops limiting the station.

Example: a station reports `SmartChargingCtrlr.ProfileStackLevel` 8. The controller sends its profiles at stack level 8. A CSMS station maximum at stack level 2 never leads over the controller's.

### CSMS Commands

The controller passes every CSMS command to the station with its content unchanged, except session limits, which it keeps and applies itself. It decides only when the command goes out.

- **At once.** A command that cannot lift the controller's limit goes out at once. A CSMS station maximum on EVSE 0 below the top level goes out at once too, and the controller never gives that station more than it.
- **After room.** A command that could lift the controller's limit waits until the other stations leave room for this station at its full rating. Then it goes out.

These commands wait for room:

- A station maximum or `LocalGeneration` profile at or above the top level, or on an EVSE other than 0.
- Any charging profile that reuses one of the controller's profile ids.
- A clear that could remove the controller's station maximum or its `LocalGeneration` profile.
- A `SetVariables` that sets `SmartChargingCtrlr.Enabled` to anything but `true`.
- A `SetNetworkProfile`, or a change of the network priority or a network configuration.
- A remote start whose profile is not a `TxProfile`, or reuses one of the controller's ids.

After such a command, the station counts at its full rating until a new read shows the controller's limit back at the top level. The controller then sends its limits again.

Example: six cars charge on a panel with a 110.4 kW budget, 18.4 kW each. The CSMS sends station 6 a clear that could remove the controller's limit. Station 6 is rated 22 kW, so the other five get (110.4 kW - 22 kW) / 5 = 17.68 kW each. Once they have taken the lower limit, the clear goes to station 6. When a read shows the controller's limit back on station 6, all six return to 18.4 kW.

### When the CSMS Gets an Error

- **No room in time.** When room does not come before the CSMS would time out, the command does not go out. The CSMS gets the OCPP error `InternalError` with an empty description. The deadline is the controller's own `OCPPCommCtrlr.MessageTimeout` less 5 seconds: 30 - 5 = 25 seconds by default. The same applies while the controller holds every station at 0 kW, and when the controller cannot store its record of the command.
- **Unknown command.** A command name that is not part of the station's OCPP version gets `NotImplemented`.
- **Unreadable command.** A command the controller cannot read safely, for example one with a repeated field name, gets an OCPP error.

Each station has one queue for every operation that changes its limits: the controller's own and the CSMS commands. The controller's own limits go first. A CSMS command still waiting in the queue when the CSMS has already timed out is dropped without a reply.

### OCPP 1.6 Stations

OCPP 1.6 cannot read charging profiles back. The controller sends its charge point maximum at `ChargeProfileMaxStackLevel` and keeps its earlier checks: it answers **Rejected** to a CSMS charge point maximum and to a profile with one of the controller's ids. `ChangeConfiguration` reaches the station only for keys that cannot change its limit or the power readings the controller uses.

## The Rules It Follows

Every decision of the controller follows the same short list of rules, grouped here by what they protect. The controller runs the same power sharing rules as the CSMS load management. See [How Load Management Works](https://www.evtivity.com/docs/csms/load-management-how-it-works#the-rules-it-follows).

### Safety

Never over a limit.

- **Every level counts.** No panel, circuit or phase of the controller's layout goes over its limit, counting each station at the most it might still draw.
- **The controller's limit leads.** Its station maximum sits at the highest stack level the station accepts, so no CSMS limit of the same kind outranks it. See [How the Controller Keeps Its Limit](#how-the-controller-keeps-its-limit).
- **CSMS limits stay in force.** A station never charges above a session limit or a station maximum the CSMS set, and never above the controller's share. See [Session Limits From the CSMS](#session-limits-from-the-csms).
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

### Caution

Assume the worst when unsure.

- **A new station counts at full power.** A station that joins counts at its full rating until a read confirms the controller's limit at the station's top stack level. A station that reports no readable top stack level stays at its full rating.
- **A CSMS limit on top counts as full power.** A station maximum or `LocalGeneration` profile the CSMS set at or above the top stack level stays on the station. The station counts at its full rating until a read shows that profile gone. The admin page lists it under **Members at their rating**.
- **Smart charging off counts as full power.** A station whose CSMS set `SmartChargingCtrlr.Enabled` to anything but `true` counts at its full rating until a read shows it `true` again. The controller does not set it back.
- **Re-sends are limited.** After a CSMS command lifts its limit, the controller sends its limit to that station again at most 6 times an hour. The first re-send of an hour goes at once. Each next one waits 30 seconds, doubled for each lift in the last hour, up to 1 hour. In between, the station counts at its full rating.
- **No reading counts as full power.** A charging station whose last power reading is older than 180 seconds counts at its full rating until a new reading comes.
- **No answer counts as full power.** A station that has not accepted its limit counts at the most it might draw.
- **Lost session limits mean 0 kW.** When the controller cannot read its stored session limits after a restart, each station that had them charges at 0 kW until the CSMS sets or clears a session limit for it. The controller raises the security event `HeldChargingProfilesLost`. See [A station charges at 0 kW after a controller restart](https://www.evtivity.com/docs/csms/local-controller-offline#a-station-charges-at-0-kw-after-a-controller-restart).

### Station Certificates

Never let a weak sign-in through. These rules apply to stations that sign in with a client certificate (security profile 3). See [Set Up Certificate Sign-In for Stations](https://www.evtivity.com/docs/csms/local-controller-universal-certificates#set-up-certificate-sign-in-for-stations).

- **Every check, every time.** A station certificate counts only when a CA the controller trusts issued it, directly or through up to 3 intermediate certificates the station sends. It must also be valid now, carry one common name (CN) equal to the station identity and allow client authentication. When a CSO name is set, its organization (O) must match, and its fingerprint must not be denied.
- **A failed certificate never falls back.** A station whose certificate fails is refused, even when it also sends the correct password.
- **Profile 3 means certificate only.** A station set to profile 3 never signs in with a password.
- **The controller clock decides.** Validity is checked at the controller's clock with no grace period. A wrong clock refuses valid certificates rather than accept expired ones.
- **A change closes what it no longer admits.** A new or removed CA, a denied certificate, a new CSO name or a profile change checks every open connection again. The ones that no longer pass close, and the station must sign in again. The controller checks once more right before a new connection counts as open.
- **An expired controller certificate is never sent.** Without a valid controller client certificate, profile 3 stations wait (503) instead of reaching the CSMS.
- **No online revocation check.** The controller checks no revocation list, so it works offline. Deny a revoked certificate by its fingerprint, or remove the station.

### Offline

Keep charging and keep every message.

- **Charging goes on.** RFID cards are checked on site, and power sharing goes on within the last budget.
- **Every start and end of a transaction is kept.** Transaction messages are stored and sent in their original order, per station. A restart, an update or a mode switch drops none. Only when the store is full does the controller drop some meter updates. See [When the Controller's Storage Fills Up](https://www.evtivity.com/docs/csms/local-controller-offline#when-the-controllers-storage-fills-up).
- **Refused messages are held.** A message the CSMS refuses three times is kept until you retry it. In EVtivity mode the CSMS shows it. See [Held Transaction Messages](https://www.evtivity.com/docs/csms/local-controller-offline#held-transaction-messages). In Universal mode the admin page shows it, to send again, export or delete.

### Power Sharing

Share only within the layout.

- **Only known stations join.** With power sharing on, only the stations of the panel layout are admitted. Any other station is refused, so every station that draws power is counted.
- **Pick how to share.** **Equal Share** or **Priority Based**, the same rules as the CSMS. See [How Load Management Shares Power](https://www.evtivity.com/docs/csms/load-management-sharing).
- **One panel.** The controller shares the power of one panel and everything below it. The CSMS manages the rest of the site.

### Order

Only the operator changes the setup.

- **No OCPP message changes the mode.** Only the operator does, on the admin page or in the controller's bootstrap file.
- **Every change is recorded.** Each change on the admin page needs a signed-in session and is written to the audit log before it applies. Certificate changes, the certificate rules and the profile 3 stations also need the admin password again, so a stolen session alone cannot weaken station sign-in.
- **Updates wait for idle stations.** A controller update installs when no station charges, and rolls back when the new version is not healthy within 10 minutes.

## Next Steps

- [Universal Mode](https://www.evtivity.com/docs/csms/local-controller-universal-mode): set up the controller for any OCPP CSMS.
- [Local Power Sharing](https://www.evtivity.com/docs/csms/local-controller-power-sharing): hand a panel to the controller in EVtivity mode.
- [Controller Hardware](https://www.evtivity.com/docs/csms/local-controller-hardware): pick the gateway the controller runs on.
