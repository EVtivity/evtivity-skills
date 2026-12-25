Generated from https://www.evtivity.com/docs/portal/vehicles. Do not edit.

# Vehicles

Add vehicles to your account for estimated miles driven, and charge by plugging in with Autocharge.

Adding a vehicle to your account enables the Portal to estimate miles driven from energy consumed during charging sessions. Open the Vehicles page from **Account** > **Vehicles**, or tap the **Vehicles** card on the Home page. Vehicles is one of the default Home cards; drivers choose their shortcuts under **Account** > **Home Page**.

![Vehicles page with a Tesla Model 3 and the form to add a vehicle](https://www.evtivity.com/screenshots/portal/vehicles.png)

## Before You Start

- You are signed in to the Portal. See [Sign In](https://www.evtivity.com/docs/portal/sign-in).
- Know the make and model of your vehicle.

## Why Add a Vehicle

Without a vehicle, the Portal estimates distance with a default of 3.5 mi/kWh. With your vehicle, it uses the efficiency of that model. The estimate shows in:

- **Activity page** - the Distance metric in the bar chart shows the estimated distance for the selected month, in miles or km
- **Session list** - each session row displays the estimated distance alongside duration and cost
- **Monthly Statement** - the itemized table includes a distance column with per-session and total estimates

These estimates help you track how far your EV travels on the energy you consume.

## Adding a Vehicle

1. Open **Account** > **Vehicles**, or tap the **Vehicles** card on the Home page.
2. Enter the make, model, and optional year. The year goes from 1990 to next year.
3. Optionally choose the color and the body type.
4. Tap **Add Vehicle**.
5. The system looks up the vehicle's efficiency in a built-in list of 24 common EVs. It includes Tesla Model 3, Chevy Bolt, Nissan Leaf, BMW i4, Ford Mustang Mach-E, Hyundai Ioniq 5, and others. An entry for the year of your vehicle comes first. Without one, the entry for the make and model of any year applies.
6. If no match is found, a default efficiency of 3.5 mi/kWh is used.

## Color and Body Type

Each vehicle card has a **Color** and a **Body Type** selector (**Sedan**, **Hatchback**, **SUV**, **Pickup Truck**, **Van**, **Box Truck**, **Bus** or **Semi Truck**). A change saves at once; **Not Set** removes the value. While you charge, the operator's site map can show your car in this color and shape.

## How Miles Are Calculated

The Portal multiplies session energy by vehicle efficiency to estimate miles driven.

**Example**: A 35 kWh session with a vehicle rated at 3.5 mi/kWh produces an estimate of 122.5 miles.

The formula is: `energy (kWh) x efficiency (mi/kWh) = estimated miles`.

If you have more than one vehicle on your account, the Portal uses the most-recently-added one for the distance estimate. To use another vehicle for the estimate, delete that vehicle and add it again. It is then the most recently added one.

## Where Miles Appear

- **Activity bar chart** - select the Distance metric to see the total estimated distance for the month
- **Session list** - each row shows miles alongside duration and cost
- **Monthly Statement** - the itemized table includes a distance column, and the totals row sums it for the month

## Autocharge

Autocharge (charge by plugging in) starts charging on your account when you plug the vehicle in, without an RFID card or the app. It is available where the operator turned it on.

1. Charge once with your RFID card or the app at a charger that reads the vehicle id. The session detail then shows the **Vehicle ID** card with the id and "Captured from the charger".
2. Tap **Use This Vehicle for Plug-In Charging**, choose one of your vehicles or a new one, and keep **Autocharge** on.
3. The next time you plug in, charging starts on its own. You get a notice each time, with a link to the Vehicles page.

The Vehicles page shows each vehicle's VIN and EVCCID, where a charger last read them (**Last Seen**), and the **Autocharge** switch. Turn it off to stop charging by plugging in. If the operator blocked Autocharge for a vehicle, the switch cannot be turned on; contact the operator.

## Deleting a Vehicle

To remove a vehicle, open the Vehicles page, tap the delete button next to the vehicle, and confirm. If you delete your only vehicle, the Portal reverts to the default 3.5 mi/kWh for distance estimates.

## Next Steps

- [Activity](https://www.evtivity.com/docs/portal/activity): see your charging month by month.
- [RFID Cards](https://www.evtivity.com/docs/portal/rfid-cards): tap an RFID card to charge.
- [Start a Charging Session](https://www.evtivity.com/docs/portal/charging): start a charging session.
