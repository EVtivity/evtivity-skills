Generated from https://www.evtivity.com/docs/setup/white-labeling. Do not edit.

# Brand Your Network

Rebrand the EVtivity CSMS and driver portal with your network's identity - logo, colors, domain, content, and notifications.

Network operators run EVtivity as the back end for their public-facing charging brand. White labeling replaces every EVtivity-specific surface a driver or operator sees with your own identity, without forking the codebase.

This guide covers what is configurable, where each setting lives, and the order to apply them in. Everything below is operator-managed through Settings or system configuration - no code changes required.

## In This Section

- [Set Up Your Domain and TLS](https://www.evtivity.com/docs/setup/branding-domain): Run the portal, the API and the OCPP endpoint under your own host names.
- [Set Up Your Company Branding](https://www.evtivity.com/docs/setup/branding-company): Set your logo, name, colors, invoices, currency, tax display, legal documents and analytics IDs.
- [Brand Your Messages](https://www.evtivity.com/docs/setup/branding-messages): Send emails and SMS under your own name and show your own texts on station displays.

## License Note

EVtivity is licensed under [BUSL-1.1](https://www.evtivity.com/docs/getting-started/introduction#license). Single-tenant production use is free. Multi-tenant SaaS - offering EVtivity as a hosted service to multiple independent customers - requires a commercial license. Contact evtivity@gmail.com.

White labeling for your own network is single-tenant and falls under the free path.

## What You Can Brand

| Surface | What changes | Where |
|---|---|---|
| Driver portal | Logo, browser bar color, name, footer, favicon, social share image | Settings &rarr; Company Info |
| Operator dashboard | Logo, name, browser bar color | Settings &rarr; Company Info |
| Email notifications | From-address, sender name, layout, footer | Settings &rarr; Notification |
| Invoices and credit notes | Logo, footer, style, accent color, font, labels, texts, letterhead | Settings &rarr; Company Info (PDF branding) and Settings &rarr; Payment &rarr; Invoices &rarr; Invoice Templates |
| SMS notifications | Sender ID, brand prefix in body | Settings &rarr; Notification &rarr; Twilio SMS |
| Station displays | Per-state text on the EVSE screen | Settings &rarr; Integrations & Features &rarr; Messages |
| Legal pages | Privacy Policy, Terms of Service per language | Settings &rarr; Legal Documents |
| Analytics | Your own Google Analytics IDs | Settings &rarr; Marketing |
| Domain | Portal URL, API URL, OCPP endpoint | DNS and Helm `gatewayAPI.domain`. See [Use Your Own Domain with HTTPS](https://www.evtivity.com/docs/deployment/helm-own-domain). |

What you CANNOT brand without a commercial license:
- Removing the BUSL license header from source files.
- Re-distributing as a separate product.
- Multi-tenant SaaS (one EVtivity install serving multiple unrelated brands).

## Recommended Order

1. Acquire your domain(s) and TLS certs.
2. Bring the CSMS up under your domain.
3. Set Company branding (logo, name, colors, contact info).
4. Set the currency, the tax display and the invoice details.
5. Configure SMTP and From address.
6. Configure Twilio (if SMS is in scope).
7. Edit legal content per language.
8. Customize email layout.
9. Set station display messages.
10. Add analytics IDs.
11. Test the driver registration flow end-to-end.

## Driver-Facing Identity

A driver who signs up sees:

- Your logo on the login screen.
- Your company name in the welcome email subject.
- Your support email in the email footer.
- Your privacy policy and terms as links, and as a question when signing up if you require an answer.
- Your station ID on the QR landing page.

Test this end-to-end: register a fresh driver account, verify the welcome email, complete a guest charging session, request a password reset. Every email and screen should carry your brand.

## Going Live Checklist

Before announcing the launch:

- [ ] DNS resolves to the Gateway IP for portal, API, OCPP, dashboard hostnames.
- [ ] TLS certs valid for all hostnames.
- [ ] SPF/DKIM/DMARC pass on the from-address domain.
- [ ] SMTP test email arrives in inbox (not spam).
- [ ] Twilio test SMS arrives.
- [ ] Privacy Policy and Terms of Service drafted in every language you support.
- [ ] Email wrapper preview matches your brand guidelines.
- [ ] Invoice template live preview shows your logo, colors, seller details, and bank details.
- [ ] Station display messages tested on at least one OCPP 2.x station.
- [ ] Your analytics IDs entered, if you use Google Analytics.
- [ ] A driver can register, charge, and pay end-to-end.
- [ ] An operator user with the right RBAC role can manage stations and view reports.
- [ ] Backup and disaster-recovery plan documented for the database and Redis.

## Next Steps

- [Settings](https://www.evtivity.com/docs/csms/settings) - field-by-field reference for every operator setting
- [Notifications](https://www.evtivity.com/docs/csms/notifications) - notification template editing
- [Driver Portal Overview](https://www.evtivity.com/docs/setup/portal-setup) - driver-facing configuration
- [Helm Chart](https://www.evtivity.com/docs/deployment/helm-chart) - Kubernetes deployment
