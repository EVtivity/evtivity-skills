Generated from https://www.evtivity.com/docs/deployment/docker-compose-mail. Do not edit.

# Set Up the Mail Server

Read the emails of a Docker Compose stack in Mailpit, or send real email through your mail server.

The mail server is set on the settings page: **Settings > Notification > SMTP Email**. A new Docker Compose stack already has `mailpit` there, a test mail server that delivers nothing. It belongs to the [tools profile](https://www.evtivity.com/docs/deployment/docker-compose-profiles#tools) and shows every message at `http://localhost:7108`.

## Before You Start

- The Docker Compose stack runs. See [Docker Compose](https://www.evtivity.com/docs/deployment/docker-compose).
- You need `settings.system:write` and access to all sites to change the mail server, and `notifications:write` for **Send Test**.

## Read the Emails in Mailpit

1. Start the tools profile with `docker compose --profile tools up -d`.
2. In the dashboard, open **Settings > Notification > SMTP Email**. Enter an email address, such as `me@example.com`, in the field beside **Send Test** and click **Send Test**.
3. Open `http://localhost:7108`.

## Send Real Email

1. In the dashboard, open **Settings > Notification > SMTP Email**.
2. Enter the **Host**, **Port**, **Username**, **Password** and **From Address** of your mail server, then save. A blank port means 587.
3. Enter your email address in the field beside **Send Test** and click **Send Test**.

To go back to Mailpit, set **Host** to `mailpit` and **Port** to `1025`, and leave the username and password empty.

> **Warning:**
>
> Do not enter `localhost` as the host. Inside a container, `localhost` is the container itself, so every email fails. Use a host name or address the containers can reach.

## Next Steps

- [Notification Settings](https://www.evtivity.com/docs/csms/settings-notifications) for the other notification channels
- [Notification Template Variables](https://www.evtivity.com/docs/csms/notification-templates) to change the text of an email
