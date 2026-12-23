Generated from https://www.evtivity.com/docs/csms/audit-logs. Do not edit.

# Audit Logs

Per-entity history of every operator-initiated change across sites, stations, drivers, fleets, users, support cases, certificates, settings, and more.

## Overview

EVtivity records every operator-initiated mutation across the major management entities into per-entity audit tables. Operators view per-entity history on the **History** tab of each detail page and search across all entities from the global Audit Log page.

## What Gets Audited

Each audited entity type has its own audit table. The table below lists the main ones. The **Entity Type** filter on the audit log page lists all of them. Each row records who acted, what changed (full before/after JSON snapshot), when, and any contextual notes.

| Category | Entities |
| --- | --- |
| Operations | sites, stations, drivers, fleets, vehicles, support cases |
| Configuration | settings, smart-charging templates, config templates, firmware campaigns, station images, local auth list, invoice templates |
| Identity | users, roles, API keys |
| Roaming and certs | OCPI partners, PnC certificates |

Every audit table uses the same shape. Tokens, reservations, and pricing (split into pricing groups, tariffs, holidays, and pricing assignments) follow the same schema and the same endpoint as every other audited entity.

## Where to Find It

- **Per-entity History tab.** Open any Site, Station, Driver, Fleet, User, Support Case, Roaming Partner, Smart Charging Template, Config Template, Firmware Campaign, or Invoice Template detail page. Click the History tab to see every change ever made to that entity, newest first.
- **Global Audit Log page.** Choose **Audit** in the sidebar. Filter by entity type, actor, action, entity id, or the **From** and **To** days (both included, in your browser's time zone). The filters stay in the page URL, so they survive a reload, the browser Back button and a shared link.

Both views require the `audit:read` permission. Admins, Operators, Viewers and Finance Managers have it by default. The history of a resource shows only to users who also hold that resource's read permission, for example `sessions:read` for session history, `pricing:read` for tariff and pricing group history, `invoices:read` for invoice history, and `payments:read` for the history of a recorded payment. This covers sessions, reservations, tariffs, pricing groups, holidays and pricing assignments, support cases, roaming partners, certificates, smart charging and configuration templates, firmware campaigns, maintenance events, AI insights and proposals, notification and station message templates and SIMs. History rows of the automatic site simulation leave out the chosen driver for users without `drivers:read`.

Entity types, actions, and actors show as labels in your CSMS language, such as **Invoice sent** for `invoice_sent`. An action without a label shows its code in words.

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
  - `operator` &mdash; a logged-in CSMS user. The `actorUserId` column shows which one.
  - `driver` &mdash; rare, only on entities a driver self-services through the portal.
  - `api_key` &mdash; an automated integration. The `actorApiKeyId` shows which key.
  - `system` &mdash; a worker job (cron, scheduler).
  - `ocpp` &mdash; a station-initiated OCPP message that triggered the change.
- **Notes.** Free-text context like "Pushed to 4 station(s)" or "cascade from pricing_group pgr_x".
- **Before / after.** Full JSON snapshots of the entity before and after the change. For `created` actions `before` is null. For `deleted`, `after` is null.

## Entry Details

Click a row on the Audit Log page or on any History tab to open the entry. The dialog shows the action and entity, the time, the entity id (or **Deleted** when the entity no longer exists), the actor, the AI channel when the change came through the AI assistant, MCP or a confirmed AI action, and the notes.

The **Changes** table lists each changed field with its **Before** and **After** value. Nested values show as `address.city`. A created entity shows **After** only, a deleted one **Before** only. Click **Show Unchanged Fields** to list every field. A redacted value reads **Hidden**. Field names show in English in every language.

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

Two endpoints under `/v1/audit`. Both require the `audit:read` permission, and each entity's history also needs its own read permission (see above).

- `GET /v1/audit/{entityType}/{entityId}` &mdash; paginated history for one entity.
- `GET /v1/audit` &mdash; cross-entity search with filters: `entityType`, `entityId`, `action`, `actor`, `actorUserId`, `actorDriverId`, `from`, `to`.

See the [API reference](https://www.evtivity.com/api-reference/audit) for the full schemas.

## When Something Looks Missing

A few changes intentionally do NOT appear in the audit log:

- Driver self-service actions through the portal (the audit feature scopes to operator-initiated mutations).
- Internal OCPP event projections that don't change operator-managed fields (status updates from heartbeats, meter values, etc).
- Read operations.

If an operator action is missing from the audit log when you expect it, file a bug with the route name and timestamp.
