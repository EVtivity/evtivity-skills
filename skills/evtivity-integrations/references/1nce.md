Generated from https://www.evtivity.com/docs/integrations/1nce. Do not edit.

# Connect 1NCE

Connect your 1NCE account to the CSMS and learn which data it delivers.

The 1NCE card reads the SIM status, the data quota, sessions from network events and SIM alerts through the 1NCE Management API. 1NCE Insights is not needed.

## Before You Start

- You need `settings.integrations:write` and access to every site.
- You can open the 1NCE Portal of your account.

## 1. Create an API Client

In the 1NCE Portal, open **Account > Management API Access** and create an API client.

## 2. Enter the Account

1. Turn on **Enable 1NCE**.
2. Enter the **Client ID**: 1 to 128 printable characters without spaces or colons.
3. Enter the **Client Secret**.
4. Click **Save**.

The CSMS stores the client secret encrypted. No user can read it back: the field shows **Configured** when a secret is stored. It never appears in logs, and the settings audit log records it as `<redacted>`.

## 3. Test the Connection

Click **Test Connection**. It uses the saved values, so save your changes first. On success it shows **Connected. The account has N SIMs.**

Test Connection runs at most 6 times a minute. While 1NCE asks the CSMS to slow down, the test answers `429 SIM_PROVIDER_RATE_LIMITED` with the time to wait.

## 1NCE Data

- Sessions come from the SIM's network events: the start and the end of each data session.
- The CSMS fetches 1NCE sessions up to 7 days back. Refresh periods older than that are disabled for a 1NCE SIM. See [History Windows](https://www.evtivity.com/docs/integrations/sim-providers#history-windows).
- 1NCE reports a session up to 1 hour after it ends. The newest hour shows as **Pending** until then.
- Data usage is the SIM's lifetime data quota, shown as used of total. The usage warning shows at 80 percent.
- SIM alerts: data warning (less than 20 percent of the quota left), data limit (the quota is used up) and the SIM moved to another device. They reach the CSMS only with a Refresh.
- Each 1NCE session shows its network name, radio type and cell ID, read from the session's network events.
- A SIM that is Disabled in 1NCE shows as **Suspended**.
- A Refresh reads at most 10000 events. When a SIM has more in the period, the coverage starts at the oldest event read.
- When 1NCE answers `429`, the CSMS calls 1NCE again only after the wait it gives, at most one hour (60 seconds when it gives none).
- 1NCE allows 10 API requests a second per account, shared with your other 1NCE tools. One Refresh makes 4 calls plus up to 10 event pages.
- **Reset Network**: 1NCE queues the reset, and the CSMS shows **Network reset queued, it runs within a few minutes.** A reset 1NCE refuses shows an error.

## Next Steps

- [Station Connectivity](https://www.evtivity.com/docs/csms/station-connectivity) to fetch the data sessions of a station
- [Station Signal](https://www.evtivity.com/docs/integrations/station-signal) to read the cellular signal from your stations
