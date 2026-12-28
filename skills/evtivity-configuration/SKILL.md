---
name: evtivity-configuration
description: "Configure EVtivity: environment variables, secrets such as JWT_SECRET, operator and driver auth, roles, MFA, reCAPTCHA, database, migrations, seed, data retention, Redis users, OCPP ports, TLS, security profiles and data plans for cellular stations. Use to change a setting or harden an install. Not for a blocked sign-in (evtivity-troubleshoot)."
license: MIT
metadata:
  evtivity-version: "0.1.57"
  evtivity-release: "v0.1.57-beta.2"
  evtivity-commit: "fb0a24d3a88257d522e9ad9e2ebea73ad7f7a47d"
  evtivity-docs-section: configuration
---

# EVtivity configuration

Not for: sign-in that fails right now or a service that does not start (use evtivity-troubleshoot), Helm values and CDK config (use evtivity-deployment), payment provider credentials (use evtivity-billing).

This skill tells you where a setting lives and how to change it safely. The website docs are the source of truth: read the reference, then follow the workflow here.

## Step 1: find where the value lives

| Surface | What goes there | How to change it | Takes effect |
| --- | --- | --- | --- |
| Environment variables | Ports, URLs, database and Redis connections, `JWT_SECRET`, `SETTINGS_ENCRYPTION_KEY`, OCPP TLS files, rate limits, seed credentials, `PAYMENTS_ALLOW_SIMULATED` | `.env` for Docker Compose, chart values for Helm, `config/<env>.yaml` for AWS CDK | After the service restarts |
| Dashboard settings (database) | Integrations (Stripe, Adyen, S3, SMTP, Twilio, reCAPTCHA, Google Maps, Plug and Charge), MFA methods, the data plan values (heartbeat, meter values, CSMS ping), offline command queue TTL, company currency | Settings page, or `PUT /v1/settings/:key` | Without a restart (readers cache briefly) |
| Helm or CDK `appSettings` | Seed values for selected dashboard settings at install or upgrade | Chart values or CDK config | When the settings job runs |

- Integration credentials are never environment variables. They are dashboard settings, stored AES-256-GCM encrypted. The mail server too: Settings > Notification > SMTP Email holds host, port (blank means 587), username, password and sender; `SMTP_HOST` is no longer read. A new Docker Compose stack has the test server there (`mailpit`, port 1025, tools profile). Never enter `localhost`: inside a container that is the container itself.
- Frontend variables need the `VITE_` prefix. In Helm and Docker images the frontends read the API URL at runtime from `/runtime-config.js` (evtivity-deployment).

## Goal to setting map

