Generated from https://www.evtivity.com/docs/csms/notifications-edit-template. Do not edit.

# Edit a Notification Template

Change the text of a notification and the layout around every email, and see which template the CSMS uses.

This page shows you how to change the text of a notification and the layout around every email.

## Before You Start

- To save or reset a template, you need `notifications:write` and access to all sites.
- Security templates also need `settings.system:write`.

## Editing a Template

1. Select an event type from the list.
2. The template editor opens in the right panel.
3. For email: edit the subject line and body using the WYSIWYG editor. Toggle to source mode for raw HTML editing.
4. For SMS: edit the plain text message. A character counter shows the count against the 160-character limit.
5. Use the variable panel to insert template variables. Click a variable to insert it at the cursor position, or drag and drop it into the editor.
6. Click **Save** to store the custom template.
7. Click **Reset Template** to revert to the default file-based template.

![The template editor of a driver event with the Preview Template, Reset Template and Save buttons.](https://www.evtivity.com/screenshots/csms/notifications-driver-event-detail.png)

**Preview Template** needs only the `notifications:read` permission.

SMS texts, push messages and email subjects are plain text: variables are inserted as is, without HTML escaping, so a link or an apostrophe arrives unchanged. Email bodies escape variables as HTML.

The times of a reservation, a session or a maintenance window show in the time zone of the site and name it, for example "Dec 26, 2026, 9:05 AM MST". Without a site, they show in the recipient's time zone, named too. Other dates in a notification use the recipient's time zone. An operator's profile accepts only a valid time zone. A recipient without one gets the system time zone.

Template variables use Handlebars syntax (e.g., `{{firstName}}`, `{{stationId}}`, `{{costFormatted}}`). Available variables are shown in the click-to-insert panel and vary by event type. Money variables such as `costFormatted` and `amountFormatted` are formatted in the recipient's language and the record's currency. See [Notification Template Variables](https://www.evtivity.com/docs/csms/notification-templates) for the full list.

## Email Wrapper Template

All outgoing emails are wrapped in a configurable HTML layout. Edit the wrapper in **Settings > Notification > Email Layout**. The wrapper uses two placeholders, and the company variables work too:

- `{{{content}}}` - The email body (triple braces for unescaped HTML).
- `{{companyName}}` - Your company name from settings.

The wrapper applies to all email channels: driver notifications, system notifications, OCPP notifications, template previews, forgot-password emails, and scheduled reports.

If you save a wrapper with a Handlebars syntax error, the dispatcher logs a warning and falls back to the built-in default wrapper so mail keeps flowing. Notification rows still record `status: sent` for those deliveries, but the body uses the default layout. Fix the wrapper to restore your branding.

## Template Resolution

When sending a notification, the system resolves the template in priority order:

1. **Settings-level HTML override** - Custom HTML stored in the OCPP event settings row.
2. **Database template** - Custom template saved via the template editor.
3. **File template** - Default Handlebars `.hbs` template file. Falls back from the requested language to English.

All SMS templates start with a `{{companyName}} -` prefix for brand identification.

## Next Steps

- [Notification Template Variables](https://www.evtivity.com/docs/csms/notification-templates)
- [Sent Notifications](https://www.evtivity.com/docs/csms/notifications-sent)
- [Driver Choice of Notifications](https://www.evtivity.com/docs/csms/notifications-driver-choice)
