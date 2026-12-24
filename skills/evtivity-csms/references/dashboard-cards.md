Generated from https://www.evtivity.com/docs/csms/dashboard-cards. Do not edit.

# Dashboard Cards

What the insight, security event, load management and site layout cards show, and who sees them.

These cards sit below the stat cards of the Live Dashboard. Each one needs its own permission.

## Active Insights

The **Active Insights** card shows below the stat cards, full width. It shows the open and pending [automatic insights](https://www.evtivity.com/docs/csms/ai-insights) of your sites as cards in a row that scrolls sideways: three in view on wide screens, two on medium screens, and one on phones. Dots below the row show the scroll position. Click a dot to scroll to it. Site incidents come first. Click a card to open the insight, or **View All** to open the AI Insights list.

![Active Insights card](https://www.evtivity.com/screenshots/csms/ai-insights-dashboard.png)

The card needs the `aiInsights:read` permission and shows only while AI Insights are on, with **No open insights** when none are open. When AI Insights are off, the dashboard shows no insights, even ones that are still open. See [Active Insights Card](https://www.evtivity.com/docs/csms/ai-insights-list#active-insights-card).

## Security Events

The **Security Events** card shows the security events your stations reported (OCPP security event notifications) by severity and by station. It is hidden by default: add it in [customize mode](https://www.evtivity.com/docs/csms/dashboard-customize) with **Customize**, and it shows full width, right after the Station Status chart. The donut counts the events of each severity: critical, high, medium, low and info. The table lists the stations with events, the worst severity first, then the stations with the most events. Rows of stations with a critical event are red. Click a station to open its [Security](https://www.evtivity.com/docs/csms/station-page#security) tab.

Pick the range: **Last 24 Hours**, **Last 7 Days** (the default) or **Last 30 Days**. With access to more than one site you can pick a site. The **Severity** filter narrows only the station table: the donut always shows every severity. The table shows 20 stations a page, with **Prev** and **Next** below it when there are more. The donut counts every event in the range on every page.

The card needs the `securityEvents:read` permission, which operators have by default and viewers do not. A station's events count from the time the CSMS received them, and a site-restricted user sees a station's events only from the time it stands at one of their sites.

## Load Management

The **Load Management** card shows, for every site of yours with load management on, whether the station limits are in force, what load management waits for and what needs action. It uses the [station limit status](https://www.evtivity.com/docs/csms/load-management-station-status) and its three colors: green for a limit in force, yellow for waiting with nothing wrong yet, red for needs action.

![Load Management card](https://www.evtivity.com/screenshots/csms/dashboard-load-management.png)

- **Verdict**: a line in the color of the worst state. Red names how many sites need attention, with the red and yellow station counts. Yellow names how many stations are waiting. Green reads "All sites run within their limits".
- **Totals**: the stations by color as three counts (**Green**, **Yellow**, **Red**) with a bar, the number of load-managed stations and sites, and the total draw of the total capacity. Click a count to show only the sites with stations of that color. Click it again to show all sites.
- **Sites, Worst First**: a slider of site cards, the sites over capacity or with red stations first. Each card has a top edge in its color and the site name linked to its **Load Management** tab. Its label is one of **N Red**, **N Waiting**, **Over Capacity** or **All in Force**. It shows the draw of the capacity with the percent free and a power bar, and one square per station in its color. It lists up to 3 issues, each with the station linked to its pane and its state. Move through the cards with the arrow buttons, a swipe or the left and right arrow keys.
- **Needs Action**: a table of the red stations, most severe first: **Station** (linked to its pane), **Site**, **Problem** (the first sentence of its state) and **Open Station**, 10 rows a page.

The card reads the status that each load management cycle stores after it sends its limits, so it can lag the **Load Management** tab by one cycle, about 10 seconds. A site not checked yet says so. It needs the `loadManagement:read` permission. It shows by default while one of your sites has load management on. Otherwise it is hidden, and you can show it in [customize mode](https://www.evtivity.com/docs/csms/dashboard-customize).

## Site Layout

The **Site Layout** card shows the 3D [layout](https://www.evtivity.com/docs/csms/site-layout) of one site, read only, above the Site Map. It opens on a view in front of the chargers, at about eye height. Drag to look around, and scroll or pinch to zoom toward the pointer. Double-click or double-tap a charger to glide in to it. Click **Reset View** to return to the front view. **Full Screen** fills the screen with the view, with its labels, popups, summary chip and station list. Press Escape or click **Exit Full Screen** to return. On an iPhone the view fills the browser window instead. Click a station for its details, with **Open Station**. The card has no editing: click **Open Site Layout** to change the layout on the site's Layout tab.

![Site Layout card](https://www.evtivity.com/screenshots/csms/dashboard-site-layout.png)

The card updates live, like the Layout tab. It shows the same live power on the load management links and panel bars, the blinking status lights of faulted stations and the AI insight markers. It also has the summary chip, the station list and the driver avatars over charging cars with their session details (see [Layout](https://www.evtivity.com/docs/csms/site-layout)). Day replay is on the Layout tab only.

Pick the site in the list at the top of the card. Your choice is saved with your dashboard layout and follows you to every browser. Until you pick one, the card shows the first of your sites that has stations. When the site you picked is deleted or you lose access to it, the card shows that site instead and says so. The list shows only the sites you can access.

The card needs the `sites:read` permission. Like the other panels, you can move or hide it in [customize mode](https://www.evtivity.com/docs/csms/dashboard-customize). The 3D view renders only while the card is on screen and the browser tab shows. When the browser cannot show 3D (WebGL is not available), the card shows a note and the **Open Site Layout** link.
