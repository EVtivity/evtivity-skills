Generated from https://www.evtivity.com/docs/portal/station-page. Do not edit.

# Station Detail Page

What the station page shows: the station, the price, the connectors and what each status color means.

The station detail page at `/start/:stationId` shows everything you need to start a session.

For a unit, the page opens at `/start/:stationId?unit=<unit id>`. It shows the unit name at the top with the station ID below it, and the EVSE grid shows only the connectors of that unit. The favorites star and **Notify Me When Free** apply to that unit. A QR code of a connector opens the page with that connector's unit named at the top. Starting, the session and billing stay with the station and its connector, as at any other station.

![Station detail page of a unit](https://www.evtivity.com/screenshots/portal/portal-charger-unit.png)

## Station Information

- **Station ID and site name** - displayed at the top of the page
- **Online/offline status** - indicator showing whether the station is communicating with the CSMS
- **Address** - tap to view the [Location Detail](https://www.evtivity.com/docs/portal/location-detail) page with map and popular times
- **Site contact information** - shown when the operator marks the contact as public
- **Favorites star** - shows whether the station is in your [Favorites](https://www.evtivity.com/docs/portal/favorites). Tap **Add to Favorites** or **Remove from Favorites** to change it
- **Report Issue** - link to create a support case about this station, shown while the operator has Support turned on

## Pricing

The pricing section displays the resolved tariff for your account. This is the price the operator has assigned based on your driver group or the default tariff. Pricing components may include per-kWh rates, per-minute rates, flat fees, or a combination.

Prices are shown excluding or including tax, depending on your **Show prices** choice in [Personal Info](https://www.evtivity.com/docs/portal/personal-info#show-prices) or, until you choose, the operator default. When the tariff has tax, a note below the price says which one you see. It reads, for example, "Prices include 19% tax" or "Prices exclude 19% tax, which is added to the amount charged". Prices show 2 to 4 decimals, so a price such as 0.357 per kWh is not rounded. The pricing section appears once the Portal knows which display applies.

When the resolved tariff has time-of-day or other restrictions, a one-line summary appears below the rate, for example "Mon, Tue, Wed 09:00-17:00" or "Holiday rate". For a time or day restriction, the summary names the timezone of the time window, for example "Times in Europe/Berlin". If the site is in free vend mode, the section shows **Free charging at this site** instead of a rate.

When the price can change during the session, a note says so. It reads: "The price can change during the session (time of day, day or energy charged)". This happens when the operator bills each tariff change separately and the station has tariffs for other times or amounts of energy.

A tariff shows as free when all its prices are zero, whatever its tax rate.

Your tariff can limit the charging current. At an AC charger the operator manages with load management, the price then shows the limit too, for example "Max 16 A per phase". Your session charges at no more than that current.

When a station has AC and DC EVSEs with different prices, the pricing section shows the AC and DC prices side by side. On a station whose EVSEs are all AC or all DC, it shows that price. Each kind lists its energy, time, session fee and idle fee. The station shows as free only when charging is free at both kinds, and the payment method follows the EVSE you pick.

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
| Occupied | Blue | In use, or a cable is plugged in |
| Finishing | Violet | Session ended, cable still connected |
| Preparing    | Cyan   | Cable connected, waiting for authorization |
| EV Connected | Cyan   | Cable connected to the vehicle             |
| Reserved     | Orange | Held by a reservation until the time shown |
| Suspended EV, Suspended EVSE | Yellow | Session paused by the vehicle or the station |
| Faulted      | Red    | Hardware or communication error            |
| Unavailable  | Red    | Taken out of service by operator           |

### Station Unavailable

When the whole station is unavailable, the page shows "This station is unavailable right now. Try another station." and no connector tile can be selected. This happens when the operator disabled the station, a firmware install is running or failed, or the station reports a fault. A single faulted connector blocks only that connector.

## Next Steps

- [Start a Charging Session](https://www.evtivity.com/docs/portal/charging): start a charging session.
- [Location Detail](https://www.evtivity.com/docs/portal/location-detail): see the hours, the map and the popular times of a site.
- [Favorites](https://www.evtivity.com/docs/portal/favorites): save the stations you use most.
