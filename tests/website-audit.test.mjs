import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { normalizeAuditUrl, summarizeAudit } from "../lib/website-audit.mjs";
import { automaticAuditConfigured, reserveAuditAttempt, MAX_AUDITS_PER_UTC_DAY, MAX_AUDITS_PER_MINUTE } from "../lib/website-audit-quota.mjs";

test("normalizes public homepage and does not forward path or query", () => {
  assert.equal(normalizeAuditUrl("example.com"), "https://example.com/");
  assert.equal(normalizeAuditUrl("http://www.example.com/quote?campaign=1#top"), "http://www.example.com/");
});
test("rejects unsupported domain forms", () => {
  for (const value of ["localhost", "ftp://example.com", "https://user:pass@example.com", "https://example.com:8080",
    "https://example.com:443", "127.0.0.1", "https://[::1]", "x.internal", "x.test", "https://my%2dsite.com", "https://site..com",
    "https://my_site.com", "https://foo.localhost", "https://foo.onion", "https://example.com\\other.test", null, {}]) {
    assert.throws(() => normalizeAuditUrl(value), String(value));
  }
});
test("reports measured values and missing categories honestly", () => {
  const report = summarizeAudit({ lighthouseResult: { categories: { performance: { score: .82 } }, audits: { "document-title": { score: 1 } } } });
  assert.equal(report.scores.performance, 82);
  assert.equal(report.scores.seo, null);
  assert.equal(report.findings[0].status, "pass");
});
test("provider failure is not a fabricated report", () => {
  assert.throws(() => summarizeAudit({ lighthouseResult: { runtimeError: { code: "ERROR" } } }));
});
test("automatic checks fail closed by default or whenever provider and DB are absent", () => {
  assert.equal(automaticAuditConfigured({}), false);
  assert.equal(automaticAuditConfigured({ GHOST_WEBSITE_AUDIT_ENABLED: "true", DATABASE_URL: "fixture" }), false);
  assert.equal(automaticAuditConfigured({ GHOST_WEBSITE_AUDIT_ENABLED: "true", GOOGLE_PAGESPEED_API_KEY: "fixture" }), false);
  assert.equal(automaticAuditConfigured({ GHOST_WEBSITE_AUDIT_ENABLED: "false", GOOGLE_PAGESPEED_API_KEY: "fixture", DATABASE_URL: "fixture" }), false);
  assert.equal(automaticAuditConfigured({ GHOST_WEBSITE_AUDIT_ENABLED: "true", GOOGLE_PAGESPEED_API_KEY: "fixture", DATABASE_URL: "fixture" }), true);
});
test("quota uses an atomic database reservation for daily and minute boundaries without targets or IPs", async () => {
  const calls = [];
  const query = async (sql, args) => { calls.push({ sql, args }); return { rows: [{ attempts: 1 }] }; };
  assert.equal(await reserveAuditAttempt(query), true);
  assert.equal(calls.length, 2);
  assert.deepEqual(calls[1].args, [MAX_AUDITS_PER_UTC_DAY, MAX_AUDITS_PER_MINUTE]);
  assert.match(calls[1].sql, /ON CONFLICT \(day\) DO UPDATE/);
  assert.match(calls[1].sql, /q\.attempts < \$1/);
  assert.match(calls[1].sql, /q\.minute_attempts < \$2/);
  assert.doesNotMatch(calls[0].sql, /ip_address|website_url|email/);
  assert.equal(await reserveAuditAttempt(async () => ({ rows: [] })), false);
  await assert.rejects(reserveAuditAttempt(async () => { throw Error("DB unavailable"); }));
});
test("actual API gating precedes provider fetch; manual fallback is explicit", () => {
  const route = fs.readFileSync("app/api/website-audit/route.js", "utf8");
  assert.ok(route.indexOf("if (!automaticAuditConfigured())") < route.indexOf("await reserveAuditAttempt(query)"));
  assert.ok(route.indexOf("await reserveAuditAttempt(query)") < route.indexOf("await fetch(endpoint"));
  const component = fs.readFileSync("components/WebsiteAudit.js", "utf8");
  assert.match(component, /Instant automated scoring is not available/);
  assert.match(component, /not an immediate report/);
});
