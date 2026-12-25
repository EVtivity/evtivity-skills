# A roaming partner gets no data

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `../evtivity-csms/references/roaming-partners.md`.

A connected partner gets nothing from the CSMS and can request nothing until one of its roles is approved.

Confirm: Roaming > Partners shows the badge **No Approved Role**, or its page shows "This partner gets no data until you approve a role."

1. Status **Connected**, no approved role: open the partner, select the roles under **Approved Roles** and click **Save** (`roaming:write`, ask first: it shares data with the partner). Pick the narrowest:
   - The partner's drivers charge at your stations: **EMSP**. It gets your published locations and tariffs.
   - Your drivers charge at the partner's stations: **CPO**. It gets the RFID cards of your drivers.
   - Both or a roaming hub: approve both roles, or **HUB**.
2. Status **Suspended**: click **Resume**. Waiting CDRs go out then.
3. Status **Pending**: the registration is not done. Click **Register**, or send the partner a new registration token. The **Syncs** card names why an attempt failed.
4. Role approved, one site missing: it is not **Published** under Roaming > Locations (`../evtivity-csms/references/roaming-locations.md`).
5. The partner's address is private: select **Allow private network** only for a partner in your own network.

Confirm: the badge is gone. The CSMS sends everything published within several minutes, and the **Syncs** card shows no error.

Credits that were never sent show as a line on Roaming > CDRs. The user decides whether to send them: `../evtivity-csms/references/roaming-cdr-corrections.md`.
