import { NextResponse } from "next/server";
import { query } from "@/lib/postgres";
import { normalizeAuditUrl, summarizeAudit } from "@/lib/website-audit.mjs";
import { automaticAuditConfigured, reserveAuditAttempt } from "@/lib/website-audit-quota.mjs";

export const runtime = "nodejs";
export const maxDuration = 60;
const cache = new Map();
const manual = "Automatic measurement is unavailable. Request a manual website audit using the project intake below.";
function reply(error, status) {
  return NextResponse.json({ error }, { status, headers: { "Cache-Control": "no-store" } });
}
export async function POST(request) {
  // No provider request, database write or request parsing unless the owner has
  // deliberately enabled an independently verified existing provider configuration.
  if (!automaticAuditConfigured()) return reply(manual, 503);
  let target;
  try {
    const raw = await request.text();
    if (raw.length > 2048) return reply("Enter one public website domain.", 400);
    target = normalizeAuditUrl(JSON.parse(raw).website);
  } catch {
    return reply("Enter a valid public website domain.", 400);
  }

  const previous = cache.get(target);
  if (previous && Date.now() - previous.time < 3600000) return NextResponse.json(previous.report);
  try {
    if (!await reserveAuditAttempt(query)) {
      return reply("The automatic audit limit has been reached. Please request a manual website audit below.", 429);
    }
  } catch {
    // Quota unavailable means no upstream call; never fall back to unbounded requests.
    return reply(manual, 503);
  }

  const endpoint = new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  // Only a normalized homepage origin is sent. No contact info or request path.
  endpoint.searchParams.set("url", target);
  endpoint.searchParams.set("key", process.env.GOOGLE_PAGESPEED_API_KEY);
  endpoint.searchParams.set("strategy", "mobile");
  for (const category of ["performance", "seo", "accessibility", "best-practices"]) endpoint.searchParams.append("category", category);
  try {
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(45000), cache: "no-store", redirect: "error" });
    if (!response.ok) return reply(manual, 503);
    const report = { website: target, ...summarizeAudit(await response.json()) };
    if (cache.size >= 100) cache.delete(cache.keys().next().value);
    cache.set(target, { time: Date.now(), report });
    return NextResponse.json(report);
  } catch {
    return reply(manual, 503);
  }
}
