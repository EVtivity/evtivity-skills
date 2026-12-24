Generated from https://www.evtivity.com/docs/csms/local-controller-held-messages. Do not edit.

# Held Transaction Messages

Find out why the CSMS refused a transaction message a Local Controller holds, and have the controller send it again.

When the CSMS refuses a transaction message of a member three times, the controller does not discard it. It holds the message and sends nothing more for it until you retry.

The controller page then shows, above the **Details** tab content, how many transaction messages are held, with each station, its count and the time of its oldest held message.

## Before You Start

- You need `stations:write` and `settings.stationConfig:write`.
- The controller is connected to the CSMS.

## Send the Held Messages Again

1. Open the station page of each listed station and check its OCPP log for the refused messages.
2. Fix the cause, for example a missing tariff or a deleted RFID card.
3. On the controller page, click **Retry Held Messages**.
4. Click **Retry Held Messages** in the dialog.

## What You'll See

The message **The controller sends N messages again** appears, and the held list clears once the CSMS accepts them. Retrying needs `stations:write`, `settings.stationConfig:write` and a connected controller.

![Details tab of a Local Controller with the list of held messages and the Retry Held Messages button](https://www.evtivity.com/screenshots/csms/local-controller-held.png)

## Keep a Record

To keep a record, open **Refused Messages** on the controller's admin page. In EVtivity mode, open that page first as described in [EVtivity Mode](https://www.evtivity.com/docs/csms/local-controller-evtivity-mode#step-3-start-the-controller). Then click **Export JSON**. After an export, you can delete the exported messages there with the admin password. The controller cannot send deleted messages to the CSMS any more.

## Next Steps

- [Local Controller Offline Operation](https://www.evtivity.com/docs/csms/local-controller-offline)
- [When the Controller's Storage Fills Up](https://www.evtivity.com/docs/csms/local-controller-storage)
- [Local Controller Troubleshooting](https://www.evtivity.com/docs/csms/local-controller-troubleshooting)
