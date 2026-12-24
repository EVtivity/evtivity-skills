Generated from https://www.evtivity.com/docs/csms/local-controller-limit. Do not edit.

# How the Controller Keeps Its Limit

Which charging profiles a Local Controller sends to a station, and what it does with CSMS commands that could lift its limit.

The controller limits each station with OCPP charging profiles. It places them where no CSMS profile of the same kind can outrank them, and it passes CSMS commands to the station unchanged. This works the same in both modes. In EVtivity mode, the CSMS never sends the commands below, so these checks are a second layer.

## Its Own Limits

When a station joins, the controller reads the highest stack level the station accepts: `SmartChargingCtrlr.ProfileStackLevel` on OCPP 2.0.1 and 2.1, `ChargeProfileMaxStackLevel` on OCPP 1.6. Among profiles of the same kind, the one at the higher stack level leads. The controller sends these profiles at that top level:

- A station maximum (`ChargingStationMaxProfile`, OCPP 1.6 `ChargePointMaxProfile`) on EVSE 0 with the station's whole share. This is the safety backstop.
- On OCPP 2.1, a `LocalGeneration` profile of 0 kW on EVSE 0, so no CSMS profile adds power from local generation.
- On OCPP 2.0.1 and 2.1, a session limit (`TxProfile`) on each charging EVSE at the station's share, never above the EVSE rating or a session limit the CSMS set.
- On OCPP 2.0.1 and 2.1, a default limit (`TxDefaultProfile`) of 0 W on EVSE 0 as the safe minimum. It is cleared when the controller stops limiting the station.

Example: a station reports `SmartChargingCtrlr.ProfileStackLevel` 8. The controller sends its profiles at stack level 8. A CSMS station maximum at stack level 2 never leads over the controller's.

## CSMS Commands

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

## When the CSMS Gets an Error

- **No room in time.** When room does not come before the CSMS would time out, the command does not go out. The CSMS gets the OCPP error `InternalError` with an empty description. The deadline is the controller's own `OCPPCommCtrlr.MessageTimeout` less 5 seconds: 30 - 5 = 25 seconds by default. The same applies while the controller holds every station at 0 kW, and when the controller cannot store its record of the command.
- **Unknown command.** A command name that is not part of the station's OCPP version gets `NotImplemented`.
- **Unreadable command.** A command the controller cannot read safely, for example one with a repeated field name, gets an OCPP error.

Each station has one queue for every operation that changes its limits: the controller's own and the CSMS commands. The controller's own limits go first. A CSMS command still waiting in the queue when the CSMS has already timed out is dropped without a reply.

## OCPP 1.6 Stations

OCPP 1.6 cannot read charging profiles back. The controller sends its charge point maximum at `ChargeProfileMaxStackLevel` and keeps its earlier checks: it answers **Rejected** to a CSMS charge point maximum and to a profile with one of the controller's ids. `ChangeConfiguration` reaches the station only for keys that cannot change its limit or the power readings the controller uses.

## Next Steps

- [Session Limits From the CSMS](https://www.evtivity.com/docs/csms/local-controller-session-limits)
- [The Rules a Local Controller Follows](https://www.evtivity.com/docs/csms/local-controller-rules)
- [Local Controller Troubleshooting](https://www.evtivity.com/docs/csms/local-controller-troubleshooting)
