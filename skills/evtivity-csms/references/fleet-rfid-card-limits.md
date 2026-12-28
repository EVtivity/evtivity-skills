Generated from https://www.evtivity.com/docs/csms/fleet-rfid-card-limits. Do not edit.

# Fleet RFID Card Limits

The spending, session, energy and location limits of a fleet RFID card.

## Monthly Limit

**Monthly Limit** in the add and edit dialogs sets the most an RFID card may cost in one calendar month, in the company currency. Leave it empty for no limit. The **This Month** column shows what the RFID card has spent this month, against its limit when it has one. The limit counts every session of the RFID card, whoever charges with it: the member it is given to, or no member. A running session counts at its cost so far. Charging at roaming partners does not count.

- An RFID card is refused at the station when too little of its limit is left for the session fee and the first kWh. It works again in the next month, or after you raise the limit.
- Running sessions stop when almost nothing of the limit is left, and they are billed at most up to the limit. The station screen shows the **RFID Card Monthly Limit Reached** message. See [How Fleet Money Limits Work](https://www.evtivity.com/docs/csms/fleet-money-limits).
- A changed limit applies at once, also to the sessions the RFID card runs.
- The member gets a notice when a used up limit refuses an RFID card given to them, or stops its session. The notice "This RFID card reached its monthly spending limit" goes out by email, SMS or push. It goes out once per RFID card and month, and again after the limit is changed and reached. An RFID card with no member notifies nobody: only the station screen shows it. Drivers can turn the notice off with their other RFID card notifications.
- The month starts at midnight in the company time zone. An ended session counts in the month it ended in, a running session in the current month.
- An RFID card moved out of its fleet loses its limit. Only an RFID card of a fleet has one.

## RFID Card Usage Limits

The add and edit dialogs also set three usage limits per RFID card. Leave **Daily Session Limit** or **Monthly Energy Limit (kWh)** empty for no limit. Leave **Sessions at Once Limit** empty to use the company setting, **Sessions at Once per RFID Card** in [Settings](https://www.evtivity.com/docs/csms/settings-integrations#rfid-cards) (default 1).

| Field | Values | What it limits |
|---|---|---|
| **Daily Session Limit** | 1 to 1,000 | Sessions the RFID card may start in one calendar day |
| **Sessions at Once Limit** | 1 to 100 | Sessions the RFID card may run at the same time |
| **Monthly Energy Limit (kWh)** | 1 to 1,000,000 | Energy the RFID card may charge in one calendar month |

Each limit counts every session of the RFID card, whoever charges with it. Charging at roaming partners does not count. A start past a limit is refused (see [How a Limit Refuses a Start](https://www.evtivity.com/docs/csms/fleet-usage-limits#how-a-limit-refuses-a-start)). A session stops when the month's energy of the RFID card reaches its energy limit, and it is billed up to the stop. An RFID card moved out of its fleet loses its daily and energy limits and keeps its sessions at once value.

## Where an RFID Card Charges

**Where This RFID Card Charges** in the add and edit dialogs decides where the RFID card may start charging on your network:

| Option | The RFID card charges at |
|---|---|
| **Whole Network** (default) | Every station |
| **This Fleet's Stations** | The stations on the fleet's **Stations** tab. While the fleet has no stations at a site, the RFID card cannot charge anywhere. |
| **Chosen Sites** | The stations of the sites you add, at least 1 and up to 100. Search for a site to add it, and remove a site with the remove button next to its name |

A start at any other station is refused: OCPP 2.1 stations get `NotAtThisLocation`, OCPP 1.6 stations get `Blocked`. The local authorization list of such a station lists the RFID card as blocked. A session that still starts there, for example while the station is offline, is stopped right after it begins. It ends faulted, costs nothing and shows the **RFID Card Not Allowed Here** station message, which you edit with the station messages in [Settings](https://www.evtivity.com/docs/csms/settings-station-messages).

A fleet user picks only sites that hold the fleet's stations. The **Charges At** column of the **RFID Cards** tab shows each RFID card's choice. An RFID card moved out of its fleet charges on the whole network again.

A member who starts charging in the portal or the mobile app, billed to the fleet account, follows the choice of their own fleet RFID cards of that fleet:

- A usable RFID card (active, not expired) set to **Whole Network** lets the member start anywhere.
- Otherwise the member may start where any of their usable RFID cards may charge.
- When none of their RFID cards is usable, the member may start only where every RFID card may charge.
- A member without a fleet RFID card of the fleet may start anywhere.

The portal and the mobile app refuse a start elsewhere with `FLEET_CHARGE_SCOPE_NOT_ALLOWED`.
