# Migrate container failed

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

The API, OCPP server and worker wait for `migrate` to exit with code 0 (`service_completed_successfully`). A failed migration keeps them down on purpose.

Confirm: `docker compose ps -a migrate` shows `Exited (1)`, then `docker compose logs migrate | tail -n 40`.

Fix by cause:

- Database not reachable: check `docker compose ps postgres` is healthy. Start it with `docker compose up -d postgres`, wait, then go on.
- Upgrade path: some releases must be installed in order. The release notes state it, for example installs on v0.1.37 or earlier must run v0.1.38 before the release after it. Check out the required intermediate tag, run it once, then upgrade. Notes: https://github.com/EVtivity/evtivity-csms/releases.
- Downgrade: the database has migrations newer than the checkout. Check out the version the database was last migrated with.
- Migration verifier error (a migration file not recorded): rebuild the migrate image from a clean checkout of the tag (`git status` clean, then `docker compose build migrate`).

Then `docker compose up migrate` (watch it exit 0) and `docker compose up -d`.
