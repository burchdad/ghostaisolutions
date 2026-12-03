# Website audit and intake release

The public entry points are /start and /contact. The default is an explicitly
manual audit request, not an instant score or automatically generated report.
The intake confirms success only after its existing PostgreSQL lead record has
been saved. Mission Control, email and Slack delivery are secondary and a
failure there does not invalidate the database receipt. Public test submissions
are rejected; use isolated fixtures. SMS consent requires the JSON boolean true.

Automatic measurement remains disabled unless all three server-side conditions
are present: GHOST_WEBSITE_AUDIT_ENABLED=true, an existing verified
GOOGLE_PAGESPEED_API_KEY, and an existing DATABASE_URL or POSTGRES_URL.
Do not enable the feature until the provider's free usage terms/quota and one
authorized homepage measurement are verified. Configuration changes require
a new deployment and are not part of this review.

The optional automatic route reserves a shared global attempt in PostgreSQL
before calling the fixed Google PageSpeed Insights endpoint. It caps new
provider calls at two per database-clock minute and 20 per UTC day. It records
only quota counters and timestamps, no visitor identity, URL or contact data.
Database/quota/provider failure returns a manual-audit message, not scores.
All report categories are limited to mobile homepage performance, SEO,
accessibility and best practices; no local ranking, lead count, vulnerability
scanning or real-world field performance is claimed. The client can save an
actual returned report through the browser print/save action.

Tests exercise input normalization, quota guard logic and isolated persistence
fixtures without contacting providers or creating live contact records. Production
delivery must be independently verified before claiming receipt by external
destinations.
