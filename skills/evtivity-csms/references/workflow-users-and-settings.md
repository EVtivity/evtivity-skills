# Users and settings

Part of the evtivity-csms skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/user-create.md`, `references/settings.md`.

- Users > Create User: first and last name, email, mobile, role. The user gets an invitation email to set a password. Role defaults are copied, then edit on the Permissions tab (`references/user-permissions-edit.md`).
- New users see nothing until you grant **All sites** or specific sites under Site Access (`references/site-access.md`). Drivers, tokens, fleets, pricing, settings and roaming are not filtered by site access.
- Settings tab permissions: Company Info, Marketing, Content, Sustainability `settings.system`; Notification `settings.notification`; Payment `settings.payment` (provider actions also `payments:write`); Integrations & Features `settings.integrations`; Security `settings.security`; API Keys `settings.apiKeys`.
- API keys show the token once. Revoking is permanent (`references/settings-api-keys.md`).
