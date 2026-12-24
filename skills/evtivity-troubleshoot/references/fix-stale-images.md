# Stale images or volume after an upgrade

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Compose builds images from the checkout. After a new tag, `docker compose up -d` without `--build` keeps running the old images.

Confirm: API `/v1/version` differs from `package.json` in the checkout, or the UI lacks a change the release notes list.

Fix: `git status` (clean, at the new tag), then `docker compose up -d --build`.

Stale volume: the data in a volume does not fit the release, for example after a downgrade, a skipped required upgrade step, or a PostgreSQL major version change (`database files are incompatible with server`). Read the release notes for the upgrade path first. For data you must keep, back up first: `docker compose exec postgres pg_dump -U evtivity evtivity > backup.sql`. For disposable data only, and only after the user agrees: `docker compose down --volumes` (deletes all data), then `docker compose up -d`.
