Generated from https://www.evtivity.com/docs/csms/smart-charging-needs. Do not edit.

# Charging Needs and Monitors

What EVs ask for over ISO 15118, how the CSMS answers, and the variable monitors of a station.

The **Charging Needs and Monitors** tab is on the station detail page of an OCPP 2.0.1 or 2.1 station. It shows what EVs ask for over ISO 15118 and the variable monitors set on the station. OCPP 1.6 stations do not show the tab.

## EV Charging Needs

An EV can send its charging needs during a session. When **Send Profiles from Charging Needs** is on, the CSMS then computes a charging schedule and sends it to the station as a transaction profile for that session. The setting is on the **ISO 15118 Charging Profiles** card on the Smart Charging tab of [Settings](https://www.evtivity.com/docs/csms/settings#smart-charging). When the EV reports no maximum power, the schedule assumes **Default EV Maximum Power (W)** of that card (default 22000 W). The limit is the lowest of what the EV accepts, the connector maximum and the current limit of the tariff. On a station under load management, load management applies the EV limit. With a departure time and an energy amount, it is also capped at the rate that delivers that energy by the departure time. Without an active session, the CSMS sends no schedule and the station uses its default profile.

The **Charging Needs and Monitors** card shows, per EVSE: the energy transfer, control mode, requested energy, departure time and the **CSMS Limit** sent, or **No Profile Sent**. The needs end with the session.

## EV Charging Schedules

The EV answers with the schedule it plans to follow. The CSMS checks it against the schedule it sent: **Within Limits** is accepted. **Exceeds Limits** is rejected, and the CSMS sends its schedule again once so the station renegotiates with the EV. **Not Checked** means the CSMS had no schedule to compare with. A schedule in amperes is not compared with a schedule in watts; the station checks it.

## Variable Monitors

A variable monitor makes the station report an event when a device model variable crosses a threshold, changes by a delta, or on a period.

1. Click **Add Monitor** (the station must be online).
2. Enter the **Component** and **Variable** (for example `EVSE` and `Power`), the **Monitor Type**, the **Value** and the **Severity** (0 to 9).
3. Click **Create**.

![Add Monitor dialog with the component, variable, monitor type, value and severity](https://www.evtivity.com/screenshots/csms/station-add-monitor.png)

The CSMS sends the monitor to the station and stores its answer: Active with the station's **Monitor ID**, or Error with the reason. Delta and periodic monitors need a value above 0. **Clear Monitor** removes an active monitor from the station first; the station must be online, and a monitor the station refuses to clear stays Active. Adding and clearing monitors needs `stations:write` and `settings.stationConfig:write`.
