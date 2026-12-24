Generated from https://www.evtivity.com/docs/csms/ai-insights-list. Do not edit.

# Where to Find Insights

The pages that show insights, the AI Insights list with its filters, and the insight page.

Every insight is in the AI Insights list. The pages of the record it is about show it too.

## Where Insights Appear

- **Station, session, reservation, and site pages**: the **AI Insights** tab (see [AI Insights Tab](#ai-insights-tab)).
- **Support case detail**: up to three insights about the case's station and linked sessions. Support AI drafts also read these insights.
- **Authorize log** (on the token, driver, and station pages): an AI column on refused attempts. Click it to open the insight, or to [Explain](https://www.evtivity.com/docs/csms/ai-assistant-explain) the attempt when it has none.
- **Dashboard**: the **Active Insights** card, below the stat cards (see below).
- **AI Insights**: the list of all insights (see [AI Insights List](#ai-insights-list)).

### AI Insights Tab

Station, session, reservation, and site pages have an **AI Insights** tab. It lists every insight about the record, newest first, with the columns **Insight**, **Status**, **Root Cause**, and **Created**. Click a row to open the insight page. The station tab lists the insights of the station and of its sessions. Reservation insights show only on the reservation page.

A light bulb button floats above the assistant button in the bottom right corner of these pages. Click it to open the **AI Insights** tab. It shows while the record has an open or pending insight, or one resolved within the last day. It is green and pulses while an insight is open, and pulses amber while an action waits for a decision. When more than one insight is open or pending, it shows the number.

The tab and the button need the `aiInsights:read` permission and show only while AI Insights are on. On the reservation page, they show only while reservations are on.

### Active Insights Card

![Active Insights Card](https://www.evtivity.com/screenshots/csms/ai-insights-dashboard.png)

The **Active Insights** card shows below the stat cards of the dashboard, full width. It shows one card per open or pending insight in a row that scrolls sideways: three cards in view on wide screens, two on medium screens, and one on phones. Dots below the row show the scroll position. Click a dot to scroll to it. Each card shows:

- A headline that says what happened and where, such as **3 stations offline at Convention Center** or **CS-1616 is faulted**.
- The status, **Open** or **Pending**. **Pending** marks an insight whose action waits for a decision.
- The root cause, how many stations or sessions are affected, the site, and how long ago it happened.
- A confidence badge, such as **High confidence**.
- The first suggested fix.

The cards hold no AI-written text. Site incidents come first, then the most severe and newest insights. Insights of the same type and root cause at one site collapse into one card with **+N similar**. Click a card to open the insight page.

The card shows only while AI Insights are on, with **No open insights** when none are open. AI Insights are on while **Turn on system-initiated AI** is on and at least one insight type or background worker job is on. When AI Insights are off, the dashboard shows no insights, even ones that are still open. Click **View All** to open the AI Insights list.

## AI Insights List

![AI Insights List](https://www.evtivity.com/screenshots/csms/ai-insights.png)

Open the AI Insights list from **AI Insights** in the navigation. The entry shows while AI Insights are on, with the number of insight actions that wait for a decision. The list, `/ai/insights`, shows every insight of your sites, newest first. Filter by **Status**, **Type**, **Root Cause**, **Feedback**, and **Site**. Select **Pending** in the **Status** filter to see the insights whose action waits for a decision. The **Feedback** filter shows **Any feedback**, **Marked wrong**, or **Marked helpful**: the insights at least one user marked that way. The table has these columns: **Insight**, **Status**, **Root Cause**, **Confidence**, **Station**, **Site**, and **Created**.

Click a row to open the insight page, `/ai/insights/<id>`. **Prev** and **Next** in the header move to the neighboring insight of the list. It shows:

- The insight card, with its actions (see [Act on an Insight](https://www.evtivity.com/docs/csms/ai-insight-actions#act-on-an-insight)) and the suggested action, if any (see [Insight Actions](https://www.evtivity.com/docs/csms/ai-insight-confirm)).
- **Details**: the type, station, session, and site, the site incident the insight is part of, when it was created, resolved, or dismissed, and the reason it was skipped. For an insight with an action, also the **Worker job**, when the action **Expires**, who **Decided** it and when, and when it ran (**Ran at**).
- **Marked Wrong**: shown when users marked the insight wrong. Each wrong vote with who gave it, when, and the note as plain text, or **No note**. A user your site access does not let you see shows as **Another user**.
- **History**: every change to the insight and to its action.

The **Details** card has an **AI Insights** row to stop insights where they come from:

- **Suppress for This Station** shows when the insight has a station. It needs the `stations:write` permission.
- **Suppress for This Site** shows when the insight has a site, directly or through its station. It needs the `sites:write` permission.

Each button opens the suppress dialog. Enter a reason and an optional end date, and confirm. A toast confirms the change, and the insight shows as dismissed. When the station or site is already suppressed, the row shows its state instead of the button: **Station suppressed until** and the date, **Station suppressed until resumed**, **Station suppressed with its site**, **Site suppressed until** and the date, or **Site suppressed until resumed**. See [Stations](https://www.evtivity.com/docs/csms/station-page#details) and [Sites](https://www.evtivity.com/docs/csms/site-page#details).

![Suppress shortcuts on an insight](https://www.evtivity.com/screenshots/csms/ai-insight-suppress-shortcuts.png)

Each record an insight names links to its page: the station (OCPP ID), session, site (name), reservation (`#` and the reservation ID), driver (name, else email), and token. The **Details** card links every record, and the **Station** and **Site** columns of the list and of the station and site **AI Insights** tabs link theirs. Without the read permission for a record, it shows as plain text with its ID. The permissions are `stations:read`, `sessions:read`, `sites:read`, `reservations:read`, and `drivers:read` for drivers and tokens. A record that no longer exists shows the same way.

Both pages need the `aiInsights:read` permission.

## History

- **AI Insights list**: open it with **View All** on the dashboard card, or at `/ai/insights`. Use the **Status** filter to see open, pending, done, rejected, resolved, dismissed, or expired insights, or **All statuses**.
- **Insight page**: the **History** section lists who dismissed or regenerated the insight, who set, changed, or removed a vote, who confirmed or rejected its action, how the action ended, and when.
- **Audit**: filter the Audit page by the **Automatic Insight** type, or by **AI insight action** for the decisions on insight actions.

You see only the insights of your sites.
