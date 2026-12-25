Generated from https://www.evtivity.com/docs/portal/rfid-cards. Do not edit.

# RFID Cards

Add and manage RFID cards for tap-to-charge at charging stations.

With an RFID card you start a charging session by tapping the card on the station's card reader. You do not need to open the Portal.

Open the RFID Cards page from **Account** > **RFID Cards**, or tap the **RFID Cards** card on the Home page. RFID Cards is one of the default Home cards; drivers choose their shortcuts under **Account** > **Home Page**.

![RFID Cards page](https://www.evtivity.com/screenshots/portal/rfid-cards.png)

## Before You Start

- You are signed in to the Portal. See [Sign In](https://www.evtivity.com/docs/portal/sign-in).
- You have an RFID card with its number printed on it.
- Your operator lets drivers manage their own RFID cards.

## How RFID Charging Works

1. Tap your RFID card on the card reader built into the charging station.
2. The station sends the card number to the CSMS for authorization.
3. If the card is active and linked to your account, the CSMS authorizes the session.
4. The station starts charging. The session appears in your Activity page like any other session.

This flow does not require opening the Portal or scanning a QR code. It is useful when you charge at the same station regularly or prefer a physical token over a phone.

### RFID Compared With App-Based Charging

With RFID, you tap the card and the station starts automatically. You do not select a connector or payment method - the station uses the connector where the cable is plugged in, and your default payment method on file.

With app-based charging, you select a specific connector, choose a payment method, and see pricing before starting.

## Adding an RFID Card

1. Open **Account** > **RFID Cards**, or tap the **RFID Cards** card on the Home page.
2. Tap **Add RFID Card**.
3. Enter the card number printed on your RFID card. The number has 4 to 64 letters, digits or dashes. You can type it with the spaces printed on the RFID card. Choose the **RFID card type** (ISO14443 for most cards) and tap **Add**. A MAC address (12 hexadecimal digits) or a 17-character vehicle identification number is a vehicle id, not a card number: add it to your vehicle on the Vehicles page instead.
4. The card is added in an active state and ready to use.

In the portal you can also enter an optional **Label** when you add a card.

Duplicate card numbers are rejected. Each card number can only be linked to one account. Adding a card you turned off earlier turns it back on.

Card numbers match regardless of letter case: `04A1B2C3` and `04a1b2c3` are the same card, so a number that differs from a registered one only in letter case is rejected too.

## Managing RFID Cards

- **Toggle active/inactive** - turn a card's toggle off and confirm with **Deactivate** to disable it, or turn it on to reactivate it. When a card is deactivated, the station rejects authorization attempts with that card. You can reactivate a card you turned off at any time.
- **Rename** - select **Rename RFID Card** (the pencil button in the portal) to give a card a label of up to 100 characters, such as "Company RFID card". The label shows in place of the masked number, with the number below it. Leave it empty to show the card number again. The operator can set the label too, and you can rename a card the operator deactivated.
- **Deactivated by the operator** - a card the operator deactivated shows this note and its toggle is locked. Contact the operator to reactivate it.
- **Expired** - a card past the expiry the operator set shows **Expired**. Stations reject it.
- **Masked display** - card numbers are displayed with partial masking for security.
- **No delete** - the Portal does not delete cards. Deactivate a card you no longer use.

## Deactivated RFID Cards

When you tap a deactivated card on a station reader, the station sends an authorization request to the CSMS. The CSMS rejects the request because the card is inactive. The station displays an authorization failure and does not start charging.

## Fleet RFID Cards

A fleet you belong to can give you one of its RFID cards. The card shows in your list with "Managed by" and the fleet name. You charge with it like with your own cards, but you cannot rename it, turn it off, or remove it. Contact your fleet to change it.

While your operator has fleet management turned off, a fleet RFID card shows no fleet name. Instead, a note says that stations refuse the card right now. You still cannot change the card. Contact your operator if you need to charge with it.

## When the Operator Manages Your Cards

Your operator can choose to manage RFID cards for you. The RFID Cards page then lists your cards with a note, and shows no **Add RFID Card**, rename or toggle. To add, change or remove a card, or to block a lost card, contact the operator.

## System Integration

Added cards appear as driver tokens with the type you chose. Operators can also see and manage these tokens from the CSMS Tokens page. Cards are shared between portal self-service and operator management - changes made by either side take effect immediately.

## Next Steps

- [Start a Charging Session](https://www.evtivity.com/docs/portal/charging): start a charging session.
- [Sessions and Receipts](https://www.evtivity.com/docs/portal/sessions): read the receipt of a session.
- [Vehicles](https://www.evtivity.com/docs/portal/vehicles): add your vehicle and charge by plugging in.
