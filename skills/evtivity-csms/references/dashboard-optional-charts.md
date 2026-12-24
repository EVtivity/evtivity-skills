Generated from https://www.evtivity.com/docs/csms/dashboard-optional-charts. Do not edit.

# Local Controller, SIM and Worker Charts

The Dashboard charts for Local Controllers, SIMs and worker jobs, which are hidden by default.

These charts are hidden by default. Show them with **Customize** (see [Customize the Live Dashboard](https://www.evtivity.com/docs/csms/dashboard-customize)).

## Local Controllers

While **Enable Local Controllers** is on (see [Turn On Local Controllers](https://www.evtivity.com/docs/csms/local-controller-turn-on)), three Local Controller charts are available. They are hidden by default: show them in [customize mode](https://www.evtivity.com/docs/csms/dashboard-customize). While the setting is off, the charts are not shown or offered, and a layout that holds them keeps their place for when it is on again. Each chart needs the `stations:read` permission and shows the controllers of your sites only.

- **Local Controller Status**: two bars. **Controllers** counts your controllers online and offline. **Member Stations** counts their members online, **Offline Through Controller** (the member is offline because its controller is offline) and **Offline** (the member is offline while its controller is online).
- **Local Controller Held Messages and Link Drops**: per controller, the transaction messages it holds now after the CSMS refused them repeatedly (see [held messages](https://www.evtivity.com/docs/csms/local-controller-offline)). It also shows how often the controller's link to the CSMS dropped in the chosen date range. CSMS restarts are not counted. Link drops come from the connection log, which keeps 90 days by default.
- **Local Controller Budget**: per controller that runs a [delegated panel](https://www.evtivity.com/docs/csms/local-controller-power-sharing), the zone budget it last reported in kW beside what its members draw now. A budget that is older than 60 seconds while the controller is online, not bounded, or for an older zone configuration shows as unconfirmed in the tooltip.

Example: a depot controller with 12 members reports a budget of 138 kW (200 A x 230 V x 3 phases) while its members draw 96 kW. The bars show 138 and 96.

## SIMs

While a SIM provider is on (Hologram or 1NCE, see [SIM Providers](https://www.evtivity.com/docs/integrations/sim-providers)), four SIM charts are available. They are hidden by default: show them in [customize mode](https://www.evtivity.com/docs/csms/dashboard-customize). While both providers are off, the charts are not shown or offered, and a layout that holds them keeps their place for when a provider is on again. **Read Signal from Stations** alone does not show them. Each chart needs the `sims:read` permission. A user with access to some sites only sees the SIMs attached to stations of those sites, with the data from while they were attached there.

The charts show only what a **Refresh** on a station's [Connectivity](https://www.evtivity.com/docs/csms/station-connectivity) tab or on a [SIM](https://www.evtivity.com/docs/csms/sims) page stored. They never call the provider.

- **SIMs by State**: one bar per provider state of each SIM's last Refresh: **Active**, **Suspended**, **Pending**, **Inactive** and **Other** (test or unknown). **Not Fetched** counts SIMs without a stored status, and **Deactivated in CSMS** counts SIMs deactivated in the CSMS, whatever the provider reports.
- **SIMs Near Their Data Limit**: the 10 active SIMs that use the largest share of the data limit their provider reports. A bar is red at the limit, amber from 80 percent and blue below. The line under the title counts the SIMs at and near the limit.
- **SIM Data Used**: the cellular data of the stored SIM sessions in the chosen date range, per day, by the day each session ended.
- **SIM Alerts**: the stored SIM alerts in the chosen date range, by kind: **Data Limit Reached**, **Data Warning**, **Moved to Another Device**, **Device Model Changed** and **First Device**.

Example: a SIM with a 1 GB limit that used 850 MB at its last Refresh shows an amber bar at 85 percent.

## Worker Jobs and Cron Jobs

The worker runs the background jobs and the scheduled (cron) jobs of the CSMS. These charts show its work. They are hidden by default: show them in [customize mode](https://www.evtivity.com/docs/csms/dashboard-customize). They show and are offered only to users with the dashboard permission (`dashboard:read`), the logs permission (`logs:read`) and access to all sites, because the jobs cover the whole company.

- **Worker Jobs by Queue**: one bar per queue for the jobs started in the last 24 hours, split into **Completed**, **Failed**, **Running** and **Unfinished**. A job is unfinished when it started 30 minutes ago or more and never finished: the worker stopped in the middle of it, or it still runs. The line under the title counts the jobs, the failed jobs and the unfinished jobs.
- **Worker Job Throughput**: the jobs started in each hour of the last 24 hours, completed and failed, in your time zone.
- **Worker Job Duration**: the **Average** and **Longest** duration in seconds of the jobs that finished in the last 24 hours, per queue.
- **Cron Jobs**: a full-width table of every scheduled job with the columns **Cron Job**, **Status**, **Last Run**, **Duration** and **Schedule**. A failed run shows its error under the name. A cron job that never ran shows **Not Run Yet**. The duration shows only beside **Completed**. The line under the title counts the cron jobs, the failed ones and the overdue ones.

A cron job is **Overdue** when no run started within 10 minutes of its due time. The badge stays until the next run starts. Example: a cron job that runs every 15 minutes last ran at 10:00. Its next due time is 10:15, so from 10:25 it shows **Overdue**.

**View Worker Logs** opens the **Workers** tab of the **Logs** page. The charts reload every 60 seconds.

The number of jobs waiting in each queue is not on the Dashboard. It shows in Grafana only. See [Monitoring](https://www.evtivity.com/docs/deployment/docker-compose-profiles#monitoring).
