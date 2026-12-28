Generated from https://www.evtivity.com/docs/csms/token-prepaid. Do not edit.

# Prepaid RFID Cards

Give an RFID card a balance that pays for its sessions.

At the end the RFID card holds a balance that pays for its sessions.

## Before You Start

- You have the `tokens:write` permission.
- The token exists and belongs to no fleet. An RFID card of a fleet holds no prepaid balance.

## Set the Balance

1. Navigate to **Tokens** and open the token.
2. Click **Edit** on the **Details** tab.
3. Check **Prepaid RFID card** and enter the **Prepaid balance** in the company currency.
4. Click **Save**.

## Add Money

To load money on a prepaid RFID card, use **Add Money**. Change the **Prepaid balance** field only to correct it.

1. Open the token and select the **Details** tab.
2. Click **Add Money**.
3. Enter the **Amount to Add** and confirm.

The amount is added to the stored balance, so a session that ends at the same moment is not lost. Example: the balance is 12.50 and you add 20.00. A session of 4.30 ends while the dialog is open. The balance is then 12.50 - 4.30 + 20.00 = 28.20.

A session that runs keeps the limit it started with.

![Details tab of a prepaid RFID card with its prepaid balance and Sessions at Once](https://www.evtivity.com/screenshots/csms/token-detail.png)

## How the Balance Is Used

The station asks for the balance before every charge, and the CSMS debits the cost of each session from it when the session ends. When a session's cost reaches the credit it started with and the station keeps charging, the CSMS stops the session.

## Notices to the Driver

The driver gets two notices from the **Prepaid RFID Cards** group on the Driver Events tab ([Driver Events](https://www.evtivity.com/docs/csms/notifications-driver-events)):

- `prepaid.LowCredit` - a debit took the balance below the low credit threshold. Each drop below the threshold sends it once. You set the threshold on the Prepaid Cards tab of the [Payment settings](https://www.evtivity.com/docs/csms/settings-payments#prepaid-cards).
- `prepaid.CreditExhausted` - the CSMS stopped a session because its prepaid credit ran out. The station also shows a short message on its screen, which you edit with the station messages in [Settings](https://www.evtivity.com/docs/csms/settings-station-messages).

Both notices name the RFID card by the last four characters of its number.

## Next Steps

- [Token Page and Statuses](https://www.evtivity.com/docs/csms/token-page)
- [Payment Settings](https://www.evtivity.com/docs/csms/settings-payments)
- [Driver Events](https://www.evtivity.com/docs/csms/notifications-driver-events)
