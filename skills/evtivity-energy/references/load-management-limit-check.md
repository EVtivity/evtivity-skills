Generated from https://www.evtivity.com/docs/csms/load-management-limit-check. Do not edit.

# Test a Station with the Charging Limit Check

Find out which limit method a station follows, and use it or any other method.

## Before You Start

- You need the `loadManagement:write` permission. With `loadManagement:read` only, you can view earlier checks.
- The station is online. It does not have to be on a circuit yet, so you can run the check before you add it.
- The station is idle: no charging session, and every connector reports Available.
- Every EVSE has a rating, which the check uses as its test limit. A DC connector needs **Max Power (kW)**. An AC connector needs **Max Current (A)**; on a station that is on a circuit, its max power is enough. See [Max power](https://www.evtivity.com/docs/csms/station-evses).

**Example.** A new AC station is on no circuit, and its connector has only a max power of 22 kW. Enter **Max Current (A)** `32` at the connector before you run the check. Without a rating, the check sends nothing at that step and says: "An EVSE has no rating to test with, so nothing was sent."

## Run the Check

1. Open the site and select the **Load Management** tab.
2. In **Electrical Infrastructure**, select the station in the tree.
3. Click **Run Charging Limit Check**. The dialog **Charging Limit Check** opens with the station ID.
4. Read the notice and click **Run Charging Limit Check** in the dialog. The check runs every step by itself.
5. If the dialog **Send Without a Full Profile Check?** opens, some EVSEs could not be checked for other charging profiles. Click **Send** to go on. **Cancel** ends the check.
6. When the check ends, **General** names the method that passed.
7. Open the tab of the method you want and click **Use** with its name, then confirm. You can use any method, also one the check did not pass or did not try. The one exception is the Whole-Station Limit on a station with unit fuse ratings balanced per EVSE: its tab gives the reason in place of **Use**.

While a check runs, **Use** is off. The CSMS refuses the change while the station has a charging session (`STATION_HAS_ACTIVE_SESSION`).

The **Add Station** dialog of a circuit also reminds you to run the check.

![Add Station dialog of a circuit with the reminder to run the Charging Limit Check](https://www.evtivity.com/screenshots/csms/site-load-management-assign-station.png)

## What You'll See

The dialog shows the state of the check from your click to its end:

- **Starting the check...**: the check reads the settings and profiles of the station.
- **Running**: each step shows its result when it ends. You can close the dialog. The check goes on, and you see it when you open the dialog again. **Cancel Check** ends it early.
- **Cancelling**: the check sends no further test limit and removes the ones it sent.

Each step shows its result in one line, for example "Followed on 16 EVSEs" or "Refused on 2 of 16 EVSEs". Expand a step to see each EVSE's request, reply, reason code and schedule limit.

Each method has one result, the same in **General** and on its own tab. A method passes when the station follows its test limit and the **Limit Change** replaces it. When the station accepts the limit but keeps the old one after the change, the method is **Failed**.

After you pick a method, **General** shows **Switching Over** until the new limits are in force and the old ones are cleared. It names each EVSE that refused its limit or did not answer. When load management does not limit the station, it says that no limits are sent.

The station pane shows the method status:

| Status | Meaning |
|---|---|
| Using Confirmed | The station uses the method its newest check passed |
| Not Using Confirmed | A method passed, but the station uses another one |
| Out of Date | The station firmware changed since the check |
| Check Failed | The newest check passed no method |
| Not Checked | No check finished |

A confirmed method also reads **(Confirmed)** in the Limit Method select. **History** in the dialog lists every check. Click a row to show that check on the other tabs. The row of the shown check is marked. A past check keeps the name of its method when you change **Balancing** later. The CSMS records the method you pick on the newest finished check, also when you save it on the station pane. **Applied** names that method and the time. Without a finished check there is nothing to record it on.

## What the Check Does

| Step | What it does |
|---|---|
| **Station Settings** | Reads the smart charging settings, such as the rate units and the highest stack level |
| **Existing Profiles** | Reads the profiles the station holds (OCPP 2.x), or the profiles the CSMS sent (OCPP 1.6) |
| Method accepted | Sends the method's test limit to every EVSE and checks the station applies it |
| **Limit Change** | Sends a new limit with the same profile ID and checks the station replaces the old one |
| **Pause Limit** | Sends a 0 limit to one EVSE and checks the station accepts it. This is for your information only |
| **Follows a Change While Charging** | Stays **Pending**. It needs a charging car, so the check does not run it on an idle station |

The check tries the methods in the same order on every station and stops at the first that passes:

1. The Whole-Station Limit.
2. EVSE Default Limits, Stack Level 1.
3. EVSE Default Limits, Stack Level 0.

Each test limit is the EVSE's own rating, so it never limits charging. The check removes every test limit when its step ends. It never replaces a profile the station holds: when another profile holds the same slot, the step shows **Conflict** and names it.

While the check runs, load management sends the station no limit and keeps its full rating reserved.

## If the Check Stops

The check ends as **Incomplete** and removes its test limits when:

- A charging session starts, or a connector stops reporting Available.
- The station goes offline. Its test limits are removed when it reconnects.
- Nobody continues the check for 30 minutes.
- A command to the station fails.
- You cancel the check.
- EVtivity restarts. The test limits are removed at the stop, or within minutes after it.
- A Local Controller takes over the station and sets its limits. The check then sends no further test limit.

The steps that did not run show **Skipped** with "Not finished: the check ended before." Results the check already has stay. Run the check again to test the rest.

> **Note:**
>
> An OCPP 1.6 station cannot list its charging profiles, so the check sees only the profiles the CSMS sent. A profile set outside EVtivity in the same slot can be replaced by a test limit. The check compares the station's schedule with the profiles it knows before each send and warns you when an EVSE cannot be checked.

## Change the Method Without a Check

1. Select the station in the **Electrical Infrastructure** tree.
2. Pick **Balancing** and **Limit Method**.
3. Click **Save**. The picks you changed are saved in one step.

The CSMS refuses the change while the station has a charging session (`STATION_HAS_ACTIVE_SESSION`), and refuses the Whole-Station Limit on a station with unit fuse ratings balanced per EVSE (`LOAD_LIMIT_METHOD_NEEDS_STATION_MODE`). A method the check did not pass can still be picked: its status then reads **Not Using Confirmed** or **Not Checked**.

## Next Steps

- [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods): Which OCPP charging profile carries the load management limit of a station, and what each method supports.
- [Station Priority, Minimum Power and Balancing](https://www.evtivity.com/docs/csms/load-management-stations): Set which stations keep their power longest, the least power of a DC session, and how a station shares its limit.
- [Station Limit Status](https://www.evtivity.com/docs/csms/load-management-station-status): Every limit status of a load-managed station, what it means and what ends it.
