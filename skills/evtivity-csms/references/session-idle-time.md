Generated from https://www.evtivity.com/docs/csms/session-idle-time. Do not edit.

# How Idle Time Is Detected

When a connected car counts as idle, and which signals the CSMS uses to detect it.

This page explains when the CSMS counts a connected car as idle.

Idle time is billed only while the EV pauses charging itself (SuspendedEV). A pause by the station (SuspendedEVSE, for example load management) or a fault is never idle time. A connected EV that is not charging (OCPP 2.1 Idle or EVConnected, OCPP 1.6 Finishing) is not idle time either. The CSMS detects idle state using multiple signals, prioritized by reliability:

1. **chargingState** (OCPP 2.1 only) - TransactionEvent reports the charging state SuspendedEV.
2. **Power reading** (1.6 and 2.1) - Power.Active.Import of 0 in meter values, unless the connector is faulted, paused by the station, or in one of the other states above.
3. **StatusNotification** (1.6 only) - SuspendedEV status.
4. **Flat energy reading** (1.6 and 2.1) - Energy meter value unchanged for at least 30 seconds, with the same exceptions as the power reading. A reading sent moments after another one does not count.

Any other charging state or status (Charging, SuspendedEVSE, Faulted, Finishing) ends an idle period, and so does the end of the session.

Higher-priority signals are never overwritten by lower-priority ones. The idle grace period (Settings > Integrations & Features > Idling) makes the first idle minutes of the session free, across all of its idle periods and wherever its tariff segments split. The grace period is applied during cost calculation, not during detection.

## Next Steps

- [Create Pricing Groups and Tariffs](https://www.evtivity.com/docs/csms/pricing-create)
- [Session Page](https://www.evtivity.com/docs/csms/session-page)
- [Integration and Feature Settings](https://www.evtivity.com/docs/csms/settings-integrations)
