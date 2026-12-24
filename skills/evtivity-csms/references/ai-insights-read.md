Generated from https://www.evtivity.com/docs/csms/ai-insights-read. Do not edit.

# Insight Card and Statuses

Every part of an insight card and what each insight status means.

An insight card looks the same on every page. This page lists its parts and the statuses an insight can have.

## Read an Insight

An insight card is labeled **Automatic Insight**. From top to bottom it shows:

- The insight type, badges such as **Known cause**, **Out of date**, or **High confidence**, and how long ago the insight was created.
- A headline that says what happened and where, the same as on the dashboard card, such as **CS-1616 is faulted**.
- A short summary written by the AI.
- **Likely cause**: one of Connectivity, Power supply, Hardware, Firmware, Configuration, Token, Payment, Tariff, Vehicle, Backend, or Unknown.
- **Suggested Fix**: the steps to take, from a fixed list, such as **Check the station's network connection**, **Reboot the station**, or **Review the token status**. The steps are plain text. When the insight carries an action, the action comes last in this section, with **Reject** and **Confirm** (see [Insight Actions](https://www.evtivity.com/docs/csms/ai-insight-confirm)).
- A footer with **Show original**, how many users found the insight helpful, and the buttons to act on it (see [Act on an Insight](https://www.evtivity.com/docs/csms/ai-insight-actions#act-on-an-insight)).

While an insight is analyzed, the card shows a placeholder of the same shape. An insight that is out of date, was not analyzed, or whose analysis did not finish shows one line with the reason and **Regenerate**.

The likely cause, confidence, and fixes appear in your CSMS language. The summary is written once in the summary language set in Settings (English by default). When you open an insight in another language, EVtivity translates the summary once and keeps the translation for everyone who reads that language. Until it is ready, the card shows the original with **Translating…** next to it, and the translation replaces it in place when it arrives, with no reload. When no translation can be made (no provider or a used-up budget), the card shows **No translation is available. The original is shown.** Click **Show original** to read the summary in its original language.

The summary is shown as plain text. Links and formatting in it are not rendered.

An insight that no longer matches the data shows **Out of date**. When the problem clears, EVtivity marks the insight **Resolved**.

![Insight on a refused authorization](https://www.evtivity.com/screenshots/csms/ai-insight-authorization-refused.png)

## Statuses

Every insight has one status. It also covers the action the insight carries, if any. The AI Insights list, its **Status** filter, the dashboard card, and the **AI Insights** tabs all show this status.

| Status | Meaning |
|--------|---------|
| Open | The problem needs attention |
| Pending | The insight's action waits for a decision |
| Done | The action was confirmed and ran |
| Rejected | The action was rejected |
| Resolved | The condition cleared on its own: the station came back online or is no longer faulted, or every station of a site incident recovered. A station faulted while reserved resolves when the station is online and no longer faulted, and a reservation fee failure resolves when the fee is captured later. A refused authorization resolves when its cause is gone: the session the RFID card already runs ends, a blocked, expired or unknown RFID card becomes usable, or the same RFID card is accepted later at that station. A stuck session resolves when the session is no longer active, and its offline advice also when the station is back online or the session gets an action. A station alert resolves when the station reports it cleared. Other one-off insights close as expired after **Close one-off insights after (days)**. An action whose condition no longer held when someone confirmed it also resolves its insight |
| Dismissed | A user with the `aiInsights:write` permission dismissed it |
| Expired | Nobody decided on the action before it expired, or a one-off insight (a failed session, a reservation problem, a tariff anomaly, an RFID card refused with no cause the CSMS can watch) stayed open longer than **Close one-off insights after (days)** |

Done, Rejected, Resolved, Dismissed, and Expired are final. A later event does not change them.

The dashboard card shows Open and Pending insights. Station, session, reservation, and site pages list every insight about the record on their **AI Insights** tab.

While EVtivity analyzes an insight, the card shows **Analyzing**. An insight that was not analyzed shows the reason, such as **Resolved before the analysis**, **Analyzed recently** or the daily limit of the site. Other reasons are a site or station outside the AI insights scope, insights turned off in Settings, or a used-up AI budget. When the AI provider fails three times in a row, the card shows **The analysis did not finish.** An insight replaced by **Regenerate**, or merged into a site incident or a group of failed sessions, no longer appears in the list.

**Out of date** is not a status: it marks an insight whose record changed after the analysis. Click **Regenerate** for a current one.
