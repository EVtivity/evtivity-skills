Generated from https://www.evtivity.com/docs/troubleshooting/installation-and-startup. Do not edit.

# Installation and Startup

A service does not start, or the image build stops.

## The Secrets-Setup Service Exits with Code 1

### Symptom

`docker compose up` stops. The `secrets-setup` service exits with code 1, and its log shows `settings_encryption_key is missing and the database volume already holds data encrypted with another key`.

### Why It Happens

The database volume holds data, but the secrets volume stores no settings key, and `.env` sets none. A new key cannot read the credentials stored in the database, so the service refuses to generate one.

### Fix

Choose one:

1. Set `SETTINGS_ENCRYPTION_KEY` in `.env` to the key the database was written with.
2. Restore the stack's secrets volume from a backup.
3. Delete the database with `docker compose down -v`. This deletes all data.

Check the log with `docker compose logs secrets-setup`.

## A Service Refuses to Start Because the Settings Key Differs

### Symptom

`docker compose up` stops with `service "migrate" didn't complete successfully: exit 1`, or another service exits right after the start. Its log (`docker compose logs migrate`) shows `SETTINGS_ENCRYPTION_KEY in .env or the shell differs from the key stored in the secrets volume`.

### Why It Happens

The stored credentials were encrypted with the key in the secrets volume. A different key in `.env` or the shell cannot read them, so the service refuses to start.

### Fix

1. Remove `SETTINGS_ENCRYPTION_KEY` from `.env`, or set it to the stored key. `./scripts/compose-secrets-env.sh` writes the stored key into `.env`.
2. Run `docker compose up -d` again.

## A Service Cannot Open the Database

### Symptom

A service exits or keeps restarting. Its log shows `the stored password does not open the database`.

### Why It Happens

The database has another password than the one in the secrets volume. This can happen after you restore a backup of only one of the two volumes, or change the password by hand in PostgreSQL.

### Fix

1. Run `./scripts/compose-secrets-env.sh --new-database-password`. It gives the database a new random password and stores it. The data stays.
2. Run `docker compose up -d`.

To use a password of your own instead, run the script with `--own-database-password`.

## A Service Waits for the Database

### Symptom

The log of a service shows `waiting for the database: none answers`. After 10 minutes `docker compose up` stops, because the `migrate` service gave up.

### Why It Happens

PostgreSQL does not run, or it is still starting.

### Fix

1. Read its log with `docker compose logs postgres`.
2. Correct the cause, for example a full disk.
3. Run `docker compose up -d` again.

## Nobody Can Sign In

### Symptom

Every sign-in fails with a message about the security check or reCAPTCHA, also with the right password.

### Why It Happens

The keys were deleted or changed at Google, or the server cannot reach `www.google.com`.

### Fix

Turn reCAPTCHA off on the server, sign in and correct the keys. See [Get Back In When Nobody Can Sign In](https://www.evtivity.com/docs/configuration/recaptcha#get-back-in-when-nobody-can-sign-in).

## A Service Refuses to Start on an Older Docker Engine

### Symptom

The api, ocpp or another service exits right after the start. Its log shows `holds the whole secrets volume, not one service's grants: Docker Engine 26 or later is required`.

### Why It Happens

Each service mounts only its own part of the secrets volume. Docker Engine before 26 ignores that limit and mounts the whole volume, so the service refuses to start.

### Fix

1. Check the version with `docker version --format '{{.Server.Version}}'`.
2. Update to Docker Engine 26 or later, or Docker Desktop 4.29 or later.
3. Run `docker compose up -d` again.

## Docker Compose Reports That a Port is Already Allocated

### Symptom

`docker compose up` stops with `port is already allocated` or `address already in use`.

### Why It Happens

Another program or another stack holds one of the host ports, for example 7100 or 5433.

### Fix

1. Find the program, for example with `lsof -i :7100` on macOS or Linux.
2. Stop it, or move the EVtivity host port with a port variable in `.env`, for example `CSMS_PORT=7200`. See [Host Ports](https://www.evtivity.com/docs/deployment/docker-compose-ports#host-ports).
3. Run `docker compose up -d` again.

## The Image Build Stops with Cannot Allocate Memory

### Symptom

`./scripts/docker-build.sh` or `docker compose up` stops during the build with `ResourceExhausted` or `cannot allocate memory`.

### Why It Happens

Docker has too little memory for the build.

### Fix

1. Give Docker at least 8 GB of memory. In Docker Desktop, set it under **Settings > Resources**.
2. Run the command again. It reuses the finished build steps.
