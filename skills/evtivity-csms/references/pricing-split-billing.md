Generated from https://www.evtivity.com/docs/csms/pricing-split-billing. Do not edit.

# Split Billing

How a session is billed when its tariff changes while the car charges.

This page explains what a session costs when another tariff takes over while the car charges.

Split billing is on by default (**Split Billing** under Settings > Integrations & Features > Pricing, `pricing.splitBillingEnabled`). While it is on, the system tracks tariff changes during a session. If the active tariff changes mid-session (e.g., crossing a time-of-day boundary), each segment is costed independently:

- Energy cost uses the segment's energy delta.
- Time cost uses the segment's duration.
- Session fee applies to the first segment only.
- Idle fee uses the segment's billable idle minutes. The idle grace period covers the first idle minutes of the session, whichever segments they fall in, so the free minutes are the same with or without split billing.
- Each segment is taxed at the tax rate of its own tariff. Tax is rounded once per rate: the net amounts of all segments at the same rate are added up first, then the tax is computed exactly and rounded half up to the cent. With prices entered including tax, the tax contained in the sum of each rate is taken out once. Example: three segments of €0.33 at a rate of `0.19` are taxed €0.19 (19% of €0.99), not 3 x €0.06.
- Reservation holding fee, when present, is taxed at the first segment's rate (consistent with the session fee).

The final session cost is the sum of all segment costs. A background job checks active sessions every minute for tariff boundary crossings. Each per-segment snapshot is stored in `session_tariff_segments`.

An energy-threshold tariff applies once the session has delivered at least its threshold. With split billing on, a new segment at that tariff starts when the session crosses the threshold, so only the energy after it is billed at the threshold price. When a group has several thresholds, the highest threshold the session reached applies. Without split billing, the tariff that applied at the session start prices the whole session, and energy-threshold tariffs are never billed.

## Payment on a Free Start

With split billing on, a session can move to any tariff of its group. A session that starts on a free tariff in a group that also has a paid tariff is treated as paid from the start:

- A credit card session gets the payment hold at the start, as on a paid tariff.
- The portal requires a payment method before the driver starts.
- A guest pays at checkout.

When a session that started free moves to a paid tariff, for example one added to the group after the start, the payment check runs at that moment. A credit card session gets the hold. A guest who started free without a credit card hold is stopped.

## Next Steps

- [Tariff Restrictions](https://www.evtivity.com/docs/csms/tariff-restrictions)
- [Session Page](https://www.evtivity.com/docs/csms/session-page)
- [Prices, Tax and Currency](https://www.evtivity.com/docs/csms/pricing-tax)
