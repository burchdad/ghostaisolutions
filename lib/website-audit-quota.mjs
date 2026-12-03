// Shared, bounded quota. No visitor IP, target URL or contact data is stored.
// This limits upstream attempts across all server instances and fails closed.
export const MAX_AUDITS_PER_UTC_DAY = 20;
export const MAX_AUDITS_PER_MINUTE = 2;
export function automaticAuditConfigured(env = process.env) {
  return env.GHOST_WEBSITE_AUDIT_ENABLED === "true" &&
    Boolean(env.GOOGLE_PAGESPEED_API_KEY?.trim()) &&
    Boolean(env.DATABASE_URL || env.POSTGRES_URL);
}
export async function reserveAuditAttempt(query) {
  await query(`CREATE TABLE IF NOT EXISTS website_audit_daily_quota (
    day DATE PRIMARY KEY,
    attempts INTEGER NOT NULL,
    minute_start TIMESTAMPTZ NOT NULL,
    minute_attempts INTEGER NOT NULL
  )`);
  const result = await query(
    `INSERT INTO website_audit_daily_quota AS q (day, attempts, minute_start, minute_attempts)
     VALUES ((NOW() AT TIME ZONE 'UTC')::date, 1, date_trunc('minute', NOW()), 1)
     ON CONFLICT (day) DO UPDATE SET
       attempts = q.attempts + 1,
       minute_start = EXCLUDED.minute_start,
       minute_attempts = CASE WHEN q.minute_start = EXCLUDED.minute_start THEN q.minute_attempts + 1 ELSE 1 END
     WHERE q.attempts < $1
       AND (q.minute_start <> EXCLUDED.minute_start OR q.minute_attempts < $2)
     RETURNING attempts`,
    [MAX_AUDITS_PER_UTC_DAY, MAX_AUDITS_PER_MINUTE]
  );
  return result.rows.length === 1;
}
