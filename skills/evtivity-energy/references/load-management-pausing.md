Generated from https://www.evtivity.com/docs/csms/load-management-pausing. Do not edit.

# Pausing and Resuming Cars

Which car load management pauses when the power does not reach every car, and when it resumes.

A limit point is a circuit, panel, transformer or unit fuse of the site. A floor is the least a charging car gets. See [How Load Management Shares Power](https://www.evtivity.com/docs/csms/load-management-sharing).

## When Cars Do Not Fit: Pausing

When the floors of the charging cars do not fit a limit point, load management pauses sessions until the rest fit:

1. It pauses the session with the lowest station **Priority** first.
2. Under Priority Based, among sessions of equal station priority, it pauses the session with the lowest tariff **Load Management Priority** first.
3. Among sessions of equal rank, it pauses the one that started last.
4. It pauses as many sessions in one cycle as the shortfall needs.

A paused session gets 0 A (0 W on DC). The session stays open: the car stays plugged in and the session continues when it resumes. Station priority decides the pause order in every strategy, also while the **Priority** field is hidden. Tariff priority counts under Priority Based only.

Example: a circuit in Germany has a 32 A breaker on a 230 V three-phase supply. Load management uses 100 percent of it, the default for Germany, 32 A per phase (22.08 kW). Five three-phase cars need 5 x 6 A = 30 A, which fits, so they share 32 A at 6.4 A each. A sixth car would need 36 A, more than 32 A. Load management pauses the newest session of the lowest priority, and five cars keep charging.

The same holds on a North American 240 V single-phase circuit with a 40 A breaker at the default of 80 percent: 32 A continuous fits five cars at 6 A (30 A), and a sixth is paused.

## Resuming and the 15-Minute Hold

A paused session resumes as soon as its floor fits again:

1. The session with the highest station priority resumes first, and under Priority Based, then the highest tariff priority.
2. Among sessions of equal rank, the one that started first resumes first.

A paused session stays paused for at least 15 minutes. It resumes earlier only when another session under the same top-level panel or transformer ends and frees power. The hold protects cars that fail to resume after repeated pauses. A 2024 study by Brinkel and others found that about a third of the car models tested did not resume after a pause. The ElaadNL 2025 smart charging test also pauses for at least 15 minutes.

The hold does not apply when load management paused the car only because a station did not confirm its limit. That car resumes as soon as enough power is free.

## A Station That Ignores a Pause

Some stations keep a car at 6 A when they receive a 0 A limit. Load management reads the first meter reading after the pause is in force. When the paused car still draws more than 1 A on any phase (AC) or more than 1 kW (DC), load management ends the session with `RequestStopTransaction`. The driver gets the usual session receipt.

A stop that the station refuses or does not answer is sent again after a wait (30 seconds, doubling up to 5 minutes). Until the station ends the session, it counts at its full rating.

## Next Steps

- [Station Priority, Minimum Power and Balancing](https://www.evtivity.com/docs/csms/load-management-stations): Set which stations keep their power longest, the least power of a DC session, and how a station shares its limit.
- [Tariffs and Load Management](https://www.evtivity.com/docs/csms/load-management-tariffs): How the max current and the priority of a tariff change the power a car gets.
- [When a Station Does Not Confirm Its Limit](https://www.evtivity.com/docs/csms/load-management-unconfirmed): How load management counts a station whose limit is late, refused or not followed, and when it alerts you.
