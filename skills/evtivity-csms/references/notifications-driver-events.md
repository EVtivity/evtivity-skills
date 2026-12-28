Generated from https://www.evtivity.com/docs/csms/notifications-driver-events. Do not edit.

# Driver Events

Every notification the CSMS sends to drivers, by group, and which ones are always on.

Driver events are notifications sent to drivers about their sessions, account, payments, reservations, invoices, support cases, tokens, maintenance, station watches, and prepaid cards. You turn each event type on or off with its **Active** switch. An event type that is off is never sent, and drivers do not see it in their notification preferences. When an event type is on, the **Driver Choice** card decides whether each driver chooses it or always gets it (see [How It Decides](https://www.evtivity.com/docs/csms/notifications-driver-choice#how-it-decides)). You customize the message template for each event type.

The **Driver Events** tab groups them:

- **Sessions**: `session.Started`, `session.Updated`, `session.Completed`, `session.Faulted`, `session.PaymentReceived`, `session.IdlingStarted`, `session.Receipt`, `session.AutochargeStarted`, `session.GuestStarted`
- **Driver Account**: `driver.Welcome`, `driver.ForgotPassword`, `driver.PasswordChanged`, `driver.AccountVerification`, `driver.MfaDisabled`, `driver.PortalInvite`, `driver.RegistrationAttempt`, `driver.AccountDeleted`
- **Payments**: `payment.Complete`, `payment.Refunded`, `payment.FeeRefunded`, `payment.PreAuthFailed`, `payment.CaptureFailed`, `payment.MissingPaymentMethod`, `payment.AccountCreditLimit`
- **Reservations**: `reservation.Created`, `reservation.Cancelled`, `reservation.CancelledForMaintenance`, `reservation.Expiring`, `reservation.Expired`, `reservation.StationFaulted`, `reservation.TakenByOther`
- **Invoice Events**: `invoice.Sent`, `invoice.CreditNote`, `invoice.MemberInvoice`, `invoice.MemberCreditNote`, `invoice.MemberOverdue`
- **Support Cases**: `supportCase.Created`, `supportCase.OperatorReply`, `supportCase.Resolved`, `supportCase.AiAnswered`
- **Two-Factor Authentication**: `mfa.VerificationCode`
- **Tokens**: `token.Added`, `token.Removed`, `token.Deactivated`, `token.Reactivated`, `token.FleetCardAssigned`, `token.FleetCardTakenBack`, `token.MonthlyLimitReached`
- **Maintenance**: `maintenance.SessionStopped`
- **Station Watch**: `watch.StationAvailable`
- **Fleet Billing**: `fleet.AccountBillingChanged`, `fleet.InvitationExistingDriver`
- **Prepaid RFID Cards**: `prepaid.LowCredit`, `prepaid.CreditExhausted` (see [Prepaid Cards](https://www.evtivity.com/docs/csms/token-prepaid))

`supportCase.AiAnswered` goes out when the [driver AI support](https://www.evtivity.com/docs/csms/support-case-driver-ai) stores its automatic answer to a case. It has email and SMS templates. The push notification uses the SMS text.

`session.GuestStarted` emails a guest the link to the running session when the charger accepts the start. The guest follows and stops the session there. The email goes to the address the guest entered, by email only.

`session.Updated` goes out at most once in 15 minutes per session. The first one comes 15 minutes after the start, because the start has its own notification.

`reservation.Cancelled` gives the reason when the system cancelled the reservation, and says that no fee applies. One of these variables is then true: `{{portInUse}}` (a car was plugged in at the port when the reservation started), `{{stationUnavailable}}` (offline or a fault), `{{stationNoResponse}}` (the station did not confirm it) or `{{notAvailable}}` (another reason).

The times of reservations, sessions and maintenance show in the time zone of the site, with the zone named.

`reservation.Expired` waits while a reservation fee is being charged, and then names the fee (`{{noShowFeeFormatted}}`).

Notices show only the last four characters of an RFID card number, for example `••••0042`. This holds for every email, SMS and push notification, also with your own template. A number of four characters or fewer shows as `••••`.

`driver.AccountDeleted` confirms a deletion to a driver who deleted the account. The log of sent notifications keeps neither the recipient nor the text.

`session.IdlingStarted` goes out once per idle period, when the EV has been idle for at least 60 seconds, on OCPP 1.6 and 2.1 alike. A shorter pause, such as an EV that reports full and ends the session a moment later, sends no idling notification. Idle fees follow the idling grace period in Settings.

Some event types are always on, because drivers need them to:

- Reach their account.
- Receive their invoices.
- Learn of a session an Autocharge vehicle started on their account.
- Learn of a security change they may not have made.
- Find a guest session again.
- Know that their account is deleted.

These are `driver.ForgotPassword`, `driver.AccountVerification`, `driver.PortalInvite`, `driver.RegistrationAttempt`, `driver.PasswordChanged`, `driver.MfaDisabled`, `mfa.VerificationCode`, `invoice.MemberInvoice`, `invoice.MemberCreditNote`, `invoice.MemberOverdue`, `fleet.InvitationExistingDriver`, `session.AutochargeStarted`, `session.GuestStarted` and `driver.AccountDeleted`. Their switch is locked on, and they are sent even when the driver turned a channel off. The API refuses to turn one off with the error code `NOTIFICATION_EVENT_REQUIRED`.

`driver.ForgotPassword`, `driver.AccountVerification`, `driver.RegistrationAttempt` and `driver.AccountDeleted` go by email only, so a password reset link never goes to a phone number.

The three member invoice events go to the driver when a fleet invoices each member (see [Member Invoices](https://www.evtivity.com/docs/csms/fleet-member-invoices)):

- **Member Invoice Issued** (`invoice.MemberInvoice`): a member invoice is issued or sent again.
- **Member Credit Note Issued** (`invoice.MemberCreditNote`): a member invoice is credited.
- **Member Invoice Overdue** (`invoice.MemberOverdue`): an issued member invoice passed its due date unpaid. It goes out once.

They are sent by email with the invoice or credit note PDF attached, and as a push notification to the portal and the mobile app. The push uses the text of the SMS template. They are never sent by SMS. The fleet's billing contacts receive no copy.

![Driver event with a locked Active switch](https://www.evtivity.com/screenshots/csms/notifications-driver-event-detail.png)

Channels: email and SMS.
