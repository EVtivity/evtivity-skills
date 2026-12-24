Generated from https://www.evtivity.com/docs/csms/sims. Do not edit.

# SIMs

Keep one record per SIM card, import and export SIMs as CSV, attach them to stations, and see each SIM's status, data sessions and attachment history.

The **SIMs** page lists the SIM cards of your cellular stations and the SIMs not attached to a station. Each SIM has one record with its ICCID, IMSI, label, notes, provider, status and the history of the stations it was attached to. Its data sessions, SIM alerts and fetched days belong to the SIM, so they stay with it when it moves to another station.

Open it from **SIMs** in the navigation, below **Stations** and, when Local Controllers are on, **Local Controllers**. The entry shows once at least one SIM you may see exists. Before that, add or import the first SIM from the **SIMs page** link in **Settings > Integrations & Features > SIM Providers**, or by entering an ICCID on a station.

![SIMs list with the status, station and last fetch of each SIM](https://www.evtivity.com/screenshots/csms/sims-list.png)

The page and its navigation entry show only while a SIM provider or **Read Signal from Stations** is on. Both are off by default. While both are off, the CSMS keeps no SIM records, and every `/v1/sims` route answers `400 SIM_FEATURE_DISABLED`. See [SIM Providers](https://www.evtivity.com/docs/integrations/sim-providers) for the settings.

The CSMS calls the SIM provider only when a person clicks **Refresh** or **Reset Network**. Opening the list or a SIM page fetches nothing, and importing, attaching, confirming, detaching, deactivating or deleting a SIM calls no provider.

## In This Section

- [Import and Export SIMs](https://www.evtivity.com/docs/csms/sims-import): Add many SIMs from a CSV file, or download the SIM list.
- [Attach, Move or Retire a SIM](https://www.evtivity.com/docs/csms/sims-attach): Attach a SIM to a station, move it, deactivate it or delete it.
- [SIM Page](https://www.evtivity.com/docs/csms/sim-page): The details, provider data, attachments and history of one SIM.

## How SIMs Get into the List

- **Import CSV** on the list page.
- An ICCID entered on a station's **Details** tab. The CSMS creates the SIM when it is new and attaches it to the station.
- An ICCID the station reports when it boots. The CSMS stores it on the station. While a SIM provider is turned on, the CSMS then creates the SIM when it is new and attaches it to the station, unconfirmed. With every provider off, the next **Refresh** on the station's **Connectivity** tab does this.

The API also adds one SIM without a station with `POST /v1/sims`.

## Permissions

| Action | Needs |
|---|---|
| See the list and a SIM page, **Export CSV**, **Refresh** | `sims:read` |
| **Edit**, **Reset Network**, **Detach SIM** | `sims:write` |
| **Import CSV**, **Download Template**, **Delete**, **Deactivate**, **Reactivate** | `sims:write` and access to every site |
| **Attach to Station**, **Confirm SIM** | `sims:write`, `stations:write` and access to every site |
| The **History** tab | `audit:read` |

The operator role has `sims:read` and `sims:write` by default, the viewer role `sims:read`.

### What a Site-Restricted User Sees

A user with access to some sites only sees a SIM while it has a confirmed attachment to a station of those sites. SIMs without a station, SIMs with an unconfirmed attachment and SIMs at a station without a site are visible only to users with access to every site. Any other SIM answers `404 SIM_NOT_FOUND`.

On the page of a visible SIM, this user sees the status, sessions, alerts and fetched days of certain periods only. These are the periods in which the SIM had a confirmed attachment to stations of their sites. The list and **Export CSV** leave out the status fetched outside those periods. Users of other sites and users with access to every site are not named.

This user can detach a SIM from a station of their sites. The SIM then leaves their list.

## SIM List

Each row shows:

| Column | Meaning |
|---|---|
| **ICCID** | The SIM's ICCID |
| **Label** | Your own name for the SIM |
| **Provider** | The SIM provider that knows the SIM. Empty until a **Refresh** looks it up |
| **CSMS Status** | **Active** or **Inactive**, set in the CSMS with **Deactivate** and **Reactivate** |
| **Provider Status** | The state the SIM provider reported at the last **Refresh**, such as **Active** or **Suspended**. **Not fetched** before the first Refresh |
| **Station** | The station the SIM is attached to, or **Not attached** |
| **Confirmed** | Whether the attachment is confirmed |
| **Last Fetched** | When the provider data was last fetched |
| **Created** | When the SIM was added |

The CSMS status and the provider status are separate. Deactivating a SIM in the CSMS does not change it at the provider, and a **Refresh** never changes the CSMS status.

Search by ICCID, IMSI or label. The filters are **Provider**, **Attachment** (**Attached**, **Not Attached**, **Attached, Not Confirmed**), **CSMS Status**, **Provider Status** and **Station**. The search and filters stay in the page address, so a reload or a shared link keeps them. Click a row to open the SIM page.

## Error Codes

The SIM routes answer with the `SIM_*` and `STATION_HAS_SIM` codes listed under [Sites & Stations](https://www.evtivity.com/api-reference/error-codes#sites-stations) in the error code reference.

## Next Steps

- [SIM Providers](https://www.evtivity.com/docs/integrations/sim-providers) to connect the provider of your SIMs
- [Attach a SIM to a Station](https://www.evtivity.com/docs/csms/station-sim) to work with the SIM of one station
