Generated from https://www.evtivity.com/docs/csms/site-layout-live. Do not edit.

# Use the Live Layout

Move around the layout, open its windows and replay a past day.

## Before You Start

- You need the `stations:read` permission for the live OCPP commands, `loadManagement:read` for the Load Management window, and `sessions:read` and `drivers:read` for sessions and drivers.
- The site has at least one station. Open the **Layout** tab of the site. It opens in **View** mode, which shows the live site. See [Site Layout](https://www.evtivity.com/docs/csms/site-layout).

## Move Around the 3D View

The 3D view moves like a map app.

- With a mouse, drag to rotate the view, scroll to zoom, and Shift-drag or right-drag to pan.
- On a trackpad, swipe with two fingers to pan along the ground like a map, and pinch to zoom.
- On a touch screen, drag to rotate, pinch to zoom and drag with two fingers to pan.

### Zoom and Frame

Scrolling and pinching zoom toward the point under the pointer or your fingers.

Double-click a charger or a piece of equipment, or double-tap it, and the view glides in to frame it and turns around it. The move takes place at once when your system reduces motion. A single click still opens the details.

The view comes as close as 1 m, near enough to read a connector face, an EVSE plate or an RFID pad. You can tilt the view down to eye level; the camera stays at least 1.6 m above the ground.

**Fit to View** brings the site and everything on it back into view, in the part of the drawing that no panel covers. On an Office or Retail site it looks at the lot from the open side, with the building behind it.

Click a side of the view cube at the top right, such as **Top** or **Front**, to look from there. Drag the cube to turn and tilt the view.

The navigation bar under the drawing sets what a drag does (**Orbit** or **Pan**), zooms, and switches to the [2D Plan View](https://www.evtivity.com/docs/csms/site-layout-2d).

### Use the Keyboard

To use the keyboard, click the view or Tab to it first:

| Key | What it does |
|---|---|
| W, A, S, D or the arrow keys | Move |
| Q and E | Rotate |
| R and F | Tilt |
| + and - (or Page Up and Page Down) | Zoom |
| Home | Fits the view |
| Holding Shift | Moves 3 times as far |

Tab to a station marker and press Enter to center the view on that station. **Edit** mode has [more keys](https://www.evtivity.com/docs/csms/site-layout-tools).

**Keys** in the toolbar lists the keys and gestures.

![Keyboard Controls in the 3D layout](https://www.evtivity.com/screenshots/csms/site-layout-3d-keyboard.png)

## Use Full Screen

Click **Full Screen** in the toolbar to fill the screen with the drawing. Everything on the drawing works there, the day replay bar too. Press Escape or click **Full Screen** again to return. On an iPhone, the view fills the browser window instead.

![Site layout in full screen](https://www.evtivity.com/screenshots/csms/site-layout-3d-full-screen.png)

On a site of 40 or more stations, the avatars of stations far from the view hide until you zoom closer. Station markers always show. On a phone, **Fit to View** frames the busiest part of a wide site, such as an Office or Retail row or a street, so the stations stay readable. Zoom out to see the whole site.

## Live OCPP Commands Window

Click **Live OCPP Commands**, under the summary chip, to open a terminal window with the OCPP messages of the site's stations. Each message is one line: the time, the station, the direction (station to CSMS or CSMS to station), the action and a short summary. The summary is, for example, the event of a transaction, a connector status or the power of a meter value. Heartbeats show dimmed, and errors and refused requests in red. The window opens with the last 100 messages and adds new ones.

![Live OCPP Commands window in the 3D layout](https://www.evtivity.com/screenshots/csms/site-layout-3d-live-ocpp.png)

Pick a station in the station filter, or click a station in the 3D view, to see only its messages; **All Stations** shows every station again. **Pause** stops loading new messages until you click **Resume**, **Clear** empties the window, and **Jump to Latest** returns to the newest line after you scroll up. Click a line to see its payload.

Passwords in a payload show as `[redacted]`. RFID card values show as `[redacted]` without `tokens:read`, and costs, prices, and display message text without `sessions:read`. Conformance test stations are left out.

The window is part of the live view: it does not show while you replay a day or edit the layout. You need `stations:read` to open it.

## Load Management Window

While load management is on for the site, click **Load Management**, under **Live OCPP Commands**, to open a window with power bars. Each top-level transformer or panel shows its draw against its capacity. Each station on a circuit shows its draw, the limit load management gives it and its maximum power.

Click a station in the 3D view to see only that station. **Open Load Management** opens the site's Load Management tab.

Only one of the two windows is open at a time. The window does not show while you replay a day or edit the layout.

## Replay a Day

1. Click **Replay Day** to see the layout as it was at any moment of a past day, in 3D and in the plan.
2. Pick a day from today back 90 days. The day runs from midnight to midnight in the time zone of the site.
3. Drag the timeline slider to a time of day, or click **Play**. The speed sets how many minutes of the day pass each second: 5, 15 or 60.
4. Click **Back to Live** to return to the live layout.

The stations stand where the layout has them today. The replay shows each station's online state, connector statuses, session energy and power, averaged over 5 minutes. Data that exists only live does not show: the display message, maintenance and AI insights.

A replayed moment shows the same car and driver avatar as the live view: each session's car color and body type with `sessions:read`, its driver with `drivers:read` too, at the connector the session used. Sessions show only from the station's time at this site. The session details count the time up to that moment.

A replay of today stops at the current time. **Edit** is hidden while you replay.

## Next Steps

- [Station States in the Layout](https://www.evtivity.com/docs/csms/site-layout-states): The markers, legend, driver avatars, details popup and screen messages of the live layout.
- [Edit the Layout](https://www.evtivity.com/docs/csms/site-layout-edit): Move chargers, set rows and bays, change the site type and save.
- [Monitor Load Management](https://www.evtivity.com/docs/csms/load-management-monitor): What each tab of the Load Management tab shows, from the tree and the live view to the allocation chart and the log.
