Generated from https://www.evtivity.com/docs/csms/local-controller-how-it-works. Do not edit.

# How a Local Controller Works

A plain overview of what a Local Controller does online and offline, its two modes, and the safety rules it follows, station certificates included.

This page explains what a Local Controller does for a site, online and offline, and the rules it follows to keep every panel and circuit within its limit.

## What the Controller Does

The stations of a site connect to the controller, and the controller opens one connection to the CSMS for each station. The CSMS sees each station as an ordinary station. The controller passes every message between a station and the CSMS, with two exceptions: it refuses CSMS commands that could lift its own limit on a station, and it keeps the session limits the CSMS sets and applies them itself. See [Session Limits From the CSMS](#session-limits-from-the-csms) and [The Rules It Follows](#the-rules-it-follows).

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

![The CSMS link drops, the stations keep charging with RFID cards checked by the controller and power shared within the last budget, the controller stores each station's transaction messages in order, and when the link is back it sends them in their original order and keeps any message the CSMS refuses.](https://www.evtivity.com/images/docs-lc-offline.png)

1. The connection to the CSMS drops. The stations stay connected to the controller.
2. Drivers start with their RFID cards. The controller checks each card against its Authorization Cache and, in EVtivity mode, its Local Authorization List. Power sharing goes on within the last budget.
3. The controller stores every transaction message of each station, in order.
4. When the connection is back, the controller sends the stored messages of each station in their original order, with the station's own times. A message the CSMS refuses three times is held, never deleted.

## Session Limits From the CSMS

A **session limit** is a charging limit the CSMS sets for one charging session (OCPP `TxProfile`) or as the default for new sessions (OCPP `TxDefaultProfile`). It applies to one EVSE, the charging point a car plugs into, or to every EVSE of a station. This works the same in both modes, for OCPP 2.0.1, 2.1 and 1.6 stations.

On a station the controller limits, a session limit never reaches the station. The controller:

1. Stores the limit, then answers the CSMS **Accepted**. It answers **Rejected** when the OCPP rules say so or it cannot apply the limit, for example a dynamic or V2X schedule, or a limit in amperes on a DC EVSE.
2. Counts each charging EVSE at no more than the session limit when it shares the budget.
3. Sends each charging EVSE its own limit: the lower of the session limit and the EVSE's share of the budget. The station never gets more than the CSMS set.

Example: a station has two EVSEs, each rated 16 A x 230 V x 3 phases = 11 kW. The CSMS sets a session limit of 10 A on EVSE 1. The controller counts EVSE 1 at 10 A x 230 V x 3 = 6.9 kW and sends it 10 A. When the budget later leaves EVSE 1 only 8 A, the controller sends 8 A. EVSE 2 follows the budget alone.

What else the controller does with session limits:

- **Remote start.** A limit the CSMS sends with a remote start (`RequestStartTransaction`, OCPP 1.6 `RemoteStartTransaction`) goes to the station. Once the session starts, the controller keeps it as a session limit too.
- **Reads and clears.** `GetChargingProfiles` and `ClearChargingProfile` for session limits are answered from the kept limits. No reply shows the controller's own limits.
- **Schedules.** A lower limit later in a schedule counts shortly before it starts. The start of each session is stored with the limits, so a schedule goes on after a controller restart.
- **Expiry.** A limit past its end time or duration is removed. The EVSE then follows the budget alone until the session ends.
- **Offline duration.** On OCPP 2.1, a limit with a maximum offline duration (`maxOfflineDuration`) stops applying when the station's CSMS connection is down longer than that. With `invalidAfterOfflineDuration` set, the controller removes it.
- **Priority charging.** When an OCPP 2.1 station reports a session in priority charging, or accepts a CSMS `UsePriorityCharging`, the kept limits no longer apply to that session. The controller's power sharing limit still does.
- **A station leaves.** A station the controller no longer limits gets each kept limit as the CSMS sent it, a session limit only while its session runs. A refused hand-back is tried again after 30 seconds, up to 3 times.

A station the controller does not limit gets every session limit unchanged.

## The Rules It Follows

Every decision of the controller follows the same short list of rules, grouped here by what they protect. The controller runs the same power sharing rules as the CSMS load management. See [How Load Management Works](https://www.evtivity.com/docs/csms/load-management-how-it-works#the-rules-it-follows).

### Safety

Never over a limit.

- **Every level counts.** No panel, circuit or phase of the controller's layout goes over its limit, counting each station at the most it might still draw.
- **The CSMS cannot lift the limit.** A CSMS command that would raise or replace the controller's limit on a station is refused by the controller. The station never sees it. See the flow below.
- **Session limits stay in force.** A station never charges above the session limit the CSMS set, and never above the controller's share. See [Session Limits From the CSMS](#session-limits-from-the-csms).
- **A clear waits for room.** A CSMS command that would remove the controller's limit on a station goes out only when the other stations leave room for that station at its full rating. When room does not come in time, the controller refuses it.
- **Unsure means 0 kW.** A panel layout the controller cannot read, or a removed layout, holds every station at 0 kW. The controller never releases a station to its full rating by itself.
- **The budget never rises by itself.** A restart, a mode switch or a lost CSMS connection never raises the budget.

**What Happens to a CSMS Command for a Station**

1. The CSMS sends a station a command.
2. Is it a session limit? Yes: The controller keeps it, answers the CSMS and applies it itself. The station never sees it (OCPP TxProfile or TxDefaultProfile).
3. Would it raise or replace the controller limit on the station? Yes: The controller refuses it. The station never sees it (For example a station-wide maximum limit).
4. Would it remove the controller limit on the station? Yes: It waits until the other stations leave room for this one at its full rating, then goes out. Refused when room does not come in time.
5. Otherwise: The controller passes it to the station.

- The controller checks only the stations it limits. Stations of a controller that only relays get every command.
- A command the controller cannot read safely is refused.

### Caution

Assume the worst when unsure.

- **A new station counts at full power.** A station that joins counts at its full rating until the controller has read its limits and removed any station-wide maximum another system set.
- **No reading counts as full power.** A charging station whose last power reading is older than 180 seconds counts at its full rating until a new reading comes.
- **No answer counts as full power.** A station that has not accepted its limit counts at the most it might draw.
- **Lost session limits mean 0 kW.** When the controller cannot read its stored session limits after a restart, each station that had them charges at 0 kW until the CSMS sets or clears a session limit for it. The controller raises the security event `HeldChargingProfilesLost`. See [A station charges at 0 kW after a controller restart](https://www.evtivity.com/docs/csms/local-controller-offline#a-station-charges-at-0-kw-after-a-controller-restart).

### Station Certificates

Never let a weak sign-in through. These rules apply to stations that sign in with a client certificate (security profile 3). See [Set Up Certificate Sign-In for Stations](https://www.evtivity.com/docs/csms/local-controller-universal-mode#set-up-certificate-sign-in-for-stations).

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
- **No message is lost.** Transaction messages are stored and sent in their original order, per station. A restart, an update or a mode switch drops none.
- **Refused messages are held.** A message the CSMS refuses three times is kept until you retry it. In EVtivity mode the CSMS shows it. See [Held Transaction Messages](https://www.evtivity.com/docs/csms/local-controller-offline#held-transaction-messages). In Universal mode the admin page shows it, to retry or export.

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
