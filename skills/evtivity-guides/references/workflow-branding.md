# Brand your network and the driver portal

Part of the evtivity-guides skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/white-labeling.md`, `references/portal-setup.md`.

Follow the order on the Brand Your Network page: domains and TLS (`references/branding-domain.md`; station QR codes and email links use the deployment's portal host, so fix domains before printing signage), Company Info branding (`references/branding-company.md`), SMTP and From address (SPF, DKIM, DMARC, `references/branding-messages.md`), Twilio, legal content per language, email layout, station display messages, marketing IDs, then an end-to-end test (register a driver, guest session, password reset).

Each EVSE has a QR code to `/charge/:stationId/:evseId`. Guest charging is free at free-vend sites and otherwise takes a card through the active payment provider (evtivity-integrations). Driver-side detail: evtivity-portal and evtivity-mobile-app.
