Generated from https://www.evtivity.com/docs/csms/ai-insights-reservations. Do not edit.

# Reservation Insights

The insights about reservations that went wrong, and which of them need the AI.

Reservation insights describe a reservation that went wrong. They exist only while two switches are on. Reservations must be on in **Settings > Integrations & Features > Reservation**. **Reservation insights** must be on in **Settings > AI > Automatic Insights**. While reservations are off, EVtivity creates no reservation insights and hides the stored ones and **Explain** on the reservation page. They show again when you turn reservations back on.

![Reservation detail with its insight](https://www.evtivity.com/screenshots/csms/reservation-insight.png)

| Insight | Known cause (rule, no tokens) | Analyzed by the AI |
|---------|-------------------------------|--------------------|
| **Reservation rejected** | The EVSE was occupied or in use, or the station was offline or faulted at activation | The station rejected it for another reason, or did not answer |
| **Reservation no-show** | Always | Never |
| **Reservation cancel failed** | The station was offline | The station rejected the cancellation or did not answer |
| **Reservation fee failed** | The payment was declined, or the driver has no payment method | The payment provider failed |
| **Station faulted while reserved** | Never | Always, with the station's data |

Some expired reservations are not a no-show and start no insight: one that never reached the station, one whose EVSE another driver used, and an operator hold without a driver.

The reservation's insights are on the **AI Insights** tab of the reservation page. Reservation insights do not show on the station page. Suggested fixes include **Check the reserved EVSE's status**, **Cancel the reservation on the station again**, and **Review the reservation fee payment**.

The header of the reservation page also has [Explain](https://www.evtivity.com/docs/csms/ai-assistant-explain) when the reservation expired or its fee failed. It also shows when the reservation was cancelled because of the station (rejected, not answered, or unavailable during the hold). Like every Explain button, it needs the assistant turned on and the `aiAssistant:write` permission. Explain on a reservation also needs the `reservations:read` permission.
