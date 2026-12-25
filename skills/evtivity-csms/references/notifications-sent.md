Generated from https://www.evtivity.com/docs/csms/notifications-sent. Do not edit.

# Sent Notifications

The log of every notification the CSMS sent or could not send, with the reason of each failure.

The tab shows only to users with `notifications:read` and access to all sites, because the log covers the whole company.

The Sent Notifications tab shows a log of all sent notifications with three sub-tabs:

- **Email** - Sent email notifications with delivery status.
- **SMS** - Sent SMS notifications with delivery status.
- **Push** - Push notifications sent to the portal.

Each sub-tab supports filtering by category, event type, and delivery status.

When a driver deletes the account, the log loses the recipient and the text of the notifications sent to that driver. The rows stay, so the number of notifications sent remains correct.

The dispatcher writes a row for every dispatch attempt, including the ones it has to skip. When the row's status is `failed`, the Email and SMS tabs show a short reason below the badge. It tells you whether the issue is the configuration, the recipient, or the upstream provider:

| Reason | What it means |
|--------|----------------|
| No address on file | The driver or recipient has no email/phone configured. Update the driver profile or the system recipient. |
| SMTP not configured | The SMTP host or credentials in **Settings > Notification > SMTP Email** are missing. |
| Twilio not configured | The Twilio account SID or token in **Settings > Notification > Twilio SMS** is missing. |
| Credentials decrypt failed | The encrypted SMTP password or Twilio token couldn't be decrypted. Most often a `SETTINGS_ENCRYPTION_KEY` mismatch. |
| SMTP send failed | The SMTP server returned an error (auth, DNS, TLS, etc.). |
| Twilio send failed | Twilio rejected the request (invalid number, suspended account, etc.). |
| Webhook blocked (private URL) | The webhook URL resolves to a private/internal address and was refused for SSRF safety. Configure a public endpoint. |
| Webhook returned non-2xx | The configured webhook URL returned an HTTP error. Check the receiver's logs. |
| Webhook network error | DNS, TCP, or TLS failure reaching the webhook URL. Verify the host is reachable. |
| Webhook timed out | The webhook didn't respond within 10 seconds. Investigate the receiver's latency. |
| Webhook delivery failed | The delivery failed for a reason that was not recorded. |

![The Email sub-tab of Sent Notifications with recipients, subjects and delivery status.](https://www.evtivity.com/screenshots/csms/notifications-history-tab.png)
