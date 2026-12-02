import test from "node:test";
import assert from "node:assert/strict";
import {normalizeAuditUrl,summarizeAudit} from "../lib/website-audit.mjs";
test("normalizes homepage",()=>assert.equal(normalizeAuditUrl("example.com"),"https://example.com/"));
test("rejects unsupported input",()=>{for(const x of ["localhost","ftp://example.com","https://user:pass@example.com","https://example.com:8080","127.0.0.1"])assert.throws(()=>normalizeAuditUrl(x));});
test("reports measured values and missing categories honestly",()=>{const report=summarizeAudit({lighthouseResult:{categories:{performance:{score:.82}},audits:{"document-title":{score:1}}}});assert.equal(report.scores.performance,82);assert.equal(report.scores.seo,null);assert.equal(report.findings[0].status,"pass");});
test("provider failure is not a fabricated report",()=>assert.throws(()=>summarizeAudit({lighthouseResult:{runtimeError:{code:"ERROR"}}})));
