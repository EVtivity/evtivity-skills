Generated from https://www.evtivity.com/docs/getting-started/introduction. Do not edit.

# Introduction

What EVtivity CSMS is, the AI-powered EV charging platform, what it does, and how it is built.

## What is EVtivity?

EVtivity is an AI-powered, open-source charging station management system (CSMS) for EV charging network operators, charge point operators, and developers. It handles the full lifecycle of EV charging: station management, driver authentication, session monitoring, billing, and roaming. A built-in AI assistant answers operator questions, reads attachments such as a photo of a charger screen, a PDF, or a log, and drafts support replies.

![CSMS Dashboard with station counts, revenue and active AI insights](https://www.evtivity.com/screenshots/csms/dashboard.png)

## Key Features

### Charging Network

- **OCPP 1.6, 2.0.1 and 2.1** on one server, with [conformance tests](https://www.evtivity.com/docs/conformance/overview) for the CSMS in all three versions.
- **[Real-time monitoring](https://www.evtivity.com/docs/csms/dashboard)** of station status, connectors and active sessions, with trend charts.
- **[Stations](https://www.evtivity.com/docs/csms/stations)** with onboarding approval, security profiles, [units](https://www.evtivity.com/docs/csms/station-units) for one station built from several charger boxes, and [messages on station screens](https://www.evtivity.com/docs/csms/display-messages).
- **[Sites](https://www.evtivity.com/docs/csms/sites)** with a 3D and 2D layout of where each station stands.
- **[Local Controllers](https://www.evtivity.com/docs/csms/local-controllers)** that keep a site charging, authorizing RFID cards and sharing power while its internet connection is down.
- **[Firmware updates](https://www.evtivity.com/docs/csms/firmware-updates)** as campaigns across groups of stations, including signed firmware, and [maintenance windows](https://www.evtivity.com/docs/csms/maintenance) that take stations out of service.
- **[Cellular stations](https://www.evtivity.com/docs/csms/sims)** with SIM records, the SIM status, data sessions and alerts from Hologram or 1NCE, and SIM charts on the Dashboard.

### Energy

- **[Load management](https://www.evtivity.com/docs/csms/load-management)** shares site power within every transformer, panel and circuit limit, with battery and solar supply.
- **[Smart charging](https://www.evtivity.com/docs/csms/smart-charging)** with charging profile templates, and [route-aware charging](https://www.evtivity.com/docs/csms/route-aware-charging) that charges each depot vehicle by its departure time for its next route.

### Drivers

- **[Driver portal](https://www.evtivity.com/docs/portal/charging)** and **[mobile app](https://www.evtivity.com/docs/mobile-app/overview)** to find stations, start and pay for sessions and open support cases, both white-labeled with your brand.
- **[Guest charging](https://www.evtivity.com/docs/portal/guest-charging)** with a QR code and a credit card, without an account.
- **[RFID cards](https://www.evtivity.com/docs/csms/tokens)** with prepaid balances, [local authorization lists](https://www.evtivity.com/docs/csms/local-auth-list) for offline stations, and [Autocharge](https://www.evtivity.com/docs/csms/autocharge) by vehicle ID.
- **[Reservations](https://www.evtivity.com/docs/csms/reservations)** that hold a connector for a driver.

### Billing

- **[Payments](https://www.evtivity.com/docs/integrations/payment-providers)** through Stripe, with Apple Pay and Google Pay, or Adyen, including refunds and Stripe Connect payouts to site hosts.
- **[Tariffs](https://www.evtivity.com/docs/csms/pricing)** for energy, time, session and idle fees, with time-of-day, holiday and energy threshold rules.
- **[Invoices](https://www.evtivity.com/docs/csms/invoice-templates)** and credit notes from your own templates, checked against per-country rules, and [EN 16931 e-invoices](https://www.evtivity.com/docs/csms/e-invoicing) such as ZUGFeRD, XRechnung and Peppol.
- **[Finance](https://www.evtivity.com/docs/csms/finance)** with lists of [invoices](https://www.evtivity.com/docs/csms/invoices) and [payments](https://www.evtivity.com/docs/csms/payments), payments you record by hand, finance exports and Finance Manager users.
- **[Fleets](https://www.evtivity.com/docs/csms/fleets)** with their own pricing, RFID cards, account billing and Fleet Manager users.

### Operations

- **[OCPI roaming](https://www.evtivity.com/docs/csms/roaming)** with partner networks over OCPI 2.2.1 and 2.3.0.
- **[Plug and Charge](https://www.evtivity.com/docs/csms/certificates)** (ISO 15118) and Mutual TLS station certificates.
- **[Notifications](https://www.evtivity.com/docs/csms/notifications)** by email, SMS, push and webhooks, with templates you edit.
- **[Reports](https://www.evtivity.com/docs/csms/reports)** on revenue, utilization, energy, CO₂ avoided and NEVI compliance, as CSV, PDF or Excel, on demand or on a schedule.
- **[Support cases](https://www.evtivity.com/docs/csms/support-cases)** with threaded messages, attachments, linked sessions and refunds.

### AI

- **[AI assistant](https://www.evtivity.com/docs/csms/ai-assistant)** with Anthropic, OpenAI, Gemini or DeepSeek. It answers questions in plain language and drafts support replies in the language of the driver. The changes it proposes run only after you confirm. It redacts secrets and personal data before they reach the model.
- **[AI insights](https://www.evtivity.com/docs/csms/ai-insights)** with likely causes and suggested fixes for offline or faulted stations, failed sessions and refused authorizations.
- **[MCP server](https://www.evtivity.com/docs/integrations/mcp-server)** for AI agents, limited to the permissions and sites of their API key.

### Security and Platform

- **[Roles and permissions](https://www.evtivity.com/docs/csms/users)**: Admin, Operator, Viewer, Fleet Manager and Finance Manager roles, permissions per user and access limited to chosen sites.
- **[Sign-in security](https://www.evtivity.com/docs/configuration/authentication)** with two-factor authentication by email, authenticator app or SMS, passkeys, recovery codes and SAML single sign-on.
- **[Audit logs](https://www.evtivity.com/docs/csms/audit-logs)** of every operator change, and an [access log](https://www.evtivity.com/docs/csms/access-logs) of operator, driver, API and background activity.
- **[Charging station simulator](https://www.evtivity.com/docs/simulator/overview)** for OCPP 1.6, 2.0.1 and 2.1 stations, to test without hardware.
- **Deployment** with [Docker Compose](https://www.evtivity.com/docs/deployment/docker-compose), a [Helm chart](https://www.evtivity.com/docs/deployment/helm-chart) or [AWS CDK](https://www.evtivity.com/docs/deployment/aws), with optional Prometheus, Grafana and Loki monitoring.

## Architecture

EVtivity is a monorepo. The core services are the REST API (Fastify), OCPP WebSocket server, and Worker (BullMQ), backed by PostgreSQL and Redis. Two React frontends (CSMS Dashboard and Driver Portal) connect to the API. Supporting services include the OCPI roaming server and the charging station simulator.

**EVtivity Architecture**

- Dashboard: for operators
- Driver Portal: web
- Mobile App: iOS and Android
- Charging Stations: or the simulator
- Roaming Partners: other networks
- REST API: Fastify
- OCPP Server: WebSocket
- OCPI Server
- PostgreSQL and Redis: PostgreSQL stores the data. Redis carries commands, events and jobs between the services.
- Worker: BullMQ: jobs, email, reports

Connections:

- Dashboard -> REST API
- Driver Portal -> REST API
- Mobile App -> REST API
- Charging Stations <-> OCPP Server
- Roaming Partners <-> OCPI Server
- REST API <-> PostgreSQL and Redis
- OCPP Server <-> PostgreSQL and Redis
- OCPI Server <-> PostgreSQL and Redis
- Worker <-> PostgreSQL and Redis

Shared packages (`lib`, `database`, `services`, `payments`, `ai`) hold the code the services share. Each service validates its own environment variables with Zod.

All packages use the `@evtivity/*` namespace, ESM modules, and strict TypeScript.

## Tech Stack

| Layer      | Technology                                    |
|------------|-----------------------------------------------|
| Runtime    | Node.js 26, TypeScript          |
| API        | Fastify                                       |
| ORM        | Drizzle ORM                                   |
| Database   | PostgreSQL 17                                 |
| Cache      | Redis 8                                       |
| Frontend   | React 19, Vite, Tailwind CSS                  |
| i18n       | i18next (5 languages: English, German, Spanish, Simplified Chinese, Traditional Chinese) |

## License

EVtivity is licensed under the Business Source License 1.1 (BUSL-1.1).

- **Single-tenant production use is free.** You can run EVtivity to manage your own charging stations without a commercial license.
- **Multi-tenant SaaS requires a commercial license.** Offering EVtivity as a hosted service to multiple independent customers is not permitted without a license.
- **Converts to Apache 2.0** four years after each version is released.

Contact evtivity@gmail.com for commercial licensing.

## Next Steps

- [Quick Start](https://www.evtivity.com/docs/getting-started/quick-start) to run EVtivity with Docker in minutes
- [Installation](https://www.evtivity.com/docs/getting-started/installation) for local development setup
- [Project Structure](https://www.evtivity.com/docs/getting-started/project-structure) to understand the codebase
