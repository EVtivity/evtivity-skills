Generated from https://www.evtivity.com/docs/csms/local-controller-storage. Do not edit.

# When the Controller's Storage Fills Up

How long a Local Controller can store messages during an outage, and what it drops when its storage is full.

The controller uses up to 2048 MB for its store by default. That holds about 12 days of messages for 20 EVSEs that report every 10 seconds. When an outage lasts longer:

- **At the limit**, the controller drops some of the meter updates of each transaction. It never drops the start or the end of a transaction. The stations stay connected, and the controller still stores new messages.
- **When the gateway's disk is full**, the controller closes the connection of a station whose transaction message it cannot store, for 60 seconds at a time. The other stations stay connected, and the power limits stay in force.

In EVtivity mode, the **Security** tab of the controller's own connection shows the security events `StoreQuotaHigh` (80 percent used), `TransactionEventDropped` and `TransactionEventNotStored`. In Universal mode, the **Store** row on the admin page **Status** page shows the size and how many meter updates were dropped.

> **Warning:**
>
> Until the messages are delivered, the gateway holds the only copy of these transaction records. A power loss does not harm them, but a broken or stolen gateway loses them. Keep the gateway in a locked place, with free disk space well above 2048 MB.

## Next Steps

- [Held Transaction Messages](https://www.evtivity.com/docs/csms/local-controller-held-messages)
- [Local Controller Offline Operation](https://www.evtivity.com/docs/csms/local-controller-offline)
- [Local Controller Troubleshooting](https://www.evtivity.com/docs/csms/local-controller-troubleshooting)
