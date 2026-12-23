Generated from https://www.evtivity.com/docs/csms/fleet-rfid-cards. Do not edit.

# Fleet RFID Cards

Add, assign, limit and block the RFID cards of a fleet.

The **RFID Cards** tab lists the RFID cards the fleet owns, with the card value, type, label, member, and status. It needs the `fleetCards:read` permission, and changes need `fleetCards:write`. Operators and the fleet's [fleet users](https://www.evtivity.com/docs/csms/fleet-users) use the same tab.

- **Add RFID Card** - enter the card value and type, an optional label, and an optional member. A fleet user picks the type from two choices: **RFID card or key fob (most cards)**, the default, or **Other RFID card (ISO 15693)**. Operators pick from ISO14443, ISO15693, KeyCode, eMAID and Local, each with a short hint. A value that cannot be added answers a fleet user "This RFID card value cannot be added", whatever the reason.
- **Edit RFID Card** - change the label, give the card to an active member of the fleet or leave it with no member, and uncheck **Active** to turn the card off. Check **Active** again to turn it on.
- **Deactivate** - operators only. Deactivates the card for good after a confirmation. The card stops working at every station, cannot be turned on again, and stays in the list as **Deactivated**.

The status shows **Active**, **Turned Off**, or **Deactivated**. A fleet user cannot turn on a card that an operator turned off or deactivated. Such a card shows that an operator turned it off.

Every session of a fleet RFID card charges on account to the card's fleet, whether a member holds the card or not. It never charges the member's saved credit card and never goes on a member invoice. A fleet RFID card charges only while its fleet bills on account; otherwise the station refuses it. While the fleet does not bill on account, the CSMS refuses to add or import an RFID card, or give one to a member and answers `FLEET_CARD_NOT_BILLABLE`. Taking a card back from its member still works. See also [RFID Cards No Member Holds](https://www.evtivity.com/docs/csms/fleet-billing#rfid-cards-no-member-holds). The label belongs to the fleet and stays when the card moves to another member. The member gets a notice when a card is given to them or taken back.

When a member leaves the fleet, is deactivated, or is erased, the fleet takes back the member's fleet RFID cards: they lose their member and are turned off. A fleet user can turn them on again.

The card value and type never change on this tab. Operators move a card into, out of, or between fleets with the **Fleet** field on the Tokens pages (see [Fleet RFID Cards](https://www.evtivity.com/docs/csms/tokens#fleet-rfid-cards)).

Drivers see a fleet card in the portal and the mobile app as managed by the fleet. They cannot rename it, turn it off, or remove it.

**Import CSV** (with `fleetCards:write`) adds many cards at once. Click **Download Template** for the columns: `idToken`, `tokenType` (`ISO14443` when empty; a fleet user's file takes only `ISO14443` or `ISO15693`), an optional `label`, and an optional `memberEmail` of an active member of the fleet. Only operators give imported cards to members by email: the template a fleet user downloads has no `memberEmail` column, and a fleet user's file that holds one is refused whole. A fleet user gives the cards to members on this tab after the import. A file holds at most 2,000 cards and 512 KB. Each row is checked like a single card; the result lists the cards added and each refused row with its line, field, and reason. A refused row adds nothing.

Fleet RFID cards never charge on roaming partner networks. Partners get every fleet RFID card as not valid, whether a member holds it or not. A card moved out of its fleet is listed to them as valid again.

**History** on a card's row lists the card's changes while it belonged to the fleet: added, given to a member or taken back, renamed, monthly limit changed, turned off and on, and deactivated, each with its date and who made it. A fleet user sees the names of the fleet's own fleet users; every other person shows as **Operator**. Card values, earlier values, and notes never show.

A fleet without RFID cards shows how to start, with **Import CSV** and **Add RFID Card** in the empty list.

## Monthly Limit

**Monthly Limit** in the add and edit dialogs sets the most a card may cost in one calendar month, in the company currency. Leave it empty for no limit. The **This Month** column shows what the card has spent this month, against its limit when it has one. The limit counts every session of the card, whoever charges with it: the member it is given to, or no member. A running session counts at the cost reserved for it.

- A card that has spent its limit is refused at the station until the next month.
- A session's cost ceiling is never more than what the card has left. An OCPP 2.1 station gets it as the cost limit of the transaction. An OCPP 1.6 session is stopped by the CSMS when its cost reaches it, and the station screen shows the **Card Monthly Limit Reached** message.
- When the limit refuses a card given to a member, or stops its session, the member gets the notice "This RFID card reached its monthly spending limit" by email, SMS or push, once per card and month (again after the limit is changed and reached). A card with no member notifies nobody: only the station screen shows it. Drivers can turn the notice off with their other RFID card notifications.
- The month starts at midnight in the company time zone.
- A card moved out of its fleet loses its limit. Only a card of a fleet has one.

## Card Usage Limits

The add and edit dialogs also set three usage limits per card. Leave **Daily Session Limit** or **Monthly Energy Limit (kWh)** empty for no limit. Leave **Sessions at Once Limit** empty to use the company setting, **Sessions at Once per RFID Card** in [Settings](https://www.evtivity.com/docs/csms/settings-integrations#rfid-cards) (default 1).

| Field | Values | What it limits |
|---|---|---|
| **Daily Session Limit** | 1 to 1,000 | Sessions the card may start in one calendar day |
| **Sessions at Once Limit** | 1 to 100 | Sessions the card may run at the same time |
| **Monthly Energy Limit (kWh)** | 1 to 1,000,000 | Energy the card may charge in one calendar month |

Each limit counts every session of the card, whoever charges with it. A start past a limit is refused (see [How a Limit Refuses a Start](https://www.evtivity.com/docs/csms/fleet-limits#how-a-limit-refuses-a-start)). A session stops when the month's energy of the card reaches its energy limit, and it is billed up to the stop. A card moved out of its fleet loses its daily and energy limits and keeps its sessions at once value.

## Where an RFID Card Charges

**Where This RFID Card Charges** in the add and edit dialogs decides where the card may start charging on your network:

| Option | The card charges at |
|---|---|
| **Whole Network** (default) | Every station |
| **This Fleet's Stations** | The stations on the fleet's **Stations** tab |
| **Chosen Sites** | The stations of the sites you add, at least 1 and up to 100. Search for a site to add it, and remove a site with the remove button next to its name |

A start at any other station is refused: OCPP 2.1 stations get `NotAtThisLocation`, OCPP 1.6 stations get `Blocked`. The local authorization list of such a station lists the card as blocked. A session that still starts there, for example while the station is offline, is stopped right after it begins. It ends faulted, costs nothing and shows the **RFID Card Not Allowed Here** station message, which you edit with the station messages in [Settings](https://www.evtivity.com/docs/csms/settings-integrations#messages).

A fleet user picks only sites that hold the fleet's stations. The **Charges At** column of the **RFID Cards** tab shows each card's choice. A card moved out of its fleet charges on the whole network again.

A member who starts charging in the portal or the mobile app, billed to the fleet account, follows the choice of their own fleet RFID cards of that fleet:

- A usable card (active, not expired) set to **Whole Network** lets the member start anywhere.
- Otherwise the member may start where any of their usable cards may charge.
- When none of their cards is usable, the member may start only where every card may charge.
- A member without a fleet RFID card of the fleet may start anywhere.

The portal and the mobile app refuse a start elsewhere with `FLEET_CHARGE_SCOPE_NOT_ALLOWED`.
