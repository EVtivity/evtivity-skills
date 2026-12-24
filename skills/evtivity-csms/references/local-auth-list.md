Generated from https://www.evtivity.com/docs/csms/local-auth-list. Do not edit.

# Local Auth List

Manage offline authorization tokens stored on each charging station.

A local authorization list holds the RFID cards a station accepts while it is offline. The lists manage which driver tokens are stored on each station for offline authorization. When a station loses connectivity, it can still authorize drivers using its local list. Access this feature from the **Local Auth List** tab on the Station Detail page.

A Local Controller has the same **Local Auth List** tab on its page. See [Local Auth List of the Controller](https://www.evtivity.com/docs/csms/local-controller-manage#local-auth-list-of-the-controller).

## Before You Start

- You have the `stations:write` permission.
- The tokens exist in the CSMS and are active.
- The station supports a local authorization list.

Viewing the list needs `stations:read` and `tokens:read`, because the list shows RFID card values. Adding, removing and pushing entries needs `stations:write`.

## Set Up the List

1. **Add Tokens**

   The operator adds tokens from the system to a station's local auth list. This only changes the database: no OCPP command is sent to the station. Only active tokens that are not prepaid RFID cards can be added. A station checks the balance of a prepaid RFID card online, so prepaid RFID cards never go on a local list. RFID cards of the simulator test driver cannot be added either.

2. **Remove Tokens**

   The operator removes tokens from the list as needed. This is also database-only.

3. **Push to Station**

   When the list is ready, click **Push to Station**. The CSMS first asks the station which list version it holds. When that is the version the station last accepted, the CSMS sends only the changes (`SendLocalList` with the type Differential). Otherwise it sends the whole list (type Full).

The CSMS is the source of truth. After an accepted push, the station holds the same list as the CSMS.

![Local Auth List tab with the tokens and the Push to Station button](https://www.evtivity.com/screenshots/csms/station-local-auth-tab.png)

## UI Elements

The Local Auth List tab shows:

- **Version info** - CSMS version, station version, and last sync timestamp
- **Unpushed changes banner** - Warning when the local list has changes not yet pushed to the station
- **Token table** - All tokens in the list with their status and push state
- **Add tokens dialog** - Search and add tokens from the system

## Pre-Push Reconciliation

Before pushing the list to a station, the system brings every entry in line with its token:

| Check | Action |
|-------|--------|
| Orphaned entries | Tokens whose backing record has been deleted are removed from the list |
| Prepaid RFID cards | Entries of tokens that are now prepaid RFID cards are removed from the list |
| Deactivated tokens | Tokens that are deactivated, or whose driver is deactivated, are pushed as `Blocked` so the station actively rejects them |
| Expired tokens | Tokens past their expiry are pushed as `Expired`; an active token carries its expiry to the station |
| Changed tokens | Each entry takes the token's current value and type, and a reactivated token is pushed as `Accepted` again |

The sync time moves only when the station accepts the list, so a rejected or failed push keeps the unpushed changes banner. A change to a token on a list, such as deactivation, a new value or expiry, deletion, or switching it to prepaid, shows the banner.

## Protocol Compatibility

This feature works with OCPP 1.6, 2.0.1 and 2.1 stations. The CSMS handles command translation between protocol versions automatically.

## Next Steps

- [Tokens](https://www.evtivity.com/docs/csms/tokens) to add or deactivate an RFID card
- [Station Page](https://www.evtivity.com/docs/csms/station-page) to see refused RFID cards in the Authorize Log
- [Error codes for sites and stations](https://www.evtivity.com/api-reference/error-codes#sites-stations)
