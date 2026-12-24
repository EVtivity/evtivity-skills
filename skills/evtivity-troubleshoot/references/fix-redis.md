# Redis connection or ACL errors

Part of the evtivity-troubleshoot skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Each service connects to Redis as its own ACL user (`api`, `ocpp`, `ocpi`, `worker`, `css`). Compose creates the users from `docker/redis/acl-rules.conf` at every Redis start, with passwords from `REDIS_<USER>_PASSWORD` in `.env`, else the random ones `secrets-setup` stored in the secrets volume.

Confirm: `docker compose logs --tail 100 api ocpp worker | grep -iE 'redis|WRONGPASS|NOPERM'` and `docker compose logs --tail 50 redis`.

- `WRONGPASS invalid username-password pair`: Redis and a service disagree on a password, usually after a `REDIS_*_PASSWORD` change in `.env` with only some containers recreated. `docker compose up -d --force-recreate redis api ocpp worker simulator`.
- Redis exits at start with a missing password message: a `REDIS_*_PASSWORD` is set to an empty value in `.env`. Set it or remove the line.
- `NOPERM`: use the ACL file of the same release as the images. A mixed checkout or old Helm values cause this. v0.1.40 adds the `report_generate` channel (api, ocpp, worker) and worker read access to `ocpp:conn:*`. Helm and CDK installs must upgrade the chart or stack with the images.
- `ECONNREFUSED` or `ENOTFOUND redis`: Redis is down or unhealthy. `docker compose up -d redis` and check its log.
- Passwords must be URL-safe: they go into each service's `REDIS_URL`.
- Helm and external Redis: create the five users with the chart's `redis/acl-rules.conf` and set one URL per service (evtivity-deployment). `rediss://` with a private CA needs `REDIS_TLS_CA_PEM` or `REDIS_TLS_CA_FILE`.
