# A firmware campaign stays Active

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

A campaign completes when every target station is Installed or Failed. Open the campaign detail page and check the stations still Pending:

- The station is offline: it gets the update when it connects. A station that never connects keeps the campaign Active. Cancel the campaign to stop waiting for it.
- The station is online and never answered the update command: from v0.1.53 the update fails with `CommandTimeout` after 10 minutes online without a firmware status report (the check runs every 5 minutes). The same applies to an update sent from the station's OCPP Commands tab, on OCPP 1.6 and 2.1.
- The station reports a status: follow its progress. Installed and Failed are final.

Detail: evtivity-csms (Firmware Updates).
