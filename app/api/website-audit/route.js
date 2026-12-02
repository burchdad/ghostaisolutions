import { NextResponse } from "next/server";
import { normalizeAuditUrl, summarizeAudit } from "@/lib/website-audit.mjs";
export const runtime = "nodejs";
export const maxDuration = 60;
const cache = new Map();
export async function POST(request) {
  let target;
  try { target = normalizeAuditUrl((await request.json()).website); }
  catch { return NextResponse.json({error:"Enter a valid public website domain."},{status:400}); }
  const previous=cache.get(target);
  if(previous && Date.now()-previous.time<3600000) return NextResponse.json(previous.report);
  const endpoint=new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  endpoint.searchParams.set("url",target);
  endpoint.searchParams.set("strategy","mobile");
  for(const category of ["performance","seo","accessibility","best-practices"]) endpoint.searchParams.append("category",category);
  try {
    const response=await fetch(endpoint,{signal:AbortSignal.timeout(50000),cache:"no-store",redirect:"error"});
    if(!response.ok) return NextResponse.json({error:"The measurement provider is temporarily unavailable. Request a manual audit below."},{status:503});
    const report={website:target,...summarizeAudit(await response.json())};
    if(cache.size>=100) cache.delete(cache.keys().next().value);
    cache.set(target,{time:Date.now(),report});
    return NextResponse.json(report);
  } catch { return NextResponse.json({error:"The measurement could not finish. Request a manual audit below."},{status:503}); }
}
