Generated from https://www.evtivity.com/docs/csms/load-management-capacity. Do not edit.

# Capacity and Continuous Load

Which share of a breaker or fuse rating load management uses, by country, and when to change it.

EV charging is a continuous load: a car can draw its full current for hours. A panel, circuit or unit box carries its **Continuous Load (%)** of its breaker or fuse rating continuously. The percent is a whole number from 50 to 100. Leave it empty to use the default of the site's country, which the site's **Country** field sets.

| Where the site is | Default | Standard |
|---|---|---|
| United States, Canada, every other country not listed below, and a site without a known country | 80 percent | NEC 210.20(A), 215.2 and 625.41, CEC Rule 8-104 |
| IEC countries: the CENELEC members (such as Germany, France, the United Kingdom, Switzerland and Norway), Australia and New Zealand | 100 percent | IEC 60364-4-43, clause 433.1, and its national adoptions |

The usable continuous current is the rating times the percent. For example, a 40 A breaker at 80 percent allows 32 A (40 A x 0.8). The same breaker at 100 percent allows 40 A.

A transformer has no **Continuous Load (%)**. Its **Loading Limit (%)** sets its share.

Changing the site's **Country** recomputes the capacity of every panel and circuit of the site that uses the default.

## When to Change the Default

- North America: set 100 only when the breaker and the panel it sits in are listed for 100 percent continuous load (UL 489, the NEC 210.20(A) exception, CEC Rule 8-104). A breaker alone is not enough. The listing covers the breaker in its enclosure.
- IEC countries: your installer may set a lower value in two cases. The first is when the breaker runs hotter than its reference temperature. The second is when breakers are grouped in one enclosure and the panel builder declares a rated diversity factor below 1 (IEC 61439).

## DC Chargers Draw More Than They Deliver

A limit in kW is what a DC charger may deliver to the car. The charger loses power when it converts AC to DC, so it draws an estimated 4 to 8 percent more from the grid than its limit. **Above Its Limit** does not show for so small a difference.

- At a **Continuous Load (%)** of 80, this extra draw stays below the breaker rating.
- At 100 percent, the default in IEC countries, enter a **Safety Margin (kW)** on each panel that feeds DC chargers.

Example: a 400 A panel in Germany carries 400 A x 230 V x 3 = 276 kW at 100 percent. With a **Safety Margin (kW)** of 21, load management shares 255 kW. DC chargers that lose 8 percent then draw 255 kW x 1.08 = 275.4 kW, which stays within 276 kW.

## Ratings You Enter

Load management assumes every charger is installed to code, at most the continuous capacity of its branch circuit. So an EVSE without a rating counts at the continuous capacity of its circuit.

The Min Power values of all DC stations under a circuit, panel, transformer or DC unit fuse must fit its continuous capacity together. The CSMS checks this when you save Min Power and refuses a value that does not fit with `LOAD_MIN_POWER_EXCEEDS_CAPACITY`. When a capacity is lowered later, DC sessions that do not fit are paused at 0 W until power frees up.

> **Warning:**
>
> Load management works only within the ratings you enter. A breaker or fuse rating entered higher than the installed one can overload a conductor. Enter the rating printed on the installed breaker or fuse.

## Next Steps

- [Electrical Hierarchy](https://www.evtivity.com/docs/csms/load-management-electrical): How transformers, panels and circuits limit the power of a site.
- [Set Up Load Management](https://www.evtivity.com/docs/csms/load-management-setup): Create the electrical hierarchy of a site and turn load management on.
- [How Load Management Shares Power](https://www.evtivity.com/docs/csms/load-management-sharing): How load management splits the power between the charging cars, and the floor no charging car goes below.
