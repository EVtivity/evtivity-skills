# EVtivity API routes: Invoices

Generated from EVtivity CSMS v0.1.57-beta.1 (https://github.com/EVtivity/evtivity-csms, commit 4a9c51b3cbf9) by `scripts/generate-api-reference.py`. Do not edit by hand.
Index of all tags: `references/routes.md`.

Permission column: the RBAC permission an operator JWT or API key needs. `public` needs no
token. `driver` needs a driver portal token. Empty means the route needs a signed-in
operator and no single permission was found; check Swagger at `<api>/docs`.
A `write` permission includes `read` for the same resource.

| Method | Path | Permission | Summary |
|---|---|---|---|
| GET | `/v1/invoices` | invoices:read | List invoices |
| GET | `/v1/invoices/{id}` | invoices:read | Get an invoice with line items |
| POST | `/v1/invoices/session/{sessionId}` | invoices:write | Generate an invoice for a single charging session |
| GET | `/v1/invoices/aggregated/preview` | invoices:write | Preview the aggregated invoice of a driver over a date range |
| POST | `/v1/invoices/aggregated` | invoices:write | Generate an aggregated invoice for a driver over a date range |
| PATCH | `/v1/invoices/{id}/void` | invoices:write | Void a draft invoice |
| PATCH | `/v1/invoices/{id}/paid` | invoices:read | Mark an invoice paid |
| POST | `/v1/invoices/{id}/credit-note` | invoices:read | Credit an invoice with a credit note |
| POST | `/v1/invoices/{id}/send` | invoices:write | Email an invoice to its driver or fleet |
| GET | `/v1/invoices/{id}/pdf` | invoices:read | Download an invoice as a PDF |
| GET | `/v1/invoices/{id}/einvoice` | invoices:read | Download the e-invoice of an invoice |
| GET | `/v1/invoices/{id}/download` | invoices:read | Download an invoice as JSON |
| GET | `/v1/invoice-templates` | settings.invoiceTemplates:read | List invoice templates |
| POST | `/v1/invoice-templates` | settings.invoiceTemplates:write | Create an invoice template from another template |
| GET | `/v1/invoice-templates/{id}` | settings.invoiceTemplates:read | Get an invoice template with its current revision |
| PUT | `/v1/invoice-templates/{id}` | settings.invoiceTemplates:write | Save an invoice template (appends a revision) |
| PUT | `/v1/invoice-templates/{id}/default` | settings.invoiceTemplates:write | Make an invoice template the default |
| POST | `/v1/invoice-templates/{id}/archive` | settings.invoiceTemplates:write | Archive an invoice template |
| POST | `/v1/invoice-templates/{id}/restore` | settings.invoiceTemplates:write | Restore an archived invoice template |
| POST | `/v1/invoice-templates/numbering-check` | settings.invoiceTemplates:read | Check the invoice numbering of a template |
| POST | `/v1/invoice-templates/preview-pdf` | settings.invoiceTemplates:read | Render a template document as a PDF preview |
| POST | `/v1/invoice-templates/letterheads/upload-url` | settings.invoiceTemplates:write | Get an upload URL for an invoice letterhead PDF |
| POST | `/v1/invoice-templates/letterheads/confirm` | settings.invoiceTemplates:write | Check and store an uploaded invoice letterhead |
| GET | `/v1/invoices/{id}/neighbors` | invoices:read | Get previous and next entity IDs in default list order |
