Generated from https://www.evtivity.com/docs/portal/guest-session. Do not edit.

# Guest Session Page

What the tracking page of a guest session shows, when the session expires, and what the receipt contains.

This page lists what a guest sees while charging and after the session.

## Session Tracking

After starting, you are redirected to a session tracking page at `/guest-session/:sessionToken`.

The session token is stored in the URL. You do not need an account to access this page - anyone with the URL can view the session status. Bookmark the page or keep the browser tab open to monitor your session.

The page shows:

- **Session status** - current state of the charging session
- **Live stats** - duration, energy delivered, and estimated cost (updates every 5 seconds). The cost includes tax and reads **Estimated cost (incl. tax)**, then **Total cost (incl. tax)** when the session ends, when the tariff has tax.
- **Power chart** - real-time power output graph (updates every 10 seconds)
- **Stop Charging** - tap to end the session early

### Session Statuses

| Status              | Meaning                                                |
|---------------------|--------------------------------------------------------|
| Waiting for payment | Payment not confirmed yet |
| Starting charger... | Command sent to station, waiting for transaction to begin |
| Charging            | Active energy delivery                                 |
| Idle                | EV is connected but not drawing power                  |
| Completed           | Session ended normally                                 |
| Failed              | Session could not start or encountered an error        |
| Expired             | Session token expired before charging began            |

A session that ends with a fault shows as Failed with "This session ended with a fault and was not billed." Its card hold is cancelled.

## Session Token Expiry

Each guest session has a 15-minute token that starts when you initiate the session. If the charging station does not begin the transaction within 15 minutes, the session expires automatically. Any pre-authorization hold on your card is cancelled.

## Receipt

After a paid session, a receipt is sent to the email address you entered at checkout. The receipt includes:

- Transaction ID
- Energy delivered (Wh)
- Session duration
- Total cost, labeled "incl. tax" when the tariff has tax
- Start and end timestamps

## Next Steps

- [Pay as a Guest](https://www.evtivity.com/docs/portal/guest-checkout): pay by credit card without an account.
- [Registration and Authentication](https://www.evtivity.com/docs/portal/registration): create your driver account.
