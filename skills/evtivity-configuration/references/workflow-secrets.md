# Production secrets

Part of the evtivity-configuration skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

- `JWT_SECRET` signs operator and driver tokens. Outside Docker Compose it has no default: the API refuses to start with a value shorter than 32 characters or a published example value. Use a long random value, for example `openssl rand -hex 32`.
- `SETTINGS_ENCRYPTION_KEY` encrypts every secret setting (`*Enc` keys). The API, OCPP server, OCPI server and worker refuse to start without it. Use the same value in every service, the migrate container included. Use a long random value, for example `openssl rand -base64 32`.
- Docker Compose generates both, the Redis passwords and the database password, on the first start and keeps them in the `<project>_secrets` volume. A value in `.env` or the shell wins. A `SETTINGS_ENCRYPTION_KEY` in `.env` must equal the stored key, or the services refuse to start. `./scripts/compose-secrets-env.sh` copies the stored settings key, the Redis admin password and `DATABASE_URL` into `.env` for services started on the host (the Docker Compose page of evtivity-deployment, "Secrets").
- Keep `NODE_ENV=production` in production. The published API, OCPP, OCPI and worker images set it, and Docker Compose sets `development`.

Before you change `SETTINGS_ENCRYPTION_KEY` on an existing install, stop and confirm with the user. Settings encrypted with the old key cannot be decrypted with the new one, so every stored integration credential (payment keys, SMTP and Twilio credentials, TOTP secrets) must be entered again.
