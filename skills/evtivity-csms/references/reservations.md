Generated from https://www.evtivity.com/docs/csms/reservations. Do not edit.

# Reservations

Reserve connectors for drivers and manage reservation lifecycle.

Reservations allow drivers or operators to reserve a specific EVSE at a station for a future time. The CSMS sends OCPP ReserveNow commands to stations and tracks the reservation through its lifecycle.

![Reservations page with the station, driver, times and status of each reservation](https://www.evtivity.com/screenshots/csms/reservations-list.png)

## In This Section

- [Create a Reservation](https://www.evtivity.com/docs/csms/reservation-create): Reserve an EVSE for a driver, now or for a later time.
- [Cancel, Edit or Reassign a Reservation](https://www.evtivity.com/docs/csms/reservation-manage): Cancel a reservation, change its time or EVSE, or move it to another station.
- [Reservation Page, Statuses and Errors](https://www.evtivity.com/docs/csms/reservation-page): The tabs of the reservation page, every status, cancel reason, audit action and error code.
- [Reservation Settings](https://www.evtivity.com/docs/csms/reservation-settings): Turn reservations on or off for the network, a site or a station, and set their limits.
- [Reservation Fees](https://www.evtivity.com/docs/csms/reservation-fees): Charge drivers for late cancellations, no-shows and holding a connector.

## OCPP Flow

The reservation flow depends on the OCPP version. OCPP 1.6, 2.0.1 and 2.1 are fully supported by the CSMS, including the holding-fee accounting (see [No-Show Fee](https://www.evtivity.com/docs/csms/reservation-no-show-fee)). OCPP 2.0.1 stations follow the OCPP 2.1 flow.

**OCPP 2.1**: The CSMS sends `ReserveNow` with `idToken`, `evseId`, and `expiryDateTime`. The station answers Accepted, Occupied, Faulted, Unavailable or Rejected.

**OCPP 1.6**: The CSMS sends `ReserveNow` with `idTag`, `connectorId`, `reservationId`, and `expiryDate`. The command translation layer in `command-translation.ts` handles version-specific field mapping.

The fee logic (see [Reservation Fees](https://www.evtivity.com/docs/csms/reservation-fees)) operates on the CSMS-side `charging_sessions` and `tariffs` tables, not on OCPP wire fields. Both 1.6 and 2.1 stations flow through the same normalized `ocpp.TransactionEvent` projection, so the in-session holding fee, no-show fee, and cancellation fee all apply identically regardless of station protocol.

## Next Steps

- [Create a Reservation](https://www.evtivity.com/docs/csms/reservation-create)
- [Reservation Settings](https://www.evtivity.com/docs/csms/reservation-settings)
- [Reserve a Connector](https://www.evtivity.com/docs/portal/reservations)
