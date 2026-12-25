Generated from https://www.evtivity.com/docs/csms/notifications-system-events. Do not edit.

# System Events

Every notification the CSMS sends to operators, billing contacts and site hosts, and who gets it.

System events are notifications sent to operators and site hosts. They are always on and have no switch. You customize the template for each event type.

The **System Events** tab groups them:

- **Operator Events**: `operator.UserCreated`, `operator.FleetManagerInvite`, `operator.ForgotPassword`, `operator.PasswordChanged`
- **Support Cases**: `supportCase.NewCaseFromDriver`, `supportCase.DriverReply`, `supportCase.DriverClosed`
- **Session Alerts**: `session.EndRequestFailed`
- **Site Hosts**: `site.PayoutOnboarding` (email only)
- **Fleet Billing Alerts**: `fleet.CreditLimitWarning`, `fleet.CreditLimitReached`, `fleet.UsageLimitWarning`, `fleet.UsageLimitReached`, `fleet.LimitTooLittleLeft`, `fleet.InvoiceRunFailed`, `fleet.BillingTaxIdChanged`
- **Fleet Invitations**: `fleet.InvitationNewDriver`, `fleet.InvitationAccepted`, `fleet.InvitationDeclined`, `fleet.InvitationExpired`
- **Load Management Alerts**: `loadManagement.StationHeldCharging`
- **Payment Terminal Alerts**: `paymentTerminal.Offline`
- **Payment Alerts**: `operator.PaymentsNeedAttention`
- **Fleet Manager Notices**: `fleet.ManagerCreditLimitWarning`, `fleet.ManagerCreditLimitReached`, `fleet.ManagerInvoiceIssued`
- **Fleet Departure Alerts**: `fleet.DepartureAtRisk`, `fleet.DepartureMissed`, `fleet.DepotRequestsRefused`
- **Account Security**: the `security.*` events, such as a new second factor or a changed password
- **Local Controller Alerts**: `localController.Offline`, `localController.Online`, `localController.CertificateExpiring`, `localController.Unregistered`
- **Fleet Invoices**: `invoice.FleetInvoice`, `invoice.FleetCreditNote`, `invoice.FleetOverdue` (email only)
- **AI**: `ai.ProposalDigest` (email only), `ai.ProviderQuotaExceeded`, `ai.BudgetWarning`, `ai.BudgetExhausted`

Two of the **Fleet Billing Alerts** watch the open amount on account against the fleet's credit limit. `fleet.CreditLimitWarning` goes to the fleet's billing contacts at the warning percent, `fleet.CreditLimitReached` at the limit, each once per month. The reached alert also goes to every active operator with the `fleets:write` permission, and so does the warning while the fleet has no billing contact. See [Credit Limit](https://www.evtivity.com/docs/csms/fleet-limits#credit-limit). `fleet.UsageLimitWarning` and `fleet.UsageLimitReached` go to the fleet's fleet users with `payments:read` and to every active operator with `fleets:write` when a usage limit nears or is reached. See [Usage Alerts](https://www.evtivity.com/docs/csms/fleet-usage-limits#usage-alerts).

`fleet.LimitTooLittleLeft` (**Fleet Limit Too Low for Another Car**) tells the same people that a start was refused although a limit is not used up. The money left under the limit was too little for another car.

**Payments Need Attention** (`operator.PaymentsNeedAttention`) goes to every active operator with the `payments:write` permission and access to all sites. It lists the payments an operator must look at, for example a payment whose outcome the payment provider has not given, or a hold that only an operator settles. Each entry links to the page where the operator can act. The links use the address in `CSMS_URL`. See [Payments That Need Attention](https://www.evtivity.com/docs/csms/payments-need-attention).

The **Fleet Invitations** events go to the sender of an invitation when the driver accepts, declines or lets it expire. `fleet.InvitationNewDriver` goes to an invited address without a driver account, with a link to create one. See [Invite a Driver](https://www.evtivity.com/docs/csms/fleet-create#invite-a-driver).

**Charging Station Not Load Managed** (`loadManagement.StationHeldCharging`) goes to the site's operators when stations that do not answer their limit put a circuit, panel, transformer or unit fuse over its limit. See [The Over Limit Alert](https://www.evtivity.com/docs/csms/load-management-unconfirmed#the-over-limit-alert).

The **Local Controller Alerts** go to every active user with the `stations:write` permission and access to the controller's site: when a Local Controller goes offline and comes back, when its server certificate nears expiry, and when an unregistered station reports itself as a controller. See [Email Notifications](https://www.evtivity.com/docs/csms/local-controller-offline#email-notifications).

The **Fleet Invoices** emails go to a fleet's billing contacts with the PDF attached: `invoice.FleetInvoice` when a fleet invoice is issued or sent again, `invoice.FleetCreditNote` when it is credited. See [Fleet Invoice](https://www.evtivity.com/docs/csms/fleet-invoices#fleet-invoice).

`fleet.InvoiceRunFailed` goes to every active operator with the `invoices:write` permission once per month and lists the fleets the monthly run could not invoice or email. `invoice.FleetOverdue` reminds the billing contacts once, with the PDF attached, when an issued fleet invoice passes its due date unpaid. See [Monthly Run](https://www.evtivity.com/docs/csms/fleet-monthly-run#monthly-run). `fleet.BillingTaxIdChanged` goes out when someone changes the VAT ID, tax number or billing country of a fleet. It goes to every active user with access to all sites and the `payments:write` or `fleetBilling:write` permission, except the user who made the change.

The **Session End Failed** alert, in the **Session Alerts** group, goes out when the CSMS gives up ending a session after repeated failed end requests. Every active operator with the `sessions:write` permission and access to the session's site gets it. It names the session and the station, so you can search the session ID on the Sessions page and bill the session. See [Billing a Session the CSMS Could Not End](https://www.evtivity.com/docs/csms/session-manual-billing). Each operator receives it in their language and time zone, and the SMS opt-out on their Profile page applies.

The **AI Insight Action Digest** (`ai.ProposalDigest`), in the **AI** group, is the exception to always on: it goes only to active users with the `aiInsights:write` permission who turned on **AI insight action digest email** in their Profile. It goes out once a day while insight actions from background workers wait for a decision at their sites. It holds the counts per job, the site names, and a link to AI Insights filtered to pending actions. See [Daily Digest Email](https://www.evtivity.com/docs/csms/ai-insight-confirm#daily-digest-email).

Three more events in the **AI** group go to active users with the `settings.ai:write` permission and access to every site. See [AI Alerts](https://www.evtivity.com/docs/csms/settings-ai#ai-alerts).

- **AI Provider Out of Credit or Quota** (`ai.ProviderQuotaExceeded`): an AI provider refused a request because its account is out of credit or over its quota. Sent when the alert starts, then at most once a day while it lasts.
- **AI Budget Warning** (`ai.BudgetWarning`): the company or a site reached the warning percent of its monthly token budget. Sent once per budget and month.
- **AI Budget Used Up** (`ai.BudgetExhausted`): the company or a site used up its monthly token budget. Sent once per budget and month.

![AI provider quota event template](https://www.evtivity.com/screenshots/csms/notifications-ai-events.png)

Channels: email and SMS.

![The System Events tab with an event selected and its message template.](https://www.evtivity.com/screenshots/csms/notifications-system-events-tab.png)
