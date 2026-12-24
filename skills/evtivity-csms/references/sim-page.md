Generated from https://www.evtivity.com/docs/csms/sim-page. Do not edit.

# SIM Page

The details, provider data, attachments and history of one SIM.

The header shows the label, or the ICCID when the SIM has no label, with **Prev** and **Next** to move through the list.

![Details tab of a SIM with its status and actions](https://www.evtivity.com/screenshots/csms/sim-detail.png)

## Details

- The ICCID, IMSI, provider, **Provider SIM ID** and when the SIM was added.
- **CSMS Status** with who deactivated the SIM and when.
- **Deactivate** or **Reactivate**, **Edit** and **Delete** in the card header. **Edit** opens the **Edit SIM** dialog for the label, notes and IMSI.

## Provider Data

- At the top of the one **Provider Data** card: **Refresh** with the period select and **Custom Range**. The period reaches back as far as the history window of the SIM's provider (Hologram: 88 days, 1NCE: 7 days), or the shortest window of the providers that are on while the provider is unknown or turned off ([History Windows](https://www.evtivity.com/docs/integrations/sim-providers#history-windows)). A Refresh on the SIM page reads the SIM provider only and sends nothing to a station. A user with access to every site can refresh any SIM, attached or not, confirmed or not. Each SIM can be refreshed 6 times a minute.
- Below it in the same card: when the provider status was fetched and what the provider reported at the last **Refresh**, as on a station's **Connectivity** card ([Station Connectivity](https://www.evtivity.com/docs/csms/station-connectivity#provider-status)). While no SIM provider is known for the SIM, the card says so. When no enabled provider knows the SIM, **Look Up Again** looks it up once more.
- **Reset Network** in the card header, when the provider supports it. The provider ends the SIM's data session and the device reconnects to the cellular network. One reset per SIM a minute, counted together with the station **Connectivity** tab.
- **Timeline**: the SIM's data sessions and SIM alerts with the strip of fetched days, as described under [Timeline](https://www.evtivity.com/docs/csms/station-connectivity-timeline). It has no OCPP connects and disconnects, because the SIM may have been in several stations.

![SIM Provider Data tab](https://www.evtivity.com/screenshots/csms/sim-detail-provider-data.png)

## Attachments

**Attachments** shows the station, its site, the source, who attached the SIM and whether the attachment is confirmed. The source is one of:

- **Reported by the station**: the station reported the ICCID at boot, and the CSMS attached it, at boot or at a **Refresh**.
- **Entered on the station**: a user entered the ICCID on the station's **Details** tab.
- **Attached on the SIM page**: a user clicked **Attach to Station**.
- **Imported from a CSV file**: a row of an import named the station.

![Attachments tab with the current attachment and the attachment history](https://www.evtivity.com/screenshots/csms/sim-detail-attachments.png)

**Attachment History** lists each earlier attachment with its station, site, source, start, end and reason:

| Reason | Meaning |
|---|---|
| **Detached** | A user clicked **Detach SIM**, or removed the ICCID from the station |
| **The station reported another ICCID** | The station booted with another SIM |
| **Another SIM was entered on the station** | A user entered another ICCID on the station |
| **Moved to another station** | A user with access to every site entered this ICCID on another station while this attachment was unconfirmed and reported by the station |
| **The SIM was deactivated** | A user clicked **Deactivate** |
| **The station moved to another site** | The station was moved to another site. The SIM stays attached in a new attachment |

## History

The **History** tab lists each change to the SIM: created, updated, attached, attachment confirmed, detached with the reason, deactivated, reactivated, network reset and deleted. No row stores the ICCID, the IMSI or the provider's SIM ID. An IMSI change shows only that the IMSI changed.