| Goal | Change | Reference |
| --- | --- | --- |
| Set production secrets | `JWT_SECRET`, `SETTINGS_ENCRYPTION_KEY` | `references/environment-variables.md` |
| Change the first admin or driver login | `INITIAL_ADMIN_EMAIL`, `INITIAL_ADMIN_PASSWORD`, `INITIAL_ADMIN_MUST_RESET_PASSWORD`, `INITIAL_DRIVER_*` (first seed only) | `references/environment-variables.md` |
| Allow other machines to reach Compose ports | `BIND_IP` for user-facing ports, `INFRA_BIND_IP` (default `127.0.0.1`) for Postgres, pgAdmin, Mailpit, FTP and monitoring | `references/environment-variables.md` |
| Expose the worker queue depth to Prometheus | `WORKER_METRICS_PORT` (unset: the endpoint does not listen; 9092 is the usual port) | `references/environment-variables.md` |
| Show or change the database password of a Docker Compose stack | `./scripts/compose-secrets-env.sh --show-database-password`, `--new-database-password`, `--own-database-password`. `POSTGRES_PASSWORD` counts only before the first start | `references/database-setup.md` |
| Point at another database or Redis | `DATABASE_URL`, `REDIS_URL` | `references/database-setup.md` |
| Keep the database small, change how long logs and meter values are kept | Settings > Data Retention in the CSMS (`logs.*.retentionDays` and the other retention settings, `PUT /v1/settings/data-retention`); Helm and CDK do not set them | `references/data-retention.md` |
| Fix "too many connections" | `DB_POOL_MAX` per process, sum below Postgres `max_connections` | `references/environment-variables.md` |
| Cross-subdomain cookies | `COOKIE_DOMAIN`, plus `CSMS_URL`, `PORTAL_URL`, `CORS_ORIGIN` | `references/environment-variables.md` |
| Make station QR codes open the operator's mobile app | Settings > Company Info > Driver Portal URL as the https base address (a public domain), plus the deployment settings `mobile.app.iosAppIds` and `mobile.app.androidAppLinks` (Helm `appSettings.mobile.app.*`, CDK `mobileAppLinks`) and the domain in each app brand; an http LAN address always opens the browser | evtivity-csms skill, Settings page; evtivity-mobile-app skill, white-labeling page |
| Script against the API | API key from the dashboard, sent as Bearer | `references/authentication.md` |
| Restrict what a user can do | Custom role from `resource:action` permissions | `references/authentication.md` |
| Turn on two-factor authentication (MFA), switch a method off | Settings > Security > Two-Factor Authentication | `references/multi-factor-authentication.md`, `references/mfa-method-off.md` |
| Turn on reCAPTCHA, or get back in when it refuses everyone | Settings > Security > reCAPTCHA; the way back is `RECAPTCHA_DISABLED=true` on the API | `references/recaptcha.md` |
| Change the password rules or how long sessions last | Settings > Security > Passwords and Sessions | `references/passwords-and-sessions.md` |
| Stations on TLS (profiles 2 and 3) | `OCPP_TLS_PORT`, `OCPP_TLS_CERT`, `OCPP_TLS_KEY`, `OCPP_TLS_CA` (or the `*_PEM` variants), `OCPP_STATION_TLS_URL` on the API | `references/ocpp-tls.md`, `references/environment-variables.md` |
| Run several OCPP servers | `OCPP_INSTANCE_ID` per instance | `references/ocpp-server.md` |
| Cut station data use, set up stations on cellular data plans | The data plan: set on the station (Configurations tab), else Cellular for a confirmed SIM, else the site's plan (site Details tab), else Wi-Fi or wired. Plan values with AC and DC charging readings in Settings > Integrations & Features > OCPP (AC or DC comes from the connector types); one complete template per plan and OCPP version: push the matching one and change nothing | `references/cellular-setup.md`, `references/data-usage-defaults.md`, why each value: `references/cellular-values.md` |
| Turn WebSocket compression off for debugging | `OCPP_WS_COMPRESSION=false` on the OCPP server | `references/ocpp-settings.md` |
| Open or approval-based station onboarding | `REGISTRATION_POLICY` at first install, later in the dashboard | `references/environment-variables.md` |
| Turn on automatic insights, AI workers or the MCP server | Settings > AI in the dashboard: `opsAi.enabled`, `aiInsights.*`, `aiWorkers.*`, `ai.mcp.*` (all AI features off by default) | evtivity-csms skill, Settings page |
| Cap AI token use | `ai.budget.companyMonthlyTokens`, `ai.budget.siteMonthlyTokens`, `ai.budget.siteDailyTokens`, `ai.budget.userDailyTokens` (input plus output tokens, days in UTC, months in the system timezone) | evtivity-csms skill, AI usage page |
| Allow the test payment provider | `PAYMENTS_ALLOW_SIMULATED=true` on API, OCPP and worker (never in production) | `references/environment-variables.md` |

`references/environment-variables.md` is long: grep it for the variable, for example `grep -n 'OCPP_TLS' references/environment-variables.md`.

## Workflow: change an environment variable

1. Look up the variable, its default and the services that read it.
2. Set it: Docker Compose reads `.env` at the repo root (`docker-compose.yml` has a shell default for each, `${VAR:-default}`). Helm or AWS CDK: the chart value or CDK config key (evtivity-deployment).
3. Restart the services that read it. Compose: `docker compose up -d <service>` recreates a container whose environment changed.
4. Confirm: `docker compose exec <service> printenv <VAR>`, `curl -s http://localhost:7102/v1/health`, and `docker compose logs <service> --tail=50`, which shows a startup error when a value fails validation (each service validates its variables at start and exits on an invalid value).

## Other workflows

| Task | File |
|---|---|
| Production secrets | `references/workflow-secrets.md` |
| Sign-in, MFA, SSO, roles, reCAPTCHA | `references/workflow-authentication.md` |
| Database, migrations, seed, retention | `references/workflow-database.md` |
| OCPP ports, TLS, security profiles | `references/workflow-ocpp-server.md` |

## Safety

Confirm with the user before you change or rotate `SETTINGS_ENCRYPTION_KEY`, run `npm run db:seed -- --apply-config` on real data, change `DATABASE_URL` on a running install, or set `PAYMENTS_ALLOW_SIMULATED=true` anywhere that is not a test install. Never print secrets back to the user unless they ask. Never commit `.env` files.

## References

Generated from the website docs. Never edit them. The first line of each page is its live URL: link it when you answer. To find a page this file does not name, open `references/index.md` (one line per page: file, title, description).

The `references/workflow-*.md` files are hand-written: they hold the steps of this skill and are edited here.
