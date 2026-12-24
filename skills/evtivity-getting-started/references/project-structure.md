Generated from https://www.evtivity.com/docs/getting-started/project-structure. Do not edit.

# Project Structure

How the EVtivity monorepo is organized.

This page lists the packages, services and key folders of the EVtivity repository. EVtivity is a monorepo managed with npm workspaces. All packages use the `@evtivity/*` namespace and ESM modules.

## Packages

The packages of the repository are in `packages/`.

| Package      | Path                    | Purpose                                              |
|--------------|-------------------------|------------------------------------------------------|
| `api`        | `packages/api`          | Fastify REST API (port 7102)                         |
| `ocpp`       | `packages/ocpp`         | WebSocket server for OCPP 1.6, 2.0.1 and 2.1 (port 7103)|
| `worker`     | `packages/worker`       | BullMQ background jobs (see Worker Responsibilities below)                  |
| `csms`       | `packages/csms`         | React operator dashboard                             |
| `portal`     | `packages/portal`       | React driver portal                                  |
| `ocpi`       | `packages/ocpi`         | OCPI 2.2.1 and 2.3.0 roaming server (port 7104)     |
| `ocpi-simulator` | `packages/ocpi-simulator` | Simulated OCPI roaming partners for testing |
| `css`        | `packages/css`          | Charging station simulator                           |
| `database`   | `packages/database`     | Drizzle ORM schema, migrations, and seeds            |
| `lib`        | `packages/lib`          | Shared utilities: logger, errors, events, encryption, cost calculator |
| `load-rules` | `packages/load-rules`   | Load management rules, shared with the Local Controller |
| `ocpp-protocol` | `packages/ocpp-protocol` | OCPP message framing, and the types and validators generated from the schemas |
| `services`   | `packages/services`     | Domain services shared by the API and the worker     |
| `payments`   | `packages/payments`     | Payment provider interface with the Stripe, Adyen and simulated providers |
| `payment-terminals` | `packages/payment-terminals` | Payment terminal providers, ID TECH and simulated |
| `sim-providers` | `packages/sim-providers` | SIM provider clients for Hologram and 1NCE |
| `ai`         | `packages/ai`           | AI core: Anthropic, OpenAI, Gemini and DeepSeek adapters, prompt helpers and redaction |
| `v2g-exi`    | `packages/v2g-exi`      | ISO 15118 EXI message encoding and decoding for Plug and Charge |
| `octt`       | `packages/octt`         | OCPP conformance test runner                         |
| `codegen`    | `packages/codegen`      | OCPP schema to TypeScript code generator             |

## Worker Responsibilities

The `worker` package runs the BullMQ workers. Their jobs come from the worker's own cron schedules, from the API and the OCPP server, or from Redis pub/sub channels that the worker bridges into queues.

| Area                    | Purpose                                                                                                                                                                                                                                                              |
|-------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Cron jobs**           | Reads the `cronjobs` table on startup and schedules every handler. Includes payment reconciliation, dashboard snapshots, stale-session cleanup, guest-session expiry sweeps, tariff boundary checks, and reservation expiry. None of these run without the worker.   |
| **Load management**     | Site-level smart-charging coordinator. Runs every 10 seconds, computes per-station power allocations, and dispatches the limits as charging profiles, for the whole station and for charging EVSEs. Without it, load distribution never updates.                                                     |
| **Guest sessions**      | Subscribes to `csms_events` for `TransactionStarted` and `TransactionEnded`. On start, links the guest session to the charging session. On end, captures or cancels the pre-authorization and sends a receipt.                                                         |
| **Reservation activation** | Subscribes to `reservation_schedule`. When the API creates a reservation with a future `startsAt`, the worker schedules a delayed BullMQ job. At `startsAt` it sends `ReserveNow` to the station and flips the reservation from `scheduled` to `active`.          |
| **Remote start timeout** | Times out a portal or guest start that the station accepted but never began.                                                                                                                                                                                                           |
| **Payments**            | Applies delayed payment provider events and payment terminal events, and runs the delayed stop of a start refused for missing fleet credit.                                                                                                                         |
| **Fleet billing**       | Creates the scheduled fleet and member invoices and passes fleet billing changes on to each member.                                                                                                                                                                 |
| **Stations**            | Sends maintenance changes to every station of a site, renders station display messages, and alerts drivers who watch a station when it becomes free.                                                                                                                |
| **Reports**             | Generates the reports operators request or schedule.                                                                                                                                                                                                                 |
| **AI**                  | Runs the background AI jobs, generates and translates AI insights, and drafts the replies to driver support cases.                                                                                                                                                  |
| **Driver avatars**      | Deletes avatar images the API could not remove.                                                                                                                                                                                                                       |
| **OCTT conformance runs**  | Subscribes to `octt_run`. When an operator clicks Run Tests on the Settings Conformance tab, the worker enqueues the run and executes the OCTT runner against the target SUT.                                                                                                   |

In production the worker is deployed as its own pod or container. In local development you must start it explicitly with `npm run dev:worker` for any of these features to function. See [Installation](https://www.evtivity.com/docs/getting-started/installation) for how to run it alongside the other services.

## Key Directories

```bash
evtivity-csms/
  packages/          # All application and library packages
  schemas/          # OCPP 1.6, 2.0.1 and 2.1 JSON schemas
  scripts/           # Build, release, and dev scripts
  .env.example       # Environment variable reference
  docker-compose.yml # Docker service definitions
```

## TypeScript Configuration

The backend packages share a base TypeScript config with these settings:

- **Strict mode** enabled
- **Project references** for cross-package builds
- **ES2022** target
- **NodeNext** module and module resolution

Each of them extends the base config and adds its own paths and references. The two frontends, `csms` and `portal`, have their own config with `ESNext` modules and `Bundler` module resolution.

## Adding an Environment Variable

When adding a new environment variable, update all 5 locations: Zod config schema, `.env.example`, `docker-compose.yml`, Helm `values.yaml`, and Helm `configmap.yaml`.
