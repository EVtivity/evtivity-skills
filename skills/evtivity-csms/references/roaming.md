Generated from https://www.evtivity.com/docs/csms/roaming. Do not edit.

# Roaming

Connect your charging network to roaming partners using OCPI 2.2.1 and 2.3.0 for cross-network EV charging.

## Overview

Roaming enables interoperability between charging networks using the Open Charge Point Interface (OCPI) protocol. EVtivity supports both OCPI 2.2.1 and 2.3.0 and can act as a CPO (Charge Point Operator) serving your stations to partner networks, or as an eMSP (e-Mobility Service Provider) accepting partner tokens for authorization.

The OCPI server runs as a standalone service on port 7104, separate from the main API, because OCPI uses token-based authentication rather than JWT.

## Partner Registration

### Register a New Partner

1. Navigate to **Roaming > Partners**.
2. Click **Create Partner**.
3. Enter partner details: name, country code, party ID, and optionally the versions URL and partner registration token. Click **Create**.
4. The system generates a registration token. Share this token with your partner.

![Roaming partners](https://www.evtivity.com/screenshots/csms/roaming-partners.png)

### Complete Registration

Registration uses the OCPI credentials handshake:

1. Your partner calls your OCPI versions endpoint with the registration token.
2. Both systems exchange permanent credentials tokens.
3. Module endpoints are discovered and stored.

You can also start the registration yourself. Enter the partner's **Versions URL** and **Partner Registration Token** when you create the partner. Then open the partner and click **Register**. The button shows only for a partner with a versions URL that is not connected.

### Approve the Partner's Roles

Open the partner, select the roles in the **Approved Roles** card and click **Save**. The CSMS acts on no role until you approve it, so a connected partner without approved roles cannot use any OCPI module. Approve **EMSP** for a partner whose drivers charge at your stations, and **CPO** for a partner whose stations your drivers use. **HUB** covers both. **NAP** and **NSP** can read your locations and tariffs only.

### Status and Registration Tokens

A partner gets the status `connected` only through the credentials handshake. A registration token reaches only the OCPI versions and credentials endpoints, and it stops working once the handshake completes. To issue a new one, open the partner and click **New Registration Token**, shown until the partner is connected. Registration tokens issued before stop working.

### Accept Unencoded Tokens

OCPI 2.1.1 and 2.2 partners can send their credentials token without Base64 encoding. Turn on **Accept Unencoded Tokens** when you create the partner, or on the partner detail page, to accept them. Your token is then sent to that partner the same way. It is off by default. Leave it off for OCPI 2.2.1 and 2.3.0 partners.

### Private Network

By default the CSMS sends OCPI requests and command results to a partner only on public addresses. A partner URL that is, or resolves to, a private or internal address is blocked, so a partner cannot use your CSMS to reach your internal network.

Select **Allow private network** when you create the partner, or on the partner detail page, to let requests to that partner reach loopback and private addresses. Use it for private peering on your own network or for a local OCPI simulator. Cloud metadata and other link-local addresses stay blocked. Changes are recorded in the partner history.

### Partner Status

| Status | Description |
|--------|-------------|
| Pending | Partner created, awaiting registration |
| Connected | Registration complete, actively exchanging data |
| Suspended | Partner suspended, no data exchange |
| Disconnected | Partner disconnected or credentials revoked |

Pending, suspended, and disconnected partners cannot use the OCPI modules.

## Location Publishing

Control which sites are visible to roaming partners.

1. Navigate to **Roaming > Locations**.
2. Select the **Published** checkbox for each site you want to share.
3. Optionally restrict visibility to specific partners.

![Roaming locations](https://www.evtivity.com/screenshots/csms/roaming-locations.png)

Published locations include all EVSE and connector details, transformed to OCPI format. Location data updates are pushed to partners automatically when station status changes. When you delete a station or an EVSE, unpublish a site, or remove a partner from its visibility, the partners that saw it receive the affected EVSEs with status `REMOVED`, as OCPI requires (OCPI has no delete). Moving a station to another site does the same at the site it left, and the EVSEs appear at the new site. Pulls also return these EVSEs as `REMOVED` for 90 days.

- EVSEs of an offline station are published with status `UNKNOWN`.
- Stations that are still pending (not yet accepted) are not published.
- Location and tariff IDs accept letters, digits, and `.`, `_`, `~`, and `-`.

### EVSE Identifiers

| Field | Format | Example |
|-------|--------|---------|
| `uid` | The EVSE's internal id: `evs_` plus 12 characters. Unique across your network. | `evs_a1b2c3d4e5f6` |
| `evse_id` | `{stationId}-EVSE-{n}`, where `stationId` is the OCPP station id | `CS-001-EVSE-1` |
| `physical_reference` | The name of the EVSE's [unit](https://www.evtivity.com/docs/csms/station-units), cut to 16 characters. Sent only for an EVSE in a unit. | `Box 3` |
| `coordinates` | The position of the EVSE's unit, when the unit has its own. Other EVSEs send none, and partners use the location coordinates. | `{ "latitude": "47.995910", "longitude": "7.852220" }` |

Partners address an EVSE by its `uid` in commands and in the EVSE and connector endpoints. The EVSE must belong to the location in the request.

Moving an EVSE into a unit, out of it, renaming its unit or changing the unit position updates the EVSE's `last_updated` and pushes the location to partners. The `uid` and `evse_id` stay the same.

## Roaming Sessions

When a roaming partner's driver charges at your station, a roaming session is created.

1. Navigate to **Roaming > Sessions** to view all roaming sessions.
2. Each session shows: partner name, token used, station, status, energy delivered, and **Cost (excl. tax)**.

![Roaming sessions](https://www.evtivity.com/screenshots/csms/roaming-sessions.png)

Partners can also pull the sessions of their drivers at your stations from `GET /ocpi/{version}/cpo/sessions`. Each session is rendered live from the charging session, with its cost split into the net amount and tax. Sessions you received from a partner as eMSP are never served back.

### Authorization Flow

When a driver presents a token that is not found in your local driver database, the system falls back to the OCPI external tokens table. If the token matches a partner-provided token, authorization is granted and a roaming session is created.

## Charge Detail Records (CDRs)

CDRs are immutable billing records. A CDR is generated once for each completed roaming session, about a minute after the session ends, and pushed to the partner whose driver charged when the partner has a CDRs receiver endpoint. A failed push is retried. Partners without a receiver pull CDRs from `GET /ocpi/{version}/cpo/cdrs`. Sessions that end faulted or failed are not billed (OCPI status `INVALID`) and get no CDR.

1. Navigate to **Roaming > CDRs**.
2. View CDR details including location snapshot, energy, duration, and **Cost (excl. tax)**.
3. Check push status to confirm the CDR was delivered to the partner.

### CDR Time, Parking, and Tariffs

- **Charging periods.** Each priced part of the session (the session, or each tariff segment under split billing) gets a period with ENERGY and TIME for its charging time, then PARKING_TIME periods for its time not charging: one for the idle grace period and one for the billed parking. A part without an idle fee gets one PARKING_TIME period. Each period names the tariff it was billed at in `tariff_id`.
- **Time and parking costs.** `total_time_cost` is the time price for the charging time. `total_parking_cost` is the time price for the time not charging plus the idle fee after the idle grace period. They match the TIME and PARKING_TIME volumes and the published prices, and the dimension costs add up to `total_cost`.
- **Billed tariffs.** The CDR embeds the tariffs the session was billed at, from the prices fixed when the session or segment started, not the tariff's current prices. A split session embeds one tariff per distinct price snapshot, under the mapping's OCPI tariff ID with `-2`, `-3` suffixes for the further ones.

Example: a tariff of 0.30 per kWh, 0.02 per minute, and 0.10 per idle minute at a tax rate of `0.19`, with an idle grace period of 5 minutes. A session of 60 minutes delivers 10 kWh and idles for 15 minutes. The CDR shows an energy cost of 3.00 excl. tax, a time cost of 0.90 (45 charging minutes), and a parking cost of 1.30 (15 idle minutes at 0.02 plus 10 billed minutes at 0.10), 5.20 excl. tax and 6.19 incl. tax in total. Its charging periods are TIME 0.75 h, then PARKING_TIME 0.0833 h (grace) and 0.1667 h (billed).

![Roaming CDRs](https://www.evtivity.com/screenshots/csms/roaming-cdrs.png)

### Credit, Reissue, and Retry Push

A CDR sent to a partner never changes. Each row of **Roaming > CDRs** offers the actions that apply to it, each after a confirmation, with the `roaming:write` permission:

- **Credit CDR** - sends the partner a credit CDR with the negative total cost. The original CDR does not change. Use it to refund a roaming session. The API offers the same with `POST /v1/ocpi/cdrs/credit` (`originalCdrId` and a `reason`).
- **Reissue CDR** - after a CDR was credited, issues a new CDR from the session as it is now and sends it to the partner. The credited CDR stays as it was.
- **Retry Push** - for a CDR whose push failed, sends the same CDR to the partner again.

As OCPI requires, only the `total_cost` of a credit CDR is negative: both its amount excluding tax and its amount including tax (2.2.1) or its amount before taxes and its taxes (2.3.0). Every other field keeps the original values. Only your own CDRs can be credited, a credit CDR cannot be credited again, and crediting a CDR twice returns the existing credit.

## Tariff Mapping

Publish your tariffs and pricing groups to roaming partners as OCPI tariffs. A mapping selects what a partner receives. The OCPI tariff itself is generated from your pricing, so you never edit OCPI tariff JSON.

1. Navigate to **Roaming > Tariffs**.
2. Click **Create Mapping**.
3. Enter the **OCPI Tariff ID**.
4. Choose the **Partner**, or **All Partners**. A mapping for one partner replaces a mapping for all partners with the same OCPI tariff ID.
5. Under **Published From**, choose the source:
   - **Tariff** publishes the prices of one tariff at all times, without its restrictions.
   - **Pricing group** publishes every active tariff of the group with its time, day, date, holiday, and energy restrictions.
6. Click **Create**.

![Roaming tariffs](https://www.evtivity.com/screenshots/csms/roaming-tariffs.png)

### Generated Tariffs

Partners receive each tariff generated from your pricing:

- **Prices excluding tax.** Published prices are always net. When tariff prices are entered including tax, they are converted to net with 4 decimals. Each price component carries the tariff tax rate as `vat`, a percentage (`19` for a rate of `0.19`). A rate of 0 omits `vat`.
- **Time per hour.** OCPI defines time prices per hour, so TIME is the per-minute price times 60. PARKING_TIME is the time price plus the idle fee, times 60.
- **Idle grace as `min_duration`.** A tariff with an idle fee gets an element with `min_duration` set to the idle grace period in seconds and PARKING_TIME at the time price plus the idle fee, then the same element without `min_duration` and PARKING_TIME at the time price. OCPI counts `min_duration` from the session start, so the published price matches the bill exactly when the EV idles from the start. The CDR carries the billed amounts.
- **Holidays and date ranges** are published until they have ended in the last time zone (UTC-12), because a published tariff is not tied to one site. Partners apply the dates in each location's `time_zone`, and the CSMS bills them in the site's local date.
- **Exact steps.** `step_size` is 1 for every dimension, as the CSMS bills exact energy and time.
- **Reservation fees** become an element with a TIME component and the `RESERVATION` restriction.
- **OCPI 2.3.0** adds `tax_included`: `NO` when any tariff is taxed, `N/A` otherwise.
- **Company currency.** Tariffs carry the company currency.

Partners pull tariffs from `GET /ocpi/{version}/cpo/tariffs`. A pricing change, and every mapping create, update, or delete, is pushed to partners automatically. Deleting a tariff or pricing group removes its mappings, and partners drop them on their next pull.

### Connector Tariffs

Each connector lists the OCPI tariff ID that applies to it in `tariff_ids`, per partner. The station's pricing group is resolved as for a driver without an assignment (station, then site, then the default group). A mapping of that pricing group is used first, otherwise the mapping of the group's tariff that applies at that moment. Connectors at free-vend sites, and stations without a published tariff, carry no `tariff_ids`.

### Costs and Tax

Session and CDR costs use the OCPI price type of the partner's version:

| Version | Price fields |
|---------|--------------|
| 2.2.1 | `excl_vat` (net amount) and `incl_vat` (amount charged) |
| 2.3.0 | `before_taxes` (net amount) and `taxes`, one entry per tax rate with its percentage and amount |

A session billed across tariffs with different tax rates is split per rate. The **Cost (excl. tax)** columns on the Sessions and CDRs pages show the net amount, for your sessions and for those received from partners.

> **Warning:**
>
> `excl_vat` holds the net amount and `incl_vat` the charged amount. Check that your partner reads `incl_vat` as the charged amount.

## CPO Commands

When acting as CPO, your system receives remote commands from eMSP partners:

| Command | Description |
|---------|-------------|
| START_SESSION | Partner requests a charging session start at your station |
| STOP_SESSION | Partner requests to stop an active roaming session |
| UNLOCK_CONNECTOR | Partner requests connector unlock |

Commands are translated to OCPP messages (`RequestStartTransaction`, `RequestStopTransaction`, etc.) and dispatched to the station that holds the EVSE `uid`. Results are sent back to the partner asynchronously.

`RESERVE_NOW` and `CANCEL_RESERVATION` are rejected. A command to an offline station is rejected. `START_SESSION` may carry the partner's own token.

`START_SESSION` also returns `REJECTED` when the station is disabled, is installing firmware, has a failed firmware install, or reports a fault for itself. See [Station Status](https://www.evtivity.com/docs/csms/station-status#station-status).

## Data Synchronization

### Push (Real-Time)

Location status changes, removed EVSEs, session updates, tariff changes, and CDRs are pushed to partner receiver endpoints automatically via the OCPI push service.

Driver token changes are pushed to partners that receive Tokens: a new or changed token, and a deleted or renamed token value as `valid: false` (OCPI cannot delete a Token). Partners that pull `GET /ocpi/{version}/emsp/tokens` see the same: deleted and renamed values stay in the list as invalid, and a token whose expiry passed gets a new `last_updated` within the hour.

### Pull (On-Demand)

Trigger a manual sync to pull data from a partner:

1. Find the partner ID on the partner detail page.
2. Call `POST /v1/ocpi/partners/{id}/sync/{module}` with the module (`locations`, `tariffs`, or `cdrs`). Any other module, such as `tokens` or `sessions`, returns 400. The CSMS has no sync button.
3. The system fetches all pages from the partner's sender endpoints using OCPI pagination.

## OCPI Settings

Turn roaming on in **Settings > Integrations & Features > Roaming** with **Enable Roaming (OCPI)**. Set your OCPI identity with environment variables of the deployment. See [Environment Variables](https://www.evtivity.com/docs/configuration/environment-variables).

- `OCPI_COUNTRY_CODE` - country code (default `US`)
- `OCPI_PARTY_ID` - party ID (default `EVT`)
- `OCPI_BUSINESS_NAME` - business name (default `EVtivity`)

These values identify your system in the OCPI protocol and appear in partner credentials exchanges.
