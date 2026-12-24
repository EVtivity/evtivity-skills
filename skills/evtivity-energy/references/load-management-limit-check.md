Generated from https://www.evtivity.com/docs/csms/load-management-limit-check. Do not edit.

# Test a Station with the Charging Limit Check

Find out which limit method a station follows and apply it, or pick a method yourself.

## Before You Start

- You need the `loadManagement:write` permission. With `loadManagement:read` only, you can view earlier checks.
- The station is on a circuit and online.
- The station is idle: no charging session, and every connector reports Available.
- Every EVSE has a known max power, which the check uses as its test limit. See [Max power](https://www.evtivity.com/docs/csms/station-evses).

## Run the Check

1. Open the site and select the **Load Management** tab.
2. In **Electrical Infrastructure**, select the station in the tree.
3. Click **Run Charging Limit Check**. The dialog **Charging Limit Check** opens with the station ID.
4. Read the notice and click **Run Charging Limit Check** in the dialog. The check reads the station settings and the profiles it already holds.
5. Review the confirmation. It lists every test limit the check will send to each EVSE.
6. Click **Send**. The check runs every remaining step by itself.
7. When it ends, click **Apply** with the name of the method that passed, then confirm in the **Apply** dialog.

The **Add Station** dialog of a circuit also reminds you to run the check.

![Add Station dialog of a circuit with the reminder to run the Charging Limit Check](https://www.evtivity.com/screenshots/csms/site-load-management-assign-station.png)

## What You'll See

Each step shows its result in one line, for example "Followed on 16 EVSEs" or "Refused on 2 of 16 EVSEs". Expand a step to see each EVSE's request, reply, reason code and schedule limit. After **Apply**, the dialog shows **Switching Over** until the new limits are in force and the old ones are cleared.

The station pane shows the method status:

| Status | Meaning |
|---|---|
| Using Confirmed | The station uses the method its newest check passed |
| Not Using Confirmed | A method passed, but the station uses another one |
| Out of Date | The station firmware changed since the check |
| Check Failed | The newest check passed no method |
| Not Checked | No check finished |

A confirmed method also reads **(Confirmed)** in the Limit Method select. **History** in the dialog lists earlier checks.

## What the Check Does

| Step | What it does |
|---|---|
| **Station Settings** | Reads the smart charging settings, such as the rate units and the highest stack level |
| **Existing Profiles** | Reads the profiles the station holds (OCPP 2.x), or the profiles the CSMS sent (OCPP 1.6) |
| Method accepted | Sends the method's test limit to every EVSE and checks the station applies it |
| **Limit Change** | Sends a new limit with the same profile ID and checks the station replaces the old one |
| **Pause Limit** | Sends a 0 limit to one EVSE and checks the station accepts it. This is for your information only |
| **Follows a Change While Charging** | Stays **Pending**. It needs a charging car, so the check does not run it on an idle station |

The check tries the methods in order and stops at the first that passes:

- A station with unit fuse ratings: EVSE Default Limits Stack Level 1, then Stack Level 0, then the Whole-Station Limit.
- Every other station: the Whole-Station Limit, then EVSE Default Limits Stack Level 1, then Stack Level 0.

Each test limit is the EVSE's own rating, so it never limits charging. The check removes every test limit when its step ends. It never replaces a profile the station holds: when another profile holds the same slot, the step shows **Conflict** and names it.

While the check runs, load management sends the station no limit and keeps its full rating reserved.

## If the Check Stops

The check ends as **Incomplete** and removes its test limits when:

- A charging session starts, or a connector stops reporting Available.
- The station goes offline. Its test limits are removed when it reconnects.
- Nobody continues the check for 30 minutes.
- A command to the station fails.

> **Note:**
>
> An OCPP 1.6 station cannot list its charging profiles, so the check sees only the profiles the CSMS sent. A profile set outside EVtivity in the same slot can be replaced by a test limit. The check compares the station's schedule with the profiles it knows before each send and warns you when an EVSE cannot be checked.

## Change the Method Without a Check

1. Select the station in the **Electrical Infrastructure** tree.
2. Pick **Balancing** and **Limit Method**.
3. Click **Save**. The two picks are saved together.

The CSMS refuses the change while the station has a charging session (`STATION_HAS_ACTIVE_SESSION`), and refuses the Whole-Station Limit on a station with unit fuse ratings balanced per EVSE (`LOAD_LIMIT_METHOD_NEEDS_STATION_MODE`). A method the check did not pass can still be picked: its status then reads **Not Using Confirmed** or **Not Checked**.

## Next Steps

- [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods): Which OCPP charging profile carries the load management limit of a station, and what each method supports.
- [Station Priority, Minimum Power and Balancing](https://www.evtivity.com/docs/csms/load-management-stations): Set which stations keep their power longest, the least power of a DC session, and how a station shares its limit.
- [Station Limit Status](https://www.evtivity.com/docs/csms/load-management-station-status): Every limit status of a load-managed station, what it means and what ends it.
