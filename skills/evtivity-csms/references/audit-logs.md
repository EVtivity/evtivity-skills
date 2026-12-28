Generated from https://www.evtivity.com/docs/csms/audit-logs. Do not edit.

# Audit Logs

Per-entity history of every operator-initiated change across sites, stations, drivers, fleets, users, support cases, certificates, settings, and more.

## Overview

EVtivity records every operator-initiated mutation across the major management entities into per-entity audit tables. Operators view per-entity history on the **History** tab of each detail page and search across all entities from the global Audit Log page.

## What Gets Audited

The table below lists the main audited entity types. The **Entity Type** filter on the audit log page lists all of them. Each row records who acted, what changed (full before/after JSON snapshot), when, and any contextual notes.

| Category | Entities |
| --- | --- |
| Operations | sites, stations, drivers, fleets, vehicles, support cases |
| Configuration | settings, smart-charging templates, config templates, firmware campaigns, station images, local auth list, invoice templates |
| Identity | users, roles, API keys |
| Roaming and certs | OCPI partners, PnC certificates |

Every audit table uses the same shape. Tokens, reservations, and pricing (split into pricing groups, tariffs, holidays, and pricing assignments) follow the same schema and the same endpoint as every other audited entity.

## Where to Find It

- **Per-entity History tab.** Open any Site, Station, Driver, Fleet, User, Support Case, Roaming Partner, Smart Charging Template, Config Template, Firmware Campaign, or Invoice Template detail page. Click the History tab to see every change ever made to that entity, newest first.
- **Global Audit Log page.** Choose **Audit** in the sidebar. Search by name, or filter by entity type, actor, action, entity id, or the **From** and **To** days (both included, in your browser's time zone). The filters stay in the page URL, so they survive a reload, the browser Back button and a shared link.

### Find Who Did What

Type a name in **Search a person, station, site or driver by name**. The page shows the entries made by a matching user, driver or API key. It also shows the entries about a matching user, driver, station, site or fleet, a deleted station included.

Example: search `CS-0042` to see every change to that station and who made it. Search a colleague's name to see everything that person changed.

The search finds only what you may see. A user limited to some sites finds no API keys and only the users of those sites. You find a user by email address only with `users:read`, and a driver only with `drivers:read`.

Failed sign-ins are entries too. Set the action filter to failed sign-ins, or follow the link on the [Access Logs](https://www.evtivity.com/docs/csms/access-logs) page.

Both views require the `audit:read` permission. Admins, Operators, Viewers and Finance Managers have it by default.

The history of a resource shows only to users who also hold that resource's read permission. For example:

- `sessions:read` for session history.
- `pricing:read` for tariff and pricing group history.
- `invoices:read` for invoice history.
- `payments:read` for the history of a recorded payment.

This covers these resources:

- Sessions, reservations, tariffs, pricing groups, holidays and pricing assignments.
- Support cases, roaming partners, certificates, smart charging and configuration templates.
- Firmware campaigns, maintenance events, AI insights and proposals.
- Notification and station message templates and SIMs.

History rows of the automatic site simulation leave out the chosen driver for users without `drivers:read`.

Entity types, actions, field names and actors show as labels in your CSMS language, such as **Invoice sent** for `invoice_sent`. An action or field without a label shows its code in words. Notes about money and stations read as sentences, such as "12.40 USD refunded" or "Station approved". A maintenance window shows as its site and its planned times in the time zone of the site, such as "Harbor Plaza, 2026-12-28 22:00 - 2026-12-29 04:00".

![Audit Log page](https://www.evtivity.com/screenshots/csms/audit.png)

### Invoice Templates

Invoice template entries record:

- `created` - a new template, with its name, the template it started from, and its first revision.
- `revision_created` - a save, with the previous and the new revision. The template content itself is not stored in the entry: each revision is kept as its own record.
- `default_changed` - the previous and the new default template.
- `archived` and `restored` - the archive date before and after.

**Go to Entity** opens the template for users with the `settings.invoiceTemplates:read` permission. A template assigned to a fleet or a driver is recorded in that fleet's or driver's history. A live preview and a letterhead upload are not recorded: the letterhead becomes part of a template only when you save it, which records a `revision_created` entry.

## Reading an Audit Row

Each row shows:

- **When.** Timestamp in your local time zone.
- **Action.** The verb that fired (`created`, `updated`, `deleted`, plus entity-specific actions like `pushed`, `assigned`, `password_reset`, `simulator_toggled`).
- **Actor.** Who made the change.
  - `operator`: a logged-in CSMS user. The `actorUserId` column shows which one.
  - `driver`: rare, only on entities a driver self-services through the portal.
  - `api_key`: an automated integration. The `actorApiKeyId` shows which key.
  - `system`: a worker job (cron, scheduler).
  - `ocpp`: a station-initiated OCPP message that triggered the change.
- **Notes.** Free-text context like "Pushed to 4 station(s)" or "cascade from pricing_group pgr_x".
- **Before / after.** Full JSON snapshots of the entity before and after the change. For `created` actions `before` is null. For `deleted`, `after` is null.

## Entry Details

Click a row on the Audit Log page or on any History tab to open the entry. The dialog shows:

- The action and entity.
- The time.
- The entity id, or **Deleted** when the entity no longer exists.
- The actor.
- The AI channel when the change came through the AI assistant, MCP or a confirmed AI action.
- The notes.

The **Changes** table lists each changed field with its **Before** and **After** value. Nested values show as `address.city`. A created entity shows **After** only, a deleted one **Before** only. Click **Show Unchanged Fields** to list every field. A redacted value reads **Hidden**.

**Not recorded** means that the entry holds no value for that side of the change. A field with **Not recorded** under **After** was not necessarily changed.

**Go to Entity** opens the entity's page. It shows when the entity still exists, has its own page, and you have the permission for that page.

![Audit entry details](https://www.evtivity.com/screenshots/csms/audit-entry-detail.png)

## Sensitive Data

Audit rows never persist password hashes, encrypted secrets, certificate private keys, or API key hashes. The redactor replaces those fields with the literal string `<redacted>` before writing. Setting values whose key ends in `Enc` or `_enc` are also redacted.

If you ever query audit JSONB directly in SQL, the redaction is already applied:

```sql
-- Find every site whose carbon region was changed in the last 7 days
SELECT entity_id_snapshot,
       before->>'carbonRegionCode' AS old_region,
       after->>'carbonRegionCode' AS new_region,
       actor_user_id, created_at
FROM site_audit_log
WHERE action = 'updated'
  AND created_at > NOW() - INTERVAL '7 days'
  AND before->>'carbonRegionCode' IS DISTINCT FROM after->>'carbonRegionCode'
ORDER BY created_at DESC;
```

## Retention

Audit rows older than 1095 days (`audit.retentionDays`) are deleted by a daily job. Change the period in **Settings > Data Retention**. See [Data Retention](https://www.evtivity.com/docs/configuration/data-retention) for every retention setting.

## API Access

The API serves the audit log under `/v1/audit`. It requires the `audit:read` permission, and each entity's history also needs its own read permission (see above).

- `GET /v1/audit/{entityType}/{entityId}`: paginated history for one entity.
- `GET /v1/audit`: cross-entity search with `search` (a name) and the filters `entityType`, `entityId`, `action`, `actor`, `actorUserId`, `actorDriverId`, `from`, `to`.

See the [API reference](https://www.evtivity.com/api-reference/audit) for the full schemas.

## When Something Looks Missing

A few changes intentionally do NOT appear in the audit log:

- Driver self-service actions through the portal (the audit feature scopes to operator-initiated mutations).
- Internal OCPP event projections that don't change operator-managed fields (status updates from heartbeats, meter values, etc).
- Read operations.

If an operator action is missing from the audit log when you expect it, file a bug with the route name and timestamp.
