Generated from https://www.evtivity.com/docs/csms/roaming. Do not edit.

# Roaming

Connect your charging network to roaming partners using OCPI 2.2.1 and 2.3.0 for cross-network EV charging.

Roaming enables interoperability between charging networks using the Open Charge Point Interface (OCPI) protocol. EVtivity supports both OCPI 2.2.1 and 2.3.0. It can act as a CPO (Charge Point Operator) serving your stations to partner networks. It can also act as an eMSP (e-Mobility Service Provider) accepting partner tokens for authorization.

The OCPI server runs as a standalone service on port 7104, separate from the main API, because OCPI uses token-based authentication rather than JWT.

## In This Section

- [Connect a Roaming Partner](https://www.evtivity.com/docs/csms/roaming-partners): Register a roaming partner, approve its roles, and set how requests reach it.
- [Publish Sites to Partners](https://www.evtivity.com/docs/csms/roaming-locations): Choose which sites roaming partners see, and what they receive about each EVSE.
- [Publish Tariffs to Partners](https://www.evtivity.com/docs/csms/roaming-tariffs): Publish your tariffs and pricing groups to roaming partners as OCPI tariffs.
- [Roaming Sessions and CDRs](https://www.evtivity.com/docs/csms/roaming-cdrs): How a roaming session is authorized and billed to the partner.
- [Correct a CDR](https://www.evtivity.com/docs/csms/roaming-cdr-corrections): Credit a CDR, issue it again, send it again, or close a credit.

## CPO Commands

When acting as CPO, your system receives remote commands from eMSP partners:

| Command | Description |
|---------|-------------|
| START_SESSION | Partner requests a charging session start at your station |
| STOP_SESSION | Partner requests to stop an active roaming session |
| UNLOCK_CONNECTOR | Partner requests connector unlock |

Commands are translated to OCPP messages (`RequestStartTransaction`, `RequestStopTransaction`, etc.) and dispatched to the station that holds the EVSE `uid`. Results are sent back to the partner asynchronously.

`RESERVE_NOW` and `CANCEL_RESERVATION` are rejected. A command to an offline station is rejected. `START_SESSION` may carry the partner's own token. It is rejected when the token has the same number as one of your own RFID cards or drivers.

`START_SESSION` also returns `REJECTED` when the station is disabled, is installing firmware, has a failed firmware install, or reports a fault for itself. See [Station Status](https://www.evtivity.com/docs/csms/station-status#station-status).

## Data Synchronization

### Push (Real-Time)

Location status changes, removed EVSEs, session updates, tariff changes, and CDRs are pushed to partner receiver endpoints automatically via the OCPI push service. A partner gets only the data its [approved roles](https://www.evtivity.com/docs/csms/roaming-partners#approve-the-partners-roles) allow, and only while its status is Connected.

An unreachable partner misses nothing for good. The CSMS repeats a location or tariff an hour later, then waits twice as long each time, up to a day. A new price, a changed location and the removal of an unpublished site all reach the partner this way. Missed RFID card changes are sent again every hour until the partner takes them.

Driver token changes are pushed to partners that receive Tokens: a new or changed token, and a deleted or renamed token value as `valid: false` (OCPI cannot delete a Token). Partners that pull `GET /ocpi/{version}/emsp/tokens` see the same: deleted and renamed values stay in the list as invalid, and a token whose expiry passed gets a new `last_updated` within the hour.

### Pull (On-Demand)

Trigger a manual sync to pull data from a partner:

1. Find the partner ID on the partner detail page.
2. Call `POST /v1/ocpi/partners/{id}/sync/{module}` with the module (`locations`, `tariffs`, or `cdrs`). Any other module, such as `tokens` or `sessions`, returns 400. The CSMS has no sync button. The partner must be connected and approved as **CPO** or **HUB**, else nothing is fetched.
3. The system fetches all pages from the partner's sender endpoints using OCPI pagination.

## Charges of Your Own Drivers

When your driver charges at a partner's station, the partner sends you a CDR. The CSMS stores it under **Roaming > CDRs** and does not bill it to the driver. The Roaming page shows a note about this once a connected partner takes your drivers' RFID cards, or once you have such a CDR. Bill these charges to your drivers outside EVtivity.

A driver cannot start a session at a partner's station from the driver portal.

## OCPI Settings

Turn roaming on in **Settings > Integrations & Features > Roaming** with **Enable Roaming (OCPI)**. Set your OCPI identity with environment variables of the deployment. See [Environment Variables](https://www.evtivity.com/docs/configuration/environment-variables).

- `OCPI_COUNTRY_CODE` - country code (default `US`)
- `OCPI_PARTY_ID` - party ID (default `EVT`)
- `OCPI_BUSINESS_NAME` - business name (default `EVtivity`)

These values identify your system in the OCPI protocol and appear in partner credentials exchanges.

## Next Steps

- [Connect a Roaming Partner](https://www.evtivity.com/docs/csms/roaming-partners)
- [Publish Sites to Partners](https://www.evtivity.com/docs/csms/roaming-locations)
- [Publish Tariffs to Partners](https://www.evtivity.com/docs/csms/roaming-tariffs)
