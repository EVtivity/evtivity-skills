Generated from https://www.evtivity.com/docs/csms/fleet-rfid-cards. Do not edit.

# Fleet RFID Cards

Add, assign, limit and block the RFID cards of a fleet.

At the end the fleet owns the RFID card, and its sessions are billed to the fleet.

The **RFID Cards** tab lists the RFID cards the fleet owns, with the RFID card value, type, label, member, and status. It needs the `fleetCards:read` permission, and changes need `fleetCards:write`. Operators and the fleet's [fleet users](https://www.evtivity.com/docs/csms/fleet-users) use the same tab.

## Before You Start

- You have the `fleetCards:write` permission.
- **Enable Fleet** and the charge on account of the fleet are on. Otherwise stations refuse the RFID card.

## Add an RFID Card

1. Open the fleet and select the **RFID Cards** tab.
2. Click **Add RFID Card**.
3. Enter the value and type of the RFID card, and optionally a label and a member.
4. Click **Add RFID Card** to confirm.

![RFID Cards tab of a fleet with the type, label, member and status of each RFID card](https://www.evtivity.com/screenshots/csms/fleet-cards-tab.png)

## Actions on the Tab

- **Add RFID Card** - enter the RFID card value and type, an optional label, and an optional member. A fleet user picks the type from two choices: **RFID card or key fob (most RFID cards)**, the default, or **Other RFID card (ISO 15693)**. Operators pick from ISO14443, ISO15693, KeyCode, eMAID and Local, each with a short hint. A number that cannot be added shows a fleet user the same message at the **RFID Card** field, whatever the reason. The message asks to check the number, and then to ask the operator.
- **Edit RFID Card** - change the label, give the RFID card to an active member of the fleet or leave it with no member. Uncheck **Active** to turn the RFID card off. Check **Active** again to turn it on. A session that is running goes on, and the fleet pays for it until it ends. An operator can stop it.
- **Deactivate** - operators only. Deactivates the RFID card for good after a confirmation. The RFID card stops working at every station, cannot be turned on again, and stays in the list as **Deactivated**.

## How Fleet RFID Cards Work

The status shows **Active**, **Turned Off**, or **Deactivated**. A fleet user cannot turn on an RFID card that an operator turned off or deactivated. Such an RFID card shows that an operator turned it off.

Every session of a fleet RFID card charges on account to the RFID card's fleet, whether a member holds the RFID card or not. It never charges the member's saved credit card and never goes on a member invoice. A fleet RFID card charges only while its fleet bills on account; otherwise the station refuses it. While the fleet does not bill on account, the CSMS refuses to add or import an RFID card, or give one to a member and answers `FLEET_CARD_NOT_BILLABLE`. Taking an RFID card back from its member still works. See also [RFID Cards No Member Holds](https://www.evtivity.com/docs/csms/fleet-billing#rfid-cards-no-member-holds). The label belongs to the fleet and stays when the RFID card moves to another member. The member gets a notice when an RFID card is given to them or taken back.

When a member leaves the fleet, is deactivated, or is erased, the fleet takes back the member's fleet RFID cards: they lose their member and are turned off. A fleet user can turn them on again.

The RFID card value and type never change on this tab. Operators move an RFID card into, out of, or between fleets with the **Fleet** field on the Tokens pages (see [Fleet RFID Cards](https://www.evtivity.com/docs/csms/tokens#fleet-rfid-cards)).

Drivers see a fleet RFID card in the portal and the mobile app as managed by the fleet. They cannot rename it, turn it off, or remove it.

## Import RFID Cards

**Import CSV** (with `fleetCards:write`) adds many RFID cards at once. Click **Download Template** for the columns: `idToken`, `tokenType` (`ISO14443` when empty; a fleet user's file takes only `ISO14443` or `ISO15693`), an optional `label`, and an optional `memberEmail` of an active member of the fleet. Only operators give imported RFID cards to members by email: the template a fleet user downloads has no `memberEmail` column. In a fleet user's file, each row with a member email is refused, and the other rows are added. A fleet user gives the RFID cards to members on this tab after the import. A file holds at most 2,000 RFID cards and 512 KB. Each row is checked like a single RFID card; the result lists the RFID cards added and each refused row with its line, field, and reason. A refused row adds nothing.

## Roaming and History

Fleet RFID cards never charge on roaming partner networks. Partners get every fleet RFID card as not valid, whether a member holds it or not. An RFID card moved out of its fleet is listed to them as valid again.

**History** on an RFID card's row lists the RFID card's changes while it belonged to the fleet: added, given to a member or taken back, renamed, limits changed, turned off and on, and deactivated, each with its date and who made it. A changed limit shows its name and its new value, for example "Monthly Limit set to 150.00". A fleet user sees the names of the fleet's own fleet users; every other person shows as **Operator**. RFID card values, earlier values, and notes never show.

A fleet without RFID cards shows how to start, with **Import CSV** and **Add RFID Card** in the empty list.

## In This Section

- [Fleet RFID Card Limits](https://www.evtivity.com/docs/csms/fleet-rfid-card-limits): The spending, session, energy and location limits of a fleet RFID card.

## Next Steps

- [Fleet RFID Card Limits](https://www.evtivity.com/docs/csms/fleet-rfid-card-limits)
- [Charge on Account](https://www.evtivity.com/docs/csms/fleet-billing)
- [Fleet Users](https://www.evtivity.com/docs/csms/fleet-users)
