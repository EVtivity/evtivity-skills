# Users, roles, settings and audit

Part of the evtivity-csms skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/user-create.md`, `references/settings.md`, `references/user-permissions.md`, `references/audit-logs.md`.

## Dashboard

- Users > Create User: first and last name, email, mobile, role. The user gets an invitation email to set a password. Role defaults are copied, then edit on the Permissions tab (`references/user-permissions-edit.md`).
- New users see nothing until you grant **All sites** or specific sites under Site Access (`references/site-access.md`). Drivers, tokens, fleets, pricing, settings and roaming are not filtered by site access.
- Settings tab permissions: Company Info, Marketing, Content, Sustainability `settings.system`; Notification `settings.notification`; Payment `settings.payment` (provider actions also `payments:write`); Integrations & Features `settings.integrations`; Security `settings.security`; API Keys `settings.apiKeys`.
- API keys show the token once. Revoking is permanent (`references/settings-api-keys.md`).

- Locked out after failed sign-ins: **Unlock** on the Security tab of the user, or **Reset Two-Factor Sign-In** when the second factor is lost (`references/user-security.md`). Make sure who is asking before a reset.

## Users and audit by API

- Create a user (`users:write`): `POST /v1/users` with `email`, `roleId` (`GET /v1/roles`), optional `hasAllSiteAccess` or `siteIds`. The API sends an invitation email with a setup link. Resend: `POST /v1/users/{id}/resend-invite`.
- Live permission catalog: `GET /v1/permissions` returns `{ resource, kind, labelKey, permissions }` per group. Customize: `PUT /v1/users/{id}/permissions` with the full list. Users cannot edit their own permissions. Confirm changes with the user.
- Site access is default-deny: set `hasAllSiteAccess` or `siteIds` (`PATCH /v1/users/{id}`).
- Audit (`audit:read`, plus each resource's own read permission for its history, such as `sessions:read`): `GET /v1/audit/{entityType}/{entityId}` for one entity, `GET /v1/audit?entityType=station&actor=api_key&from=...&to=...` across entities. Retention: `audit.retentionDays` in Settings > Data Retention (default 1095, 0 disables pruning).
