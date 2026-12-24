# No SIM data for a station

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Confirm: the station Connectivity tab names the state. The tab and the SIMs page exist only while a SIM provider or **Read Signal from Stations** is on (else `400 SIM_FEATURE_DISABLED`).

Fix, by state:

- Not confirmed: nothing is fetched until a user with access to every site checks the SIM is in the station and clicks **Confirm SIM**.
- Attached to another station: a SIM sits in one station at a time. A user with access to every site detaches it on the SIM page, or corrects the ICCID on the station Details tab.
- Inactive: **Reactivate SIM** on the SIM page. Deactivation never changed the SIM at the provider.
- No provider knows the ICCID: check the ICCID and the provider account (Test Connection), then **Look Up Again**.
- Older data missing: the station tab shows a SIM's data only from its last detach, move or deactivation. The SIM page shows the full history to users with access to every site.

Detail: evtivity-csms (Station Connectivity, Attach a SIM to a Station), evtivity-integrations (SIM Providers, Connect Hologram, Connect 1NCE).
