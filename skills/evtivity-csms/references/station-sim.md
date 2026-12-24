Generated from https://www.evtivity.com/docs/csms/station-sim. Do not edit.

# Attach a SIM to a Station

How the CSMS finds the SIM of a station, and how to confirm or detach it.

The CSMS keeps one record per SIM card on the [SIMs](https://www.evtivity.com/docs/csms/sims) page. A SIM is attached to one station at a time, and a station has one SIM at a time.

## Before You Start

- You have the `stations:write` permission. To confirm a SIM, you also need access to every site.
- A SIM provider is turned on. See [SIM Providers](https://www.evtivity.com/docs/integrations/sim-providers).

## Attach and Confirm the SIM

1. Open the station page. If the **Details** tab shows no ICCID, click **Edit**, enter the ICCID and save.
2. Go to the **Connectivity** tab and click **Refresh**. The CSMS asks the SIM providers for the SIM.
3. Click **Confirm SIM**, check the ICCID and where it came from, and confirm.

![Confirm SIM dialog](https://www.evtivity.com/screenshots/csms/station-sim-confirm.png)

The dialog shows the ICCID, the provider and where the ICCID came from. The station reported it, or a named user entered it on the station, attached it on the SIM page or imported it from a CSV file.

**Confirm SIM** is refused when:

- the attachment changed after the dialog opened, for example the station reported another ICCID (`409 SIM_ATTACHMENT_CHANGED`). Nothing is confirmed and the tab reloads, so you can check the new attachment first.
- the SIM is inactive (`409 SIM_INACTIVE`). Reactivate it on its page first.

While a confirmed attachment is open, the station uses the **Cellular** data plan, unless a plan is set on the station itself on the **Data Plan** tab. After a detach the station goes back to its site's plan or the default. See [Cellular Stations](https://www.evtivity.com/docs/configuration/cellular-setup#pick-the-cellular-plan).

When the station's SIM is attached to another station or is inactive, the tab says so and shows no SIM data.

## How the CSMS Finds the SIM

The CSMS finds the SIM from the station's ICCID. The station reports it when it boots, or you enter it on the **Details** tab. An ICCID has 19 or 20 digits, and a 19-digit ICCID may end in F. An IMSI of up to 15 digits is optional.

- **An ICCID you enter.** Saving it creates the SIM when it is new and attaches it to the station. It replaces the station's attachment of another SIM. When the SIM is attached to another station, it is not attached here and the **Details** tab says why. A user with access to every site moves the SIM here only when its other attachment is unconfirmed and was reported by that station. An inactive SIM is not attached either.
- **An ICCID the station reports.** When a station boots with another ICCID, its attachment ends. While a SIM provider is turned on, the CSMS then creates the SIM when it is new and attaches it unconfirmed at once. It does not attach a SIM that is attached to another station or inactive. With every provider off, the next **Refresh** does this. A reported ICCID never moves a SIM from another station, and a boot never asks a provider. The old SIM stays active and shows as not in a station on the SIMs page.
- **An ICCID entered while the SIM features were off** is stored on the station only. The first **Refresh** after a SIM provider or **Read Signal from Stations** is turned on attaches it as entered by that user.

On the first **Refresh**, the CSMS asks each enabled provider for the ICCID and stores the first match on the SIM. When no provider knows the ICCID, the tab says so and the CSMS does not ask again for an hour. **Look Up Again** asks at once. When you turn a provider on in the SIM provider settings, or change the credentials of one that is on, the next **Refresh** asks again. It asks for every SIM no provider knew.

## Why a SIM Must Be Confirmed

Nothing is fetched for an attachment until it is confirmed: no SIM status, sessions or alerts, and no network reset. An attachment is confirmed when:

- a user with access to every site entered the ICCID on the **Details** tab, attached the SIM on its page, or imported it with the station, or
- a user with `stations:write` and access to every site clicks **Confirm SIM**.

An attachment made from the ICCID the station reported, or from an ICCID a user with access to some sites only entered, stays unconfirmed until **Confirm SIM**. So a station that reports a SIM it does not hold, or a user limited to some sites, cannot make a SIM a reset target or read its data.

## Detach the SIM

**View SIM** opens the SIM's page. **Detach SIM** ends the station's attachment after a confirmation. The SIM, its attachment history and its stored sessions and alerts stay. While the station keeps the same ICCID, the next **Refresh** attaches the SIM again, unconfirmed, so it needs **Confirm SIM** again before anything is fetched or reset. To take a SIM out of a station for good, remove its ICCID on the **Details** tab or deactivate the SIM on its page.

The station **History** tab records each attachment, confirmation and detach with the provider name, never the ICCID.

## SIM History

The **SIM History** card lists the station's SIMs, newest first: the SIM (ICCID shortened to its first 6 and last 4 digits), when it was attached and detached, why it was detached and where the attachment came from. An unconfirmed attachment shows **Unconfirmed**. When the station booted with another SIM, a **SIM Changed** notice above the **Connectivity** card names the old and the new SIM. A user with access to some sites only sees the attachments from the station's time at their sites.

## Data from Earlier Attachments

The tab shows the SIM's status, sessions, alerts and fetched days only from the last time an attachment of the SIM ended: detached, replaced, moved, deactivated, or ended because the station reported another ICCID. So a SIM that comes from another station shows none of its time there. A SIM never attached elsewhere shows everything stored for it, also the days the first **Refresh** fetched before **Confirm SIM**. The SIM page shows the full history to users with access to every site.

## Next Steps

- [Station Connectivity](https://www.evtivity.com/docs/csms/station-connectivity) to read the SIM status and reset the network
- [SIMs](https://www.evtivity.com/docs/csms/sims) for every SIM of the company
- [Set Up Cellular Stations](https://www.evtivity.com/docs/configuration/cellular-setup) to check the data plan of the station
