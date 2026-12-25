Generated from https://www.evtivity.com/docs/portal/station-page. Do not edit.

# Station Detail Page

What the station page shows: the station, the price, the connectors and what each status color means.

The station detail page at `/start/:stationId` shows everything you need to start a session.

For a unit, the page opens at `/start/:stationId?unit=<unit id>`. It shows the unit name at the top with the station ID below it, and the EVSE grid shows only the connectors of that unit. The favorites star and **Notify Me When Free** apply to that unit. A QR code of a connector opens the page with that connector's unit named at the top. Starting, the session and billing stay with the station and its connector, as at any other station.

![Station detail page of a unit](https://www.evtivity.com/screenshots/portal/portal-charger-unit.png)

## Station Information

- **Station ID and site name** - displayed at the top of the page
- **Online/offline status** - indicator showing whether the station is communicating with the CSMS
- **Hours of Operation** - the opening hours the operator entered. Unless they read as always open, the page adds "It is now 9:40 PM at this site. Check that it is open before you start."
- **Address** - tap to view the [Location Detail](https://www.evtivity.com/docs/portal/location-detail) page with map and popular times
- **Site contact information** - shown when the operator marks the contact as public
- **Favorites star** - shows whether the station is in your [Favorites](https://www.evtivity.com/docs/portal/favorites). Tap **Add to Favorites** or **Remove from Favorites** to change it
- **Report Issue** - link to create a support case about this station, shown while the operator has Support turned on

## Pricing

The **Prices** section shows what a session costs you here, before you start. The price is the one the operator assigned to your driver group, or the default. The section names every part the tariff has:

| Part | Unit | When it applies |
|---|---|---|
| **Energy** | per kWh | For the energy delivered |
| **Charging time** | per minute | While the session runs |
| **Start fee** | flat | Once per session |
| **Idle fee** | per minute | After charging has ended while the car stays plugged in. The section names the minutes before it starts. |
| **Reservation fee** | per minute | Only with a reservation: from its start until you start charging or it expires |

**Example**: Energy $0.45/kWh, Start fee $1.00 and Idle fee $0.40/min, starting 10 minutes after charging has ended. You charge 20 kWh and unplug 25 minutes after charging ended. You pay 20 x $0.45 + $1.00 + 15 x $0.40 = $16.00 plus tax, if the prices exclude it.

Below the prices of the moment stand:

- The price that follows within the next 12 hours, for example "From 5:00 PM: $0.68/kWh".
- The amount held on your credit card at the start. You pay the prices shown, and the rest is released.
- **Show all prices**, with the number of other periods. Tap it for the prices of other times, days, seasons and holidays. Only prices that can apply to a session at this station are listed.

When the prices cannot be loaded, the section says so and offers to load them again.

Prices are shown excluding or including tax, depending on your **Show prices** choice in [Personal Info](https://www.evtivity.com/docs/portal/personal-info#show-prices) or, until you choose, the operator default. When the tariff has tax, a note below the price says which one you see. It reads, for example, "Prices include 19% tax" or "Prices exclude 19% tax, which is added to the amount charged". Prices show 2 to 4 decimals, so a price such as 0.357 per kWh is not rounded. The pricing section appears once the Portal knows which display applies.

When a price applies only at certain times, a line says when, for example "Sat, Sun all day" or "Holiday rate". Times are local time at the site, and a note names the place, for example "Times are local time in Denver". If the site is in free vend mode, the section shows **Free charging at this site** instead of a price.

When the price can change during the session, a note says so. It reads: "The price can change during the session (time of day, day or energy charged)". This happens when the operator bills each tariff change separately and the station has tariffs for other times or amounts of energy. Otherwise the note reads "The price at the start applies to the whole session."

A tariff shows as free when all its prices are zero, whatever its tax rate.

Your tariff can limit the charging current. At an AC charger the operator manages with load management, the price then shows the limit too, for example "Max 16 A per phase". Your session charges at no more than that current.

When a station has AC and DC EVSEs with different prices, the pricing section shows the AC and DC prices side by side. The prices of the port you chose come first. On a station whose EVSEs are all AC or all DC, it shows that price. Each kind lists its parts. The station shows as free only when charging is free at both kinds, and the payment method follows the EVSE you pick.

## EVSE Grid

The EVSE grid shows every port (EVSE) at the station. Each tile displays:

- **Status badge** - color-coded availability status of the port
- **One line per connector** - the connector face, its type (J1772, Type 2, CCS1, CCS2, CHAdeMO, NACS and other standards), its maximum power in kW and current in amps. A port with two connectors, such as CCS1 and CHAdeMO, shows two lines. The port charges one vehicle at a time through any of its connectors.
- **Port number** - the physical port identifier on the station

### Connector Status Colors

| Status       | Color  | Meaning                                    |
|--------------|--------|--------------------------------------------|
| Available    | Green  | Ready for use, no cable detected           |
| Charging | Blue | Active charging session in progress |
| Plugged In | Blue or cyan | A cable is plugged in, and no session is charging |
| Unplug to Finish | Violet | Session ended, cable still connected |
| Preparing    | Cyan   | Cable connected, waiting for authorization |
| Reserved     | Orange | Held by a reservation until the time shown |
| Paused by the Car, Paused by the Charger | Yellow | The session goes on without charging, paused by the car or by the charger |
| Faulted      | Red    | Hardware or communication error            |
| Unavailable  | Red    | Taken out of service by operator           |

### Station Unavailable

When the whole station is unavailable, the page shows "This station is unavailable right now. Try another station." and no connector tile can be selected. This happens when the operator disabled the station, a firmware install is running or failed, or the station reports a fault. A single faulted connector blocks only that connector.

## Next Steps

- [Start a Charging Session](https://www.evtivity.com/docs/portal/charging): start a charging session.
- [Location Detail](https://www.evtivity.com/docs/portal/location-detail): see the hours, the map and the popular times of a site.
- [Favorites](https://www.evtivity.com/docs/portal/favorites): save the stations you use most.
