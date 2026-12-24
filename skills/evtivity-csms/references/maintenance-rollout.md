Generated from https://www.evtivity.com/docs/csms/maintenance-rollout. Do not edit.

# Follow a Maintenance Window

Check that every station went out of service and came back, and read the result of each command.

## Rollout in the Background

Creating, ending, or editing a maintenance window returns immediately. The per-station work (OCPP commands, display messages, reservation cancellations, session stops) runs as a background job in the worker, so a 90-station site never ties up the dashboard request. Stations are commanded 10 at a time. Jobs for the same site always run one after another, including when the worker is scaled to multiple replicas. So the start of one window and the end of another can never interleave on a station.

Each action is its own run: starting the window, adding stations, removing stations, and ending the window each produce a separate background job with its own per-station results.

**Re-assert on reconnect:** a station that was offline or rebooting while the rollout ran would otherwise come back and keep serving drivers mid-window. When a station reconnects during an active window, the system automatically re-sends the offline command and the maintenance display message to just that station.

## Tracking the Rollout

The Maintenance Windows table shows three rollout columns. Each counts stations by their most recent command result, so a station that failed initially but succeeded on a retry counts once, as a success:

| Column | Meaning |
| --- | --- |
| **Taken Offline** | Stations confirmed out of service when the window started (or when added to it), out of all stations commanded offline. |
| **Re-asserted** | Stations that reconnected mid-window and were commanded offline again, out of all such reconnects. A station that missed the initial run is covered here. |
| **Restored** | Stations confirmed back in service after the window ended, was cancelled, or stations were removed from it, out of all stations commanded back. |

A green badge (for example "96 of 96") means every commanded station accepted. A yellow badge means some stations did not confirm. Click the row for per-station details.

## Station Results

Clicking a Maintenance Windows row opens the Station Results page: one row per station per run. Each row has the OCPP command sent, the result, and the error reason when it failed. It also has the station status before and after the run and the station's live current status. A phase filter narrows the view to a single run.

![Station Results page with per-station command outcomes](https://www.evtivity.com/screenshots/csms/maintenance-station-results.png)

| Result | Meaning |
| --- | --- |
| `accepted` | The station confirmed the command. |
| `rejected` | The station refused the command. |
| `scheduled` | The station accepted but will apply the change when its current transaction ends. |
| `offline` | The station was not connected when the command was sent. It is re-asserted automatically when it reconnects. |
| `failed` | The station did not answer within 35 seconds. The command may still have applied late. Check Current Status. |

**Current Status** is computed live from the station and uses the same status badge as the station list. It is the ground truth when a snapshot or timeout looks ambiguous.
