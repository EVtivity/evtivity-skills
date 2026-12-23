Generated from https://www.evtivity.com/docs/csms/notifications. Do not edit.

# Notifications

Configure notification templates, channels, and delivery settings for OCPP, driver, and system events.

## Overview

The notification system dispatches messages to operators and drivers via email, SMS, and webhooks. You configure which events trigger notifications, customize message templates with a WYSIWYG editor, and review sent notifications. The notification page has five tabs: Driver Events, System Events, OCPP Events, Sent Notifications, and History. The History tab lists notification template changes and **Driver Choice** changes.

![Notifications](https://www.evtivity.com/screenshots/csms/notifications.png)

## Driver Events

Driver events are notifications sent to drivers about their sessions, account, payments, reservations, invoices, support cases, tokens, maintenance, station watches, and prepaid cards. You turn each event type on or off with its **Active** switch. An event type that is off is never sent, and drivers do not see it in their notification preferences. When an event type is on, the **Driver Choice** card decides whether each driver chooses it or always gets it (see [How It Decides](#how-it-decides)). You customize the message template for each event type.

The **Driver Events** tab groups them:

- **Sessions**: `session.Started`, `session.Updated`, `session.Completed`, `session.Faulted`, `session.PaymentReceived`, `session.IdlingStarted`, `session.Receipt`, `session.AutochargeStarted`
- **Driver Account**: `driver.Welcome`, `driver.ForgotPassword`, `driver.PasswordChanged`, `driver.AccountVerification`, `driver.MfaDisabled`, `driver.PortalInvite`, `driver.RegistrationAttempt`
- **Payments**: `payment.Complete`, `payment.Refunded`, `payment.FeeRefunded`, `payment.PreAuthFailed`, `payment.CaptureFailed`, `payment.MissingPaymentMethod`, `payment.AccountCreditLimit`
- **Reservations**: `reservation.Created`, `reservation.Cancelled`, `reservation.CancelledForMaintenance`, `reservation.Expiring`, `reservation.Expired`, `reservation.StationFaulted`, `reservation.TakenByOther`
- **Invoice Events**: `invoice.Sent`, `invoice.CreditNote`, `invoice.MemberInvoice`, `invoice.MemberCreditNote`, `invoice.MemberOverdue`
- **Support Cases**: `supportCase.Created`, `supportCase.OperatorReply`, `supportCase.Resolved`, `supportCase.AiAnswered`
- **Multi-Factor Auth**: `mfa.VerificationCode`
- **Tokens**: `token.Added`, `token.Removed`, `token.Deactivated`, `token.Reactivated`, `token.FleetCardAssigned`, `token.FleetCardTakenBack`, `token.MonthlyLimitReached`
- **Maintenance**: `maintenance.SessionStopped`
- **Station Watch**: `watch.StationAvailable`
- **Fleet Billing**: `fleet.AccountBillingChanged`, `fleet.InvitationExistingDriver`
- **Prepaid Cards**: `prepaid.LowCredit`, `prepaid.CreditExhausted` (see [Prepaid Cards](https://www.evtivity.com/docs/csms/tokens#prepaid-cards))

`supportCase.AiAnswered` goes out when the [driver AI support](https://www.evtivity.com/docs/csms/support-cases#driver-ai-support) stores its automatic answer to a case. It has email and SMS templates. The push notification uses the SMS text.

`session.IdlingStarted` goes out once per idle period, when the EV has been idle for at least 60 seconds, on OCPP 1.6 and 2.1 alike. A shorter pause, such as an EV that reports full and ends the session a moment later, sends no idling notification. Idle fees follow the idling grace period in Settings.

These event types are always on, because drivers need them to get into their account, to receive their invoices, to learn of a session an Autocharge vehicle started on their account, or to learn of a security change they may not have made: `driver.ForgotPassword`, `driver.AccountVerification`, `driver.PortalInvite`, `driver.RegistrationAttempt`, `driver.PasswordChanged`, `driver.MfaDisabled`, `mfa.VerificationCode`, `invoice.MemberInvoice`, `invoice.MemberCreditNote`, `invoice.MemberOverdue`, `fleet.InvitationExistingDriver` and `session.AutochargeStarted`. Their switch is locked on, and they are sent even when the driver turned a channel off. The API refuses to turn one off with the error code `NOTIFICATION_EVENT_REQUIRED`.

`driver.ForgotPassword`, `driver.AccountVerification` and `driver.RegistrationAttempt` go by email only, so a password reset link never goes to a phone number.

The three member invoice events go to the driver when a fleet invoices each member (see [Member Invoices](https://www.evtivity.com/docs/csms/fleet-invoices#member-invoices)):

- **Member Invoice Issued** (`invoice.MemberInvoice`): a member invoice is issued or sent again.
- **Member Credit Note Issued** (`invoice.MemberCreditNote`): a member invoice is credited.
- **Member Invoice Overdue** (`invoice.MemberOverdue`): an issued member invoice passed its due date unpaid. It goes out once.

They are sent by email with the invoice or credit note PDF attached, and as a push notification to the portal and the mobile app. The push uses the text of the SMS template. They are never sent by SMS. The fleet's billing contacts receive no copy.

![Driver event with a locked Active switch](https://www.evtivity.com/screenshots/csms/notifications-driver-event-detail.png)

Channels: email and SMS.

### Driver Choice

The **Driver Choice** card shows below the settings of an event that is on, next to its template. It has one row per channel: **Email**, **SMS** and **Push**. Set each channel to **Optional** or **Mandatory**:

- **Optional**: each driver decides in the portal and the mobile app.
- **Mandatory**: every driver gets the event on that channel, whatever they chose. Drivers see it checked and locked, marked as required by you.

No event is mandatory until you set it. A channel without its provider shows **Not configured: nothing is sent on this channel.** Email needs SMTP and SMS needs Twilio. Push needs no setup.

Account and security notices, such as password resets, sign-in codes, email verification, the portal invitation, security notices and the welcome email, have no choice. Their card says **Drivers always get this notification.** An event that is off shows that drivers get it on no channel, mandatory or not.

Changing the card needs the `notifications:write` permission and access to every site. Each change shows in the **History** tab.

![Driver Choice card](https://www.evtivity.com/screenshots/csms/notifications-driver-choice.png)

### Editing a Template

1. Select an event type from the list.
2. The template editor opens in the right panel.
3. For email: edit the subject line and body using the WYSIWYG editor. Toggle to source mode for raw HTML editing.
4. For SMS: edit the plain text message. A character counter shows the count against the 160-character limit.
5. Use the variable panel to insert template variables. Click a variable to insert it at the cursor position, or drag and drop it into the editor.
6. Click **Save** to store the custom template.
7. Click **Reset Template** to revert to the default file-based template.

**Preview Template** needs only the `notifications:read` permission. Saving and resetting a template need `notifications:write` and access to all sites. Security templates also need `settings.system:write`.

SMS texts, push messages and email subjects are plain text: variables are inserted as is, without HTML escaping, so a link or an apostrophe arrives unchanged. Email bodies escape variables as HTML.

Dates in a notification use the recipient's time zone. An operator's profile accepts only a valid time zone. A recipient without one gets the system time zone.

Template variables use Handlebars syntax (e.g., `{{firstName}}`, `{{stationId}}`, `{{costFormatted}}`). Available variables are shown in the click-to-insert panel and vary by event type. Money variables such as `costFormatted` and `amountFormatted` are formatted in the recipient's language and the record's currency. See [Notification Template Variables](https://www.evtivity.com/docs/csms/notification-templates) for the full list.

## System Events

System events are notifications sent to operators and site hosts. They are always on and have no switch. You customize the template for each event type.

The **System Events** tab groups them:

- **Operator Events**: `operator.UserCreated`, `operator.FleetManagerInvite`, `operator.ForgotPassword`, `operator.PasswordChanged`
- **Support Cases**: `supportCase.NewCaseFromDriver`, `supportCase.DriverReply`, `supportCase.DriverClosed`
- **Session Alerts**: `session.EndRequestFailed`
- **Site Hosts**: `site.PayoutOnboarding` (email only)
- **Fleet Billing Alerts**: `fleet.CreditLimitWarning`, `fleet.CreditLimitReached`, `fleet.UsageLimitWarning`, `fleet.UsageLimitReached`, `fleet.InvoiceRunFailed`, `fleet.BillingTaxIdChanged`
- **Fleet Invitations**: `fleet.InvitationNewDriver`, `fleet.InvitationAccepted`, `fleet.InvitationDeclined`, `fleet.InvitationExpired`
- **Load Management Alerts**: `loadManagement.StationHeldCharging`
- **Payment Terminal Alerts**: `paymentTerminal.Offline`
- **Fleet Manager Notices**: `fleet.ManagerCreditLimitWarning`, `fleet.ManagerCreditLimitReached`, `fleet.ManagerInvoiceIssued`
- **Fleet Departure Alerts**: `fleet.DepartureAtRisk`, `fleet.DepartureMissed`, `fleet.DepotRequestsRefused`
- **Account Security**: the `security.*` events, such as a new second factor or a changed password
- **Local Controller Alerts**: `localController.Offline`, `localController.Online`, `localController.CertificateExpiring`, `localController.Unregistered`
- **Fleet Invoices**: `invoice.FleetInvoice`, `invoice.FleetCreditNote`, `invoice.FleetOverdue` (email only)
- **AI**: `ai.ProposalDigest` (email only), `ai.ProviderQuotaExceeded`, `ai.BudgetWarning`, `ai.BudgetExhausted`

The **Fleet Billing Alerts** go to a fleet's billing contacts when the open amount on account reaches the warning percent of the fleet's credit limit (`fleet.CreditLimitWarning`) or the limit (`fleet.CreditLimitReached`), each once per month. The reached alert also goes to every active operator with the `fleets:write` permission, and so does the warning while the fleet has no billing contact. See [Credit Limit](https://www.evtivity.com/docs/csms/fleet-limits#credit-limit). `fleet.UsageLimitWarning` and `fleet.UsageLimitReached` go to the fleet's fleet users with `payments:read` and to every active operator with `fleets:write` when a usage limit nears or is reached. See [Usage Alerts](https://www.evtivity.com/docs/csms/fleet-limits#usage-alerts).

The **Fleet Invitations** events go to the sender of an invitation when the driver accepts, declines or lets it expire. `fleet.InvitationNewDriver` goes to an invited address without a driver account, with a link to create one. See [Invite a Driver](https://www.evtivity.com/docs/csms/fleets#invite-a-driver).

**Charging Station Not Load Managed** (`loadManagement.StationHeldCharging`) goes to the site's operators when stations that do not answer their limit put a circuit, panel, transformer or unit fuse over its limit. See [The Over Limit Alert](https://www.evtivity.com/docs/csms/load-management-sharing#the-over-limit-alert).

The **Local Controller Alerts** go to every active user with the `stations:write` permission and access to the controller's site: when a Local Controller goes offline and comes back, when its server certificate nears expiry, and when an unregistered station reports itself as a controller. See [Email Notifications](https://www.evtivity.com/docs/csms/local-controller-offline#email-notifications).

The **Fleet Invoices** emails go to a fleet's billing contacts with the PDF attached: `invoice.FleetInvoice` when a fleet invoice is issued or sent again, `invoice.FleetCreditNote` when it is credited. See [Fleet Invoice](https://www.evtivity.com/docs/csms/fleet-invoices#fleet-invoice).

`fleet.InvoiceRunFailed` goes to every active operator with the `invoices:write` permission once per month and lists the fleets the monthly run could not invoice or email. `invoice.FleetOverdue` reminds the billing contacts once, with the PDF attached, when an issued fleet invoice passes its due date unpaid. See [Monthly Run](https://www.evtivity.com/docs/csms/fleet-invoices#monthly-run). `fleet.BillingTaxIdChanged` goes out when someone changes the VAT ID, tax number or billing country of a fleet. It goes to every active user with access to all sites and the `payments:write` or `fleetBilling:write` permission, except the user who made the change.

The **Session End Failed** alert, in the **Session Alerts** group, goes to every active operator with the `sessions:write` permission and access to the session's site when the CSMS gives up ending a session after repeated failed end requests. It names the session and the station, so you can search the session ID on the Sessions page and bill the session. See [Billing a Session the CSMS Could Not End](https://www.evtivity.com/docs/csms/sessions#billing-a-session-the-csms-could-not-end). Each operator receives it in their language and time zone, and the SMS opt-out on their Profile page applies.

The **AI Insight Action Digest** (`ai.ProposalDigest`), in the **AI** group, is the exception to always on: it goes only to active users with the `aiInsights:write` permission who turned on **AI insight action digest email** in their Profile. It goes out once a day while insight actions from background workers wait for a decision at their sites, with the counts per job, the site names, and a link to AI Insights filtered to pending actions. See [Daily Digest Email](https://www.evtivity.com/docs/csms/ai-insight-actions#daily-digest-email).

Three more events in the **AI** group go to active users with the `settings.ai:write` permission and access to every site. See [AI Alerts](https://www.evtivity.com/docs/csms/settings-ai#ai-alerts).

- **AI Provider Out of Credit or Quota** (`ai.ProviderQuotaExceeded`): an AI provider refused a request because its account is out of credit or over its quota. Sent when the alert starts, then at most once a day while it lasts.
- **AI Budget Warning** (`ai.BudgetWarning`): the company or a site reached the warning percent of its monthly token budget. Sent once per budget and month.
- **AI Budget Used Up** (`ai.BudgetExhausted`): the company or a site used up its monthly token budget. Sent once per budget and month.

![AI provider quota event template](https://www.evtivity.com/screenshots/csms/notifications-ai-events.png)

Channels: email and SMS.

![System events](https://www.evtivity.com/screenshots/csms/notifications-system-events-tab.png)

## OCPP Events

OCPP events are station-level notifications triggered by OCPP protocol messages. Each event type can be independently toggled on or off per channel. When an event type has no row in the settings table, it is inactive.

To enable an OCPP event notification:

1. Select an event type from the list.
2. Toggle the channel (email or webhook) to active.
3. Enter the recipient email address or webhook URL. The API validates the format against the channel and returns a `400 VALIDATION_ERROR` if the address doesn't look like a real email (for the email channel) or a real `http(s)://` URL (for the webhook channel), so misconfigured recipients fail at save time instead of silently at dispatch time.
4. Optionally customize the HTML template.
5. Click **Save**.

To disable, toggle the channel to inactive. This removes the settings row and stops notifications for that event type and channel.

OCPP events cover station connectivity, status changes, transaction events, meter values, firmware updates, certificate events, and more. The list groups them as **Common (1.6, 2.0.1 and 2.1)**, **OCPP 1.6 Only**, **OCPP 2.x (2.0.1 and 2.1)** and **OCPP 2.1 Only**.

- **Common (1.6, 2.0.1 and 2.1)**: `station.Connected`, `station.Disconnected`, `ocpp.Authorize`, `ocpp.BootNotification`, `ocpp.DataTransfer`, `ocpp.FirmwareStatusNotification`, `ocpp.Get15118EVCertificate`, `ocpp.GetCertificateStatus`, `ocpp.Heartbeat`, `ocpp.LogStatusNotification`, `ocpp.MessageLog`, `ocpp.MeterValues`, `ocpp.SecurityEventNotification`, `ocpp.SignCertificate`, `ocpp.StatusNotification`, `ocpp.TransactionEvent`
- **OCPP 1.6 Only**: `ocpp.DiagnosticsStatus`
- **OCPP 2.x (2.0.1 and 2.1)**: `ocpp.ClearedChargingLimit`, `ocpp.NotifyChargingLimit`, `ocpp.NotifyCustomerInformation`, `ocpp.NotifyDisplayMessages`, `ocpp.NotifyEVChargingNeeds`, `ocpp.NotifyEVChargingSchedule`, `ocpp.NotifyEvent`, `ocpp.NotifyMonitoringReport`, `ocpp.NotifyReport`, `ocpp.PublishFirmwareStatusNotification`, `ocpp.ReportChargingProfiles`, `ocpp.ReservationStatusUpdate`
- **OCPP 2.1 Only**: `ocpp.BatterySwap`, `ocpp.GetCertificateChainStatus`, `ocpp.NotifyAllowedEnergyTransfer`, `ocpp.NotifyDERAlarm`, `ocpp.NotifyDERStartStop`, `ocpp.NotifyPeriodicEventStream`, `ocpp.NotifyPriorityCharging`, `ocpp.NotifySettlement`, `ocpp.PullDynamicScheduleUpdate`, `ocpp.ReportDERControl`, `ocpp.VatNumberValidation`

Every OCPP event is off until you enable it. `ocpp.MessageLog` fires for every OCPP message the CSMS logs, in both directions, so enable it only for a short investigation.

Channels: email and webhook.

![OCPP events](https://www.evtivity.com/screenshots/csms/notifications-ocpp-events-tab.png)

## Sent Notifications

The tab shows only to users with `notifications:read` and access to all sites, because the log covers the whole company.

The Sent Notifications tab shows a log of all sent notifications with three sub-tabs:

- **Email** - Sent email notifications with delivery status.
- **SMS** - Sent SMS notifications with delivery status.
- **Push** - Push notifications sent to the portal.

Each sub-tab supports filtering by category, event type, and delivery status.

The dispatcher writes a row for every dispatch attempt, including the ones it has to skip. When the row's status is `failed`, the Email and SMS tabs show a short reason below the badge so you can tell at a glance whether the issue is the configuration, the recipient, or the upstream provider:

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

![Sent notifications](https://www.evtivity.com/screenshots/csms/notifications-history-tab.png)

## Email Wrapper Template

All outgoing emails are wrapped in a configurable HTML layout. Edit the wrapper in **Settings > Notification > Email Layout**. The wrapper uses two placeholders, and the company variables work too:

- `{{{content}}}` - The email body (triple braces for unescaped HTML).
- `{{companyName}}` - Your company name from settings.

The wrapper applies to all email channels: driver notifications, system notifications, OCPP notifications, template previews, forgot-password emails, and scheduled reports.

If you save a wrapper with a Handlebars syntax error, the dispatcher logs a warning and falls back to the built-in default wrapper so mail keeps flowing. Notification rows still record `status: sent` for those deliveries, but the body uses the default layout. Fix the wrapper to restore your branding.

## Driver Notification Preferences

Drivers choose their notifications per event and channel: in the portal under **Account > Notifications** (email and SMS), and in the mobile app (email, SMS and push). See [Notification Preferences](https://www.evtivity.com/docs/portal/account#notification-preferences) and [Notifications in the mobile app](https://www.evtivity.com/docs/mobile-app/guide/account-and-settings#notifications). Drivers see only the events that are on and the channels you configured. The always-on event types listed under Driver Events are sent anyway.

## How It Decides

For each driver event and channel, the CSMS decides in this order:

1. **Active switch.** An event that is off is never sent, even when a channel is mandatory. Off wins.
2. **Driver Choice.** A mandatory channel sends the event to every driver, whatever they chose, as long as the channel is configured. Account and security notices are always sent.
3. **The driver's choice.** Otherwise the driver's choice for the event and channel applies. An event without its own choice follows the driver's switch for the whole channel.

When a driver tries to turn off a mandatory channel, the API refuses with `400 NOTIFICATION_EVENT_MANDATORY`.

## Operator Notification Preferences

Operators can opt out of SMS notifications from their Profile page. The `smsEnabled` preference defaults to true (opt-out model). Operators must set their phone number in Profile to receive SMS notifications. MFA codes always go out by SMS, whatever this preference says.

## Template Resolution

When sending a notification, the system resolves the template in priority order:

1. **Settings-level HTML override** - Custom HTML stored in the OCPP event settings row.
2. **Database template** - Custom template saved via the template editor.
3. **File template** - Default Handlebars `.hbs` template file. Falls back from the requested language to English.

All SMS templates start with a `{{companyName}} -` prefix for brand identification.
