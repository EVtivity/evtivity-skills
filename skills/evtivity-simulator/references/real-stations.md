Generated from https://www.evtivity.com/docs/simulator/real-stations. Do not edit.

# Real Stations Marked as Simulators

Clear the simulator flag when a real station connects with the ID of a simulated one.

A real charging station can connect with the station ID of a station marked as a simulator, for example after you replace a simulated station with hardware. Both pass the same credentials, so the real station and the simulator would keep taking the connection from each other. To tell them apart, the simulator sends the header `x-evtivity-simulator: css` on every connection. The header is not a credential: a station that sends it only keeps the simulator flag.

## Before You Start

- You have the `stations:write` permission.
- You know which device uses the station ID now: the simulator or a real station.

## What the CSMS Decides

On every successful connection to a station marked as a simulator, the OCPP server decides:

| Simulator header | Security profile | Paired simulator | Result |
|------------------|------------------|------------------|--------|
| Yes | Any | Any | Simulator. The first connection with the header records that the simulator owns this station ID. |
| No | 1, 2, or 3 | None, disabled, or already seen with the header | Automatic fix |
| No | 1, 2, or 3 | Enabled and never seen with the header | Conflict |
| No | 0 | Any | Conflict |

The OCPP server accepts the connection in every case. The check never changes the authentication result.

## Automatic Fix

A station that authenticated with a password or a certificate, sent no header, and could not have come from a current simulator is a real station. The CSMS then:

1. Clears the simulator flag on the station.
2. Disables the paired simulator. The SimulatorManager stops it at its next sync cycle.
3. Writes the event `simulator_self_healed` to the connection log on the station **Security** tab, and a `simulator_toggled` audit row (actor `ocpp`) to the **History** tab.

## Conflict

The CSMS does not clear the flag on its own in two cases:

- Security profile 0 (`unauthenticated_profile`): the connection has no credentials, so any device can claim the station ID.
- An enabled simulator that never connected with the header (`simulator_not_verified`): a simulator of an earlier release sends no header.

The CSMS records the time of the conflict and writes the event `simulator_conflict` with the reason to the connection log. The simulator flag stays. When the simulator next connects with the header, the CSMS clears a conflict recorded before that.

## Confirm a Real Station

A station with a conflict shows a warning on its detail page: "On *time* a connection that did not come from the simulator reached this station." If a real charging station uses this station ID:

1. Click **This is a real station**.
2. Confirm in the **Confirm a Real Station** dialog.

The CSMS clears the simulator flag and the conflict, disables the paired simulator, and writes a `simulator_toggled` audit row with your user. The button needs the `stations:write` permission. To use the simulator again later, edit the station and turn the simulator back on. Changing the simulator setting on the station also clears a conflict.

## Next Steps

- [A Station Does Not Connect](https://www.evtivity.com/docs/troubleshooting/station-does-not-connect) when the real station stays offline
- [Managing Simulated Stations](https://www.evtivity.com/docs/simulator/stations) to turn the simulator back on
