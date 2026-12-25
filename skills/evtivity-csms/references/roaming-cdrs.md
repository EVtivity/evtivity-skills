Generated from https://www.evtivity.com/docs/csms/roaming-cdrs. Do not edit.

# Roaming Sessions and CDRs

How a roaming session is authorized and billed to the partner.

This page explains how a session of a partner's driver is authorized and billed to the partner.

## Roaming Sessions

When a roaming partner's driver charges at your station, a roaming session is created.

1. Navigate to **Roaming > Sessions** to view all roaming sessions.
2. Each session shows: partner name, token used, station, status, energy delivered, and **Cost (excl. tax)**.

![Sessions tab of the Roaming page with the partner, token, status, energy and cost](https://www.evtivity.com/screenshots/csms/roaming-sessions.png)

Partners can also pull the sessions of their drivers at your stations from `GET /ocpi/{version}/cpo/sessions`. Each session is rendered live from the charging session, with its cost split into the net amount and tax. Sessions you received from a partner as eMSP are never served back.

### Authorization Flow

When a driver presents a token, the CSMS looks for its owner in this order:

1. Your own RFID cards, drivers and vehicles.
2. The tokens that connected partners sent, from partners approved as **EMSP** or **HUB**.

A partner's token that matches is authorized, and a roaming session is created.

Two RFID cards can carry the same number. When a partner's RFID card has the number of one of yours, your own RFID card always decides. The session belongs to your driver, also when your RFID card is blocked and the station refuses it. While **Enable Roaming (OCPI)** is off, no session is a roaming session.

## Charge Detail Records (CDRs)

CDRs are immutable billing records. A CDR is generated once for each completed roaming session, about a minute after the session ends and its final cost is known. A session that no tariff applied to gets a CDR of 0. The CDR is pushed to the partner whose driver charged when the partner has a CDRs receiver endpoint. A failed push is retried. Partners without a receiver pull CDRs from `GET /ocpi/{version}/cpo/cdrs`. Sessions that end faulted or failed are not billed (OCPI status `INVALID`) and get no CDR.

1. Navigate to **Roaming > CDRs**.
2. View CDR details including location snapshot, energy, duration, and **Cost (excl. tax)**.
3. Check push status to confirm the CDR was delivered to the partner.

| Push status | Meaning |
|---|---|
| **Pending** | Not sent yet. A line below says what the CDR waits for. |
| **Sent** | The partner accepted it. |
| **Received** | A partner sent this CDR to you. |
| **Failed** | The partner refused it or did not answer. The reason shows below. |
| **Not Needed** | The partner never got the charge, so neither the charge nor its credit is sent. |
| **Settled Outside** | You settled the credit with the partner without EVtivity. |

### Sessions Without a Final Cost

A roaming session without a final cost gets no CDR, so the partner is not billed. When such a session ended more than a day ago, the CDRs page lists it at the top. Open the session and check what the station reported. The CDR goes out once the final cost is set.

### CDR Time, Parking, and Tariffs

- **Charging periods.** Each priced part of the session (the session, or each tariff segment under split billing) gets a period with ENERGY and TIME for its charging time. PARKING_TIME periods for its time not charging follow: one for the idle grace period and one for the billed parking. A part without an idle fee gets one PARKING_TIME period. Each period names the tariff it was billed at in `tariff_id`.
- **Time and parking costs.** `total_time_cost` is the time price for the charging time. `total_parking_cost` is the time price for the time not charging plus the idle fee after the idle grace period. They match the TIME and PARKING_TIME volumes and the published prices, and the dimension costs add up to `total_cost`.
- **Billed tariffs.** The CDR embeds the tariffs the session was billed at, from the prices fixed when the session or segment started, not the tariff's current prices. A split session embeds one tariff per distinct price snapshot, under the mapping's OCPI tariff ID with `-2`, `-3` suffixes for the further ones.

Example: a tariff of 0.30 per kWh, 0.02 per minute, and 0.10 per idle minute at a tax rate of `0.19`, with an idle grace period of 5 minutes. A session of 60 minutes delivers 10 kWh and idles for 15 minutes. The CDR shows an energy cost of 3.00 excl. tax, a time cost of 0.90 (45 charging minutes), and a parking cost of 1.30 (15 idle minutes at 0.02 plus 10 billed minutes at 0.10), 5.20 excl. tax and 6.19 incl. tax in total. Its charging periods are TIME 0.75 h, then PARKING_TIME 0.0833 h (grace) and 0.1667 h (billed).

![CDRs tab of the Roaming page with the energy, cost, type and push status of each CDR](https://www.evtivity.com/screenshots/csms/roaming-cdrs.png)

A CDR sent to a partner never changes. To refund or correct one, see [Correct a CDR](https://www.evtivity.com/docs/csms/roaming-cdr-corrections).

## Next Steps

- [Correct a CDR](https://www.evtivity.com/docs/csms/roaming-cdr-corrections)
- [Publish Tariffs to Partners](https://www.evtivity.com/docs/csms/roaming-tariffs)
- [Connect a Roaming Partner](https://www.evtivity.com/docs/csms/roaming-partners)
- [How a Token Is Authorized](https://www.evtivity.com/docs/csms/token-authorization)
