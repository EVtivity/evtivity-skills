Generated from https://www.evtivity.com/docs/csms/tokens. Do not edit.

# Tokens

Manage driver authentication tokens including RFID cards and app-based tokens.

Tokens are authentication credentials that identify drivers when they start a charging session. A driver can have multiple tokens. The CSMS validates tokens during the OCPP Authorize flow before allowing a session to begin.

The Tokens page needs the `tokens:read` permission. Adding, editing, importing, and deactivating tokens need `tokens:write`. Driver names and email addresses on tokens show only with `drivers:read`. Linking a token to a driver, or changing the value or type of a token linked to a driver, also needs `drivers:write`.

![Tokens page with the type, label, driver and status of each token](https://www.evtivity.com/screenshots/csms/tokens-list.png)

The page address keeps the search, the filters and the sort order of the list. A reload, the browser Back button and a shared link open the same list.

## In This Section

- [Create, Import and Delete Tokens](https://www.evtivity.com/docs/csms/token-create): Add an RFID card or another token, import many from a CSV file, and delete a token.
- [Token Page and Statuses](https://www.evtivity.com/docs/csms/token-page): The tabs of the token page, the token statuses, and the notices drivers get.
- [Sessions at Once](https://www.evtivity.com/docs/csms/token-sessions-at-once): How many vehicles one RFID card can charge at the same time, and where to change it.
- [How a Token Is Authorized](https://www.evtivity.com/docs/csms/token-authorization): What the CSMS checks when a driver taps an RFID card, and where every attempt is logged.
- [Prepaid RFID Cards](https://www.evtivity.com/docs/csms/token-prepaid): Give an RFID card a balance that pays for its sessions.

## Token Types

The token type is the OCPP 2.1 IdToken type. Every form offers the same list.

| Type | Description |
|------|-------------|
| ISO14443 | UID of an RFID card or key fob. Most RFID cards use this type. |
| ISO15693 | UID of an ISO 15693 RFID card. |
| KeyCode | A code the driver enters at the station, such as a PIN. |
| eMAID | Plug and Charge contract identifier (ISO 15118). |
| EVCCID | Identifier of the vehicle's charging controller (ISO 15118). |
| MacAddress | MAC address of the vehicle. |
| VIN | Vehicle identification number. |
| Central | An identifier the CSMS issues, for example for app starts. |
| Local | An identifier the station creates. |
| DirectPayment | A payment terminal reference. |
| NoAuthorization | A marker for charging without authorization. |

Drivers who add an RFID card in the portal choose from ISO14443 and ISO15693. An RFID card added in the mobile app gets the type ISO14443. A driver adds the vehicle ids EVCCID, MacAddress and VIN to a vehicle on the Vehicles page instead. Operators can add a token of every type.

## Fleet RFID Cards

A token can belong to a fleet. Pick the **Fleet** when you create a token, or on the **Details** tab with **Edit**. The field shows while **Enable Fleet** is on and you can read fleets. The Tokens list and the token list of a driver show a **Fleet** column linked to the fleet.

A fleet RFID card with a driver must be given to an active member of that fleet. Every session of a fleet RFID card charges on account to the RFID card's fleet, and only while that fleet bills on account; otherwise the station refuses the RFID card. Setting a token's **Fleet**, and editing or deleting a fleet RFID card, needs the `fleetCards:write` permission as well as `drivers:write`. Without it the **Fleet** field is hidden, and a fleet RFID card shows no **Edit** or **Delete**. The fleet manages its RFID cards on its **RFID Cards** tab. See [RFID Cards](https://www.evtivity.com/docs/csms/fleet-rfid-cards).

Drivers cannot change a fleet RFID card. A fleet RFID card keeps its label when it moves to another member.

## Local Authorization List

Tokens can be pushed to a station's local authorization list for offline validation. This allows stations to authorize drivers even when the OCPP connection to the CSMS is down. A change to a token on a list (activation, deactivation, a new value, type or expiry, or deletion) marks the list as changed. The next push sends each token as it is then: Accepted, Blocked or Expired. Prepaid RFID cards never go on a local list: a station checks their balance online. Manage local auth lists from the station's **Local Auth List** tab. See [Stations](https://www.evtivity.com/docs/csms/stations) for details.

![Station Local Auth List tab](https://www.evtivity.com/screenshots/csms/station-local-auth-tab.png)

## Next Steps

- [Create, Import and Delete Tokens](https://www.evtivity.com/docs/csms/token-create)
- [Using RFID Tokens](https://www.evtivity.com/docs/setup/using-rfid-tokens)
- [Local Auth List](https://www.evtivity.com/docs/csms/local-auth-list)
