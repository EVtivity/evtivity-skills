Generated from https://www.evtivity.com/docs/csms/session-station-reboot. Do not edit.

# Sessions Lost When a Station Reboots

How the CSMS ends and bills a session that a station lost in a reboot.

This page explains what happens to a session when its station restarts while the car charges.

A station that reboots can lose a running transaction without reporting its end. The CSMS ends such a session itself:

1. The station boots and then reports the connector of an open session as Available.
2. For 2 minutes after that report, the station sends nothing for the session: no transaction event and no meter value. The CSMS checks every minute, so the end can follow up to 1 minute later.
3. The CSMS ends the session with the stopped reason `PowerLoss` at the last thing the station reported about it, usually its last meter reading. The session becomes completed and is billed from its tariff, and the driver receives a session receipt.

The station's own data wins. A stop the station sends during the wait ends the session the normal way, with the station's final meter reading and reason. That is a StopTransaction in OCPP 1.6 and a TransactionEvent `Ended` in OCPP 2.1. A meter value or transaction event during the wait keeps the session open for the station to end. So does an OCPP 1.6 status of Charging, SuspendedEV or SuspendedEVSE on the connector. A stop that arrives after the CSMS ended the session is recorded but does not bill the session again.

The check starts only after a boot, and only for the connector of the session. A report that another connector of the same EVSE is Available does not end the session.

Example: the last meter reading arrives at 14:20 with 12.0 kWh. The power fails, and the station boots at 15:05. The CSMS ends the session a few minutes later, but bills it until 14:20 with 12.0 kWh.

## Next Steps

- [How Energy and Time Are Billed](https://www.evtivity.com/docs/csms/session-energy-and-time)
- [Bill a Session the CSMS Could Not End](https://www.evtivity.com/docs/csms/session-manual-billing)
- [Session Page](https://www.evtivity.com/docs/csms/session-page)
- [Station Connectivity](https://www.evtivity.com/docs/csms/station-connectivity)
