Generated from https://www.evtivity.com/docs/csms/pricing-create. Do not edit.

# Create Pricing Groups and Tariffs

Create a pricing group, its default tariff, more tariffs, and the holiday dates.

At the end you have a pricing group with a default tariff, ready to assign.

## Before You Start

- You have the `pricing:write` permission.
- The company currency and the tax calculation method are set. See [Company Settings](https://www.evtivity.com/docs/csms/settings-company).

## Create a Pricing Group

1. Navigate to **Pricing** in the sidebar.
2. Click **Create Pricing Group**.
3. Enter a name and optional description.
4. Optionally mark it as the default group (used when no other assignment matches). Only one pricing group can be the default. Marking a second group as the default is refused with `409 PRICING_GROUP_DEFAULT_EXISTS`.
5. Click **Create**.

![Create Pricing Group form with the name, description and default group setting](https://www.evtivity.com/screenshots/csms/pricing-create.png)

## Create a Tariff

1. Open a pricing group detail page.
2. Click **Create Tariff** in the Tariffs tab.
3. Enter the tariff name.
4. Set rate components. Prices are entered excluding or including tax, as the tax calculation method in Settings > Company Info sets (see [Prices, Tax and Currency](https://www.evtivity.com/docs/csms/pricing-tax)). The labels say which, for example **Price per kWh (excl. tax)** or **Price per kWh (incl. tax)**:
   - **Price per kWh**
   - **Price per minute**
   - **Price per session**, a flat fee per session
   - **Idle Fee (Per Min)**, charged per minute after the idle grace period. The first idle minutes of the session are free. It counts only while the EV pauses charging itself, not while the station pauses it or in a fault.
   - **Reservation Fee (Per Min)**
   - **Tax Rate (%)**, in percent, for example 19 for 19%. Leave it empty for no tax.
5. Select the **Tariff Type**. **Default (no restrictions)** creates the default tariff of the group. Any other type adds a restriction that controls when the tariff applies.
6. Click **Create**.

An incomplete time, season or energy threshold shows a message at its field. The form asks once more before it saves a tariff that is probably a slip:

- An unusually high price: more than 100 per kWh or per minute, or more than 1,000 per session.
- A tax rate below 1 percent. Enter 19 for 19 percent, not 0.19.
- A tariff without tax in a group whose default tariff has tax.

Click **Save Anyway** when the value is right.

![Create tariff with charging type and site availability](https://www.evtivity.com/screenshots/csms/tariff-create.png)

## Default Tariff

A pricing group with active tariffs needs exactly one active default tariff, and the default has no restrictions. It applies whenever no tariff with restrictions matches, so every time of day and every amount of energy has a price.

- The CSMS derives the default: the active tariff without restrictions is the default tariff of the group. You do not set it separately.
- Create the default tariff first. A tariff with restrictions in a group without a default is refused.
- While other tariffs of the group are active, you cannot deactivate the default, add restrictions to it, or delete it. Deactivate or delete the other tariffs first.

These changes are refused with `409 TARIFF_DEFAULT_REQUIRED`. The tariff form explains the rule below the **Tariff Type** field.

## Holidays

Click **Manage Holidays** on the pricing list page to configure holiday dates.

![Holidays page with the configured holiday dates](https://www.evtivity.com/screenshots/csms/pricing-holidays.png)

Add individual holidays or use bulk add to import multiple dates. Holiday tariffs (priority 40) apply on these configured dates. Each date must be unique. Holiday create, update, and delete actions are recorded in the pricing audit log.

## Next Steps

- [Tariff Restrictions](https://www.evtivity.com/docs/csms/tariff-restrictions)
- [Which Pricing Group Prices a Session](https://www.evtivity.com/docs/csms/pricing-assignment)
- [Station Tariff (OCPP 2.1)](https://www.evtivity.com/docs/csms/station-tariff)
