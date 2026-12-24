Generated from https://www.evtivity.com/docs/csms/local-controller-session-limits. Do not edit.

# Session Limits From the CSMS

How a Local Controller keeps the session limits the CSMS sets and applies them to each EVSE.

A **session limit** is a charging limit the CSMS sets for one charging session (OCPP `TxProfile`) or as the default for new sessions (OCPP `TxDefaultProfile`). It applies to one EVSE, the charging point a car plugs into, or to every EVSE of a station. This works the same in both modes, for OCPP 2.0.1, 2.1 and 1.6 stations.

On a station the controller limits, a session limit never reaches the station. The controller:

1. Stores the limit, then answers the CSMS **Accepted**. It answers **Rejected** when the OCPP rules say so or when it cannot apply the limit. It cannot apply, for example, a dynamic or V2X schedule, or a limit in amperes on a DC EVSE.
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

## Next Steps

- [How the Controller Keeps Its Limit](https://www.evtivity.com/docs/csms/local-controller-limit)
- [Local Power Sharing](https://www.evtivity.com/docs/csms/local-controller-power-sharing)
- [Charging Limits From Your CSMS](https://www.evtivity.com/docs/csms/local-controller-universal-limits)
