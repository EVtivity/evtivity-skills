# Secrets setup or a service refuses to start

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/installation-and-startup.md`.

Compose stores `JWT_SECRET`, `SETTINGS_ENCRYPTION_KEY`, the Redis passwords and the database password in the `<project>_secrets` volume on the first start (`secrets-setup`). Each Node service loads them through `load.sh` and exits with a `load.sh:` message when they do not fit.

Confirm: `docker compose ps -a secrets-setup` and `docker compose logs secrets-setup`, or `docker compose logs --tail 20 api`.

- `settings_encryption_key is missing and the database volume already holds data encrypted with another key`: set `SETTINGS_ENCRYPTION_KEY` in `.env` to that key, or restore the secrets volume. Only with the user's agreement: `docker compose down -v` (deletes all data).
- `SETTINGS_ENCRYPTION_KEY in .env or the shell differs from the key stored in the secrets volume`: remove it from `.env`, or set it to the stored key (`./scripts/compose-secrets-env.sh` writes it). Never replace the stored key: it encrypted the stored credentials.
- `the stored password does not open the database`: the database and the secrets volume hold different passwords, for example after a restore of only one volume. Steps: `references/installation-and-startup.md`, "A Service Cannot Open the Database".
- `password authentication failed for user "evtivity"`: a program on the host uses an old password. `./scripts/compose-secrets-env.sh --database-url` writes the right `DATABASE_URL` into `.env`. `POSTGRES_PASSWORD` in `.env` changes nothing on an existing database: use `--new-database-password` (keeps the data, restarts the services). An interrupted change: run the same command again.
- `Docker Engine 26 or later is required`: check `docker version --format '{{.Server.Version}}'` and update Docker (Docker Desktop 4.29 or later).

Then `docker compose up -d`.
