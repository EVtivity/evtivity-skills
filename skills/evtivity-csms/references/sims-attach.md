Generated from https://www.evtivity.com/docs/csms/sims-attach. Do not edit.

# Attach, Move or Retire a SIM

Attach a SIM to a station, move it, deactivate it or delete it.

A SIM is attached to one station at a time, and a station has one SIM at a time.

A SIM can also sit in a payment terminal that has its own cellular connection. It is then attached to the terminal instead of a station, and a SIM the terminal reports is attached to it automatically. See [Payment Terminals](https://www.evtivity.com/docs/integrations/payment-terminals).

## Before You Start

- You have the `sims:write` permission. **Attach to Station** and **Confirm SIM** also need `stations:write`.
- You have access to every site. A user with access to some sites can only detach a SIM.
- A SIM provider or **Read Signal from Stations** is on.

## Attach a SIM

1. Open **SIMs** and click the SIM.
2. On the **Attachments** tab, click **Attach to Station**.
3. Pick the station and confirm.

![Attachments tab of a SIM with the current attachment and the earlier ones](https://www.evtivity.com/screenshots/csms/sim-detail-attachments.png)

**Attach to Station** attaches an unattached SIM to the station you pick and confirms it at once. It is refused when the station already has a SIM (`409 STATION_HAS_SIM`), the SIM is attached to another station (`409 SIM_ATTACHED_ELSEWHERE`) or the SIM is inactive (`409 SIM_INACTIVE`). To move a SIM, detach it first.

## Confirm an Attachment

**Confirm SIM** confirms an unconfirmed attachment, after you checked that this SIM is in that station. Until then nothing is fetched from the provider for the station and no network reset is possible from the station's **Connectivity** tab. Some attachments are confirmed at once: a user with access to every site entered the ICCID on the station, attached the SIM on this page or imported it with the station. See [Confirm SIM](https://www.evtivity.com/docs/csms/station-sim#attach-and-confirm-the-sim).

## Detach or Move a SIM

**Detach SIM** ends the attachment. The SIM, its attachment history and its stored sessions and alerts stay. While the station keeps the same ICCID, the next **Refresh** on its **Connectivity** tab attaches the SIM again, unconfirmed.

When an attachment ends for any reason, the station's **Connectivity** tab shows the SIM's data only from that moment on, wherever the SIM goes next. The SIM page keeps the full history for users with access to every site.

## When a Station Moves to Another Site

When a station moves to another site, its SIM stays attached and keeps its confirmation. The CSMS ends the attachment with the reason **The station moved to another site** and starts a new one at the same moment. The SIM usage and alerts from before the move stay with the old site:

- The station's **Connectivity** tab shows the SIM's data only from the move on, as after any end of an attachment.
- A user with access to the new site but not the old one sees only the data from the time the station is at the new site. This applies to the SIM page and the Dashboard SIM charts.

Example: a station moves from site A to site B on 1 March. A user with access to site B only sees the SIM sessions and alerts from 1 March on.

## Deactivate and Reactivate

**Deactivate** on the **Details** tab opens the **Deactivate SIM** dialog. It marks the SIM **Inactive** in the CSMS, for example for a SIM taken out of service. It ends the SIM's attachment to its station, keeps the SIM and its data, and calls no SIM provider: the SIM keeps its state at the provider. While a SIM is inactive it cannot be attached, refreshed or reset (`409 SIM_INACTIVE`), and an ICCID entered on a station for it attaches nothing.

**Reactivate** opens the **Reactivate SIM** dialog and makes the SIM **Active** again. It attaches the SIM to no station and calls no SIM provider.

## Delete

**Delete** on the **Details** tab opens the **Delete SIM** dialog. It deletes the SIM with its attachment history and its stored sessions, alerts and fetched days. It cannot be undone. Detach the SIM first: a SIM with an attachment cannot be deleted (`409 SIM_ATTACHED`). The audit log keeps a record of the deleted SIM.

## Next Steps

- [SIM Page](https://www.evtivity.com/docs/csms/sim-page) to read the attachment history of a SIM
- [Attach a SIM to a Station](https://www.evtivity.com/docs/csms/station-sim) to enter or confirm a SIM from the station
