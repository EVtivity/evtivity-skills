Generated from https://www.evtivity.com/docs/csms/token-authorization. Do not edit.

# How a Token Is Authorized

What the CSMS checks when a driver taps an RFID card, and where every attempt is logged.

This page explains how the CSMS decides whether a token may charge, and where it logs every attempt.

## Authorization Flow

When a driver taps an RFID card or authenticates through the app:

1. The station sends an OCPP Authorize request with the token value.
2. The CSMS looks up the token in the `driver_tokens` table.
3. If found, active and not expired, and its driver is active, the CSMS counts the active sessions of the same token at every station. When the RFID card already runs as many sessions as its [sessions at once](https://www.evtivity.com/docs/csms/token-sessions-at-once) limit allows (one by default), the response is `ConcurrentTx`. The attempt is recorded with outcome `concurrent_tx`.
4. If found, active, and below its sessions at once limit, the CSMS returns Accepted.
5. If not found locally, the CSMS checks OCPI external tokens from roaming partners.
6. If the station's site has free vend enabled, any token is accepted regardless of lookup result.

RFID card ids match regardless of letter case, as OCPP defines them: a station that sends `04a1b2c3` finds the token `04A1B2C3`. A vehicle id (VIN, EVCCID, MAC address) keeps its own form. When two stored tokens differ only in letter case, the one spelled exactly as the station sends it is used; a value that matches neither spelling exactly is refused. A new token whose value differs from a stored one only in letter case is refused as a duplicate.

On OCPP 2.1, a token of type Local is accepted without a lookup, since the station created it. A token of type Central that the CSMS does not know is refused as Invalid. The exception is the id the CSMS sent that station to start a charge or hold a reservation. A station should never ask to authorize a Central token.

Stations using a cached local authorization list may skip the Authorize message and go straight to StartTransaction (OCPP 1.6) or TransactionEvent (OCPP 2.1). The CSMS validates the token in those handlers too and writes the same `authorize_attempts` rows, so the forensic log captures the decision regardless of which path the station takes.

## Authorize Log

Every Authorize attempt is recorded in `authorize_attempts` with the matched token, matched driver, outcome, OCPP version, and a short reason tag. So is every OCPP 1.6 StartTransaction or OCPP 2.1 TransactionEvent (Started) that arrives without a prior Authorize. Stations using a local authorization list skip the explicit Authorize call, so the StartTransaction / TransactionEvent path is the only forensic record for those flows. Free-vend sites also write a row with `reason = free_vend` and, when a registered RFID card is tapped, link it to the matched driver and token.

![Station Authorize Log tab](https://www.evtivity.com/screenshots/csms/station-authorize-log-tab.png)

The log shows each outcome and reason in plain words, with the code beside it:

| Outcome | Code | Meaning |
|---|---|---|
| **Accepted** | `accepted` | The token may charge |
| **Not Accepted** | `invalid` | The token was refused |
| **Blocked** | `blocked` | The token or its driver is inactive |
| **Expired** | `expired` | The token is past its expiry |
| **No Credit** | `no_credit` | No prepaid balance, or a money or energy limit leaves too little |
| **Already Charging** | `concurrent_tx` | The sessions at once limit is reached |
| **Not Allowed Here** | `not_at_this_location` | The fleet RFID card may not charge at this station |
| **Not Allowed Now** | `not_at_this_time` | The daily session limit is reached |
| **Unknown RFID Card** | `unknown` | The CSMS does not know the token |
| **System Error** | `db_error` | The CSMS could not check the token |

These places show this log:

- **/tokens/authorize-log** - the global cross-token forensic page, reachable from the Authorize Log button on the Tokens list. Filter by id token and outcome.
- **Token detail &rarr; Authorize Log tab** - the same data filtered to the matched token.
- **Driver detail &rarr; Authorize Log tab** and **Station detail &rarr; Authorize Log tab** - the same data filtered by matched driver or by reporting station. The Station tab needs the `tokens:read` permission.

## Next Steps

- [Token Page and Statuses](https://www.evtivity.com/docs/csms/token-page)
- [Local Auth List](https://www.evtivity.com/docs/csms/local-auth-list)
- [Free Vend](https://www.evtivity.com/docs/csms/free-vend)
