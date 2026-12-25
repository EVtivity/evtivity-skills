Generated from https://www.evtivity.com/docs/csms/access-logs. Do not edit.

# Access Logs

View the audit trail of CSMS user, driver portal, API client, and background worker activity.

## Overview

The Access Logs page captures every authenticated request and background job run across the platform. Four tabs split the data by source so you can investigate one surface at a time without sifting through unrelated traffic.

![The CSMS Log tab with the time, user, action and IP address of each request.](https://www.evtivity.com/screenshots/csms/access-logs.png)

## Tabs

Open **Logs** in the sidebar.

- **CSMS Log**: operator dashboard requests authenticated with a session cookie.
- **Portal Log**: driver portal requests authenticated with a driver session cookie.
- **API Log**: all `/v1/*` requests, including both session-authenticated and API-key-authenticated calls. Use the **Method** and **Status** filters to narrow results. **Status** picks a class of HTTP status: **All Statuses**, `2xx`, `3xx`, `4xx` or `5xx`.
- **Workers**: background job runs from the BullMQ worker. Filter by **Queue** (`cron-jobs`, `load-management`, `guest-session-events`) or **Status** (`started`, `completed`, `failed`).

Search a name, an email address, an action or a path in the search field of a tab. Failed sign-ins are not in the CSMS Log. They are entries of the [audit log](https://www.evtivity.com/docs/csms/audit-logs), and the page links to them.

Each filter applies to the whole log, not only the page you see: the list, its pages and its total count show only the matching entries. A filter change opens page 1. The filters stay in the page URL, so a reload or a shared link keeps them. Switching to another tab clears them.

Every tab has **From** and **To** day filters. Both days are included and count in your browser's time zone. Set one of them for an open range. **To** cannot be before **From**, and **Clear Dates** removes both. The days stay in the page URL, so a reload or a shared link keeps them.

Server-sent event streams (`/v1/events/stream`) are excluded so long-lived connections don't flood the table.

## Log Fields

Each row records timestamp, user (or API key name on the API tab), action or path, HTTP method and status (API tab), and duration. Actions read in plain words, such as **OCPP Command: Sent or Created** or **Passkey Added**. Click a row to expand the request IP address, user agent, and request body when one was captured.

The Workers tab shows job name, queue, start time, duration, and the full error stack when a job failed.

## Sensitive Data

The notification dispatcher redacts sensitive content before persisting it to the notification history. Six-digit verification codes and `token`, `code`, `verifyToken`, `verificationToken`, `magicToken`, `resetToken`, and `otp` query parameters are replaced with `<redacted>` in:

- `mfa.*` events (TOTP setup confirmations, SMS and email verification codes)
- `driver.ForgotPassword` and `operator.ForgotPassword` (reset links)
- `driver.AccountVerification` (email verification links)
- `driver.Welcome` (initial verification link)

The redaction applies to both subject and body fields. Other operator emails and audit log entries are unaffected.

Request bodies in the API, CSMS and Portal tabs are stored with passwords, secrets, API keys, HMAC keys, one-time and recovery codes, private keys and settings values replaced by `[REDACTED]`. A CSV upload keeps only its size and row count. Secret codes in a path, such as the one of a guest session, are left out. Email addresses in Portal requests are shortened, such as `w***@example.com`. The list applies the same redaction again when it shows an entry.

## Retention

Access logs and worker job logs are kept for 30 days by default (`logs.access.retentionDays`, `logs.workerJob.retentionDays`). Change them in **Settings > Data Retention**. See [Data Retention](https://www.evtivity.com/docs/configuration/data-retention) for every retention setting and the prune jobs.

## API Access

`GET /v1/access-logs` returns the same data the CSMS, Portal, and API tabs render. `GET /v1/worker-logs` powers the Workers tab. Both require the `logs:read` permission and take optional `from` and `to` timestamps, both included. See the [API reference](https://www.evtivity.com/api-reference/access-logs) for query parameters.

Every signed-in user, fleet users included, records its own sign-in and sign-out with `POST /v1/access-logs/me`. The body holds only `action`, `login` or `logout`, and the entry names the signed-in user. It needs no permission. `POST /v1/access-logs`, which records the CSMS actions, needs `logs:write`.
