# EVtivity API routes: Settings

Generated from EVtivity CSMS v0.1.57-beta.1 (https://github.com/EVtivity/evtivity-csms, commit 4a9c51b3cbf9) by `scripts/generate-api-reference.py`. Do not edit by hand.
Index of all tags: `references/routes.md`.

Permission column: the RBAC permission an operator JWT or API key needs. `public` needs no
token. `driver` needs a driver portal token. Empty means the route needs a signed-in
operator and no single permission was found; check Swagger at `<api>/docs`.
A `write` permission includes `read` for the same resource.

| Method | Path | Permission | Summary |
|---|---|---|---|
| GET | `/v1/settings/notifications/webhook-signing-secret` | settings.system:read | Whether a webhook signing secret is stored |
| POST | `/v1/settings/notifications/webhook-signing-secret` | settings.system:write | Generate a new webhook signing secret, shown once |
| DELETE | `/v1/settings/notifications/webhook-signing-secret` | settings.system:write | Remove the webhook signing secret (webhooks go out unsigned) |
| GET | `/v1/portal/branding` | public | Get portal branding settings |
| GET | `/v1/portal/features` | public | Get public feature flags |
| GET | `/v1/portal/content/{type}` | public | Get public legal content |
| GET | `/v1/settings` | settings.system:read | Get all settings |
| GET | `/v1/settings/{key}` | settings.system:read | Get a setting by key |
| PUT | `/v1/settings/{key}` | settings.system:write | Create or update a setting by key |
| PATCH | `/v1/settings/{key}` | settings.system:write | Update a setting by key |
| DELETE | `/v1/settings/{key}` | settings.system:write | Delete a setting by key |
| GET | `/v1/settings/s3/status` | settings.system:read | Get S3 storage configuration status |
| PUT | `/v1/settings/s3` | settings.system:write | Save S3 storage settings |
| POST | `/v1/settings/s3/test` | settings.system:write | Test S3 connection |
| PUT | `/v1/settings/smtp` | settings.system:write | Save mail server settings |
| GET | `/v1/settings/ai/defaults` | settings.ai:read | Get the built-in AI prompts and models |
| POST | `/v1/email-wrapper/preview` | settings.notification:read | Preview a draft email layout |
| GET | `/v1/settings/sim-providers` | settings.integrations:read | Get SIM provider settings |
| PUT | `/v1/settings/sim-providers` | settings.integrations:write | Update SIM provider settings |
| POST | `/v1/settings/sim-providers/{provider}/test` | settings.integrations:write | Test a SIM provider connection |
| GET | `/v1/settings/payment-terminals` | settings.payment:read | Get payment terminal settings |
| PUT | `/v1/settings/payment-terminals` | settings.payment:write | Update payment terminal settings |
| POST | `/v1/settings/payment-terminals/{provider}/test` | settings.payment:write | Test a payment terminal provider connection |
| GET | `/v1/depot-systems` | settings.integrations:read | List bus depot systems |
| POST | `/v1/depot-systems` | settings.integrations:write | Create a bus depot system |
| GET | `/v1/depot-systems/{id}` | settings.integrations:read | Get a bus depot system |
| PATCH | `/v1/depot-systems/{id}` | settings.integrations:write | Update a bus depot system |
| DELETE | `/v1/depot-systems/{id}` | settings.integrations:write | Delete a bus depot system |
| GET | `/v1/depot-systems/{id}/identifiers` | settings.integrations:read | Identifiers for a bus depot system |
| POST | `/v1/depot-systems/{id}/password` | settings.integrations:write | Set a new password for a bus depot system |
| GET | `/v1/settings/data-retention` | settings.system:read | Get data retention settings |
| PUT | `/v1/settings/data-retention` | settings.system:write | Update data retention settings |
| GET | `/v1/settings/ai/insights-scope` | settings.system:read | Get the AI insights scope |
| PUT | `/v1/settings/ai/insights-scope` | settings.system:write | Update the AI insights scope |
| GET | `/v1/settings/ai/insights-scope/sites/{siteId}/stations` | settings.system:read | List the stations of a site in the AI insights scope |
| GET | `/v1/security/settings` | settings.security:read | Get all security settings |
| PUT | `/v1/security/password-policy` | settings.security:write | Update the password policy |
| PUT | `/v1/security/sessions` | settings.security:write | Update the operator and driver session lifetimes |
| PUT | `/v1/security/recaptcha` | settings.security:write | Update reCAPTCHA v3 settings |
| PUT | `/v1/security/mfa` | settings.security:write | Update MFA method availability, passkeys and required MFA |
| GET | `/v1/security/public` | public | Get public security configuration for login pages |
| GET | `/v1/system/info` | settings.system:read | Runtime version and environment configuration (no secret values) |
| GET | `/v1/system/update-check` | users:write | Latest released CSMS version found by the daily update check |
| GET | `/v1/sso/settings` | settings.security:read | Get SSO (SAML 2.0) settings |
| PUT | `/v1/sso/settings` | settings.security:write | Update SSO (SAML 2.0) settings |
| GET | `/v1/auth/sso/login` | public | Initiate SAML SSO login |
| POST | `/v1/auth/sso/callback` | public | SAML SSO assertion callback |
| GET | `/v1/carbon/factors` | sustainability:read | List carbon intensity factors |
| GET | `/v1/carbon/factors/{regionCode}` | sustainability:read | Get a carbon intensity factor by region code |
| GET | `/v1/legal-documents` | legalDocuments:read | List the legal documents |
| POST | `/v1/legal-documents` | legalDocuments:write | Add a legal document |
| GET | `/v1/legal-documents/{key}` | legalDocuments:read | Get a legal document |
| PATCH | `/v1/legal-documents/{key}` | legalDocuments:write | Update a legal document |
| GET | `/v1/legal-documents/{key}/versions` | legalDocuments:read | List the versions of a legal document |
| POST | `/v1/legal-documents/{key}/versions` | legalDocuments:write | Publish a version of a legal document |
| GET | `/v1/legal-documents/{key}/versions/{number}` | legalDocuments:read | Get a version of a legal document |
| GET | `/v1/legal-documents/{key}/publish-impact` | legalDocuments:read | Count the drivers a legal document change would ask |
| PUT | `/v1/legal-documents/{key}/draft` | legalDocuments:write | Save the draft of a legal document |
| DELETE | `/v1/legal-documents/{key}/draft` | legalDocuments:write | Discard the draft of a legal document |
| PUT | `/v1/legal-documents/order` | legalDocuments:write | Reorder the legal documents |
| POST | `/v1/legal-documents/{key}/archive` | legalDocuments:write | Archive a legal document |
| POST | `/v1/legal-documents/{key}/unarchive` | legalDocuments:write | Bring back an archived legal document |
| GET | `/v1/station-message-templates` | settings.integrations:read | List all station message templates |
| PUT | `/v1/station-message-templates/{state}` | settings.integrations:write | Upsert a station message template body |
| DELETE | `/v1/station-message-templates/{state}` | settings.integrations:write | Reset a station message template to its seed default |
| POST | `/v1/station-message-templates/preview` | settings.integrations:read | Render a station message template body with sample variables |
| GET | `/v1/settings/local-controller-ca` | settings.system:read | Get the Local Controller CA |
| PUT | `/v1/settings/local-controller-ca` | settings.system:write | Upload a Local Controller CA |
| GET | `/v1/settings/local-controller-ca/csms-root` | settings.system:read | Get the CA certificates local controllers check the CSMS against |
| PUT | `/v1/settings/local-controller-ca/csms-root` | settings.system:write | Set the CA certificates local controllers check the CSMS against |
| POST | `/v1/settings/local-controller-ca/generate` | settings.system:write | Generate a Local Controller CA |
| POST | `/v1/cache/flush` |  | Flush the HTTP response cache |
