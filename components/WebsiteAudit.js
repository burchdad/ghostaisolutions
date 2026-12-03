"use client";
import { useState } from "react";
export default function WebsiteAudit({ automaticEnabled = false }){
  const [website,setWebsite]=useState("");
  const [report,setReport]=useState(null);
  const [error,setError]=useState("");
  const [busy,setBusy]=useState(false);
  async function submit(e){
    e.preventDefault();setBusy(true);setError("");setReport(null);
    try{
      const response=await fetch("/api/website-audit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({website})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error || "Audit unavailable.");
      setReport(data);
    }catch(err){setError(err.message || "Audit unavailable.");}finally{setBusy(false);}
  }
  if (!automaticEnabled) return (
    <section className="mb-8 rounded-2xl border border-slate-300 p-5 dark:border-slate-700" aria-labelledby="audit-heading">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Ghost Growth</p>
      <h2 id="audit-heading" className="mt-2 text-2xl font-bold">Request a free manual website audit</h2>
      <p className="mt-2 text-sm">Tell us about your website and goals in the intake below. We review mobile usability, search visibility basics, and the path to a customer inquiry. Instant automated scoring is not available; this is a request for a manual review, not an immediate report.</p>
      <a href="#blueprint" className="mt-4 inline-block rounded-lg bg-brand-600 px-4 py-3 font-semibold text-white">Continue to audit request</a>
    </section>
  );
  return <section className="mb-8 rounded-2xl border border-slate-300 p-5 dark:border-slate-700" aria-labelledby="audit-heading">
    <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">Ghost Growth</p>
    <h2 id="audit-heading" className="mt-2 text-2xl font-bold">Free website health check</h2>
    <p className="mt-2 text-sm">Get a mobile homepage assessment powered by Google Lighthouse when available. The provider receives only your public website homepage, not contact details.</p>
    <form onSubmit={submit} className="mt-4 flex flex-col gap-3">
      <label htmlFor="audit-website" className="font-semibold">Website domain</label>
      <input id="audit-website" value={website} onChange={e=>setWebsite(e.target.value)} required maxLength={253} placeholder="example.com" className="rounded-lg border bg-transparent p-3"/>
      <button disabled={busy} className="rounded-lg bg-brand-600 px-4 py-3 font-semibold text-white disabled:opacity-60">{busy?"Running measurement…":"Analyze my website"}</button>
    </form>
    {error&&<div role="alert" className="mt-3 text-sm text-red-600 dark:text-red-300"><p>{error}</p><a className="mt-2 inline-block underline" href="#blueprint">Continue to the manual audit request</a></div>}
    {report&&<div className="mt-5" aria-live="polite">
      <p className="font-semibold break-all">{report.website}</p>
      <div className="mt-3 grid grid-cols-2 gap-2">{Object.entries(report.scores).map(([label,score])=><div key={label} className="rounded-lg border p-3"><p className="text-sm capitalize">{label}</p><p className="text-xl font-bold">{score===null?"Not measured":score+"/100"}</p></div>)}</div>
      <p className="mt-3 text-xs">{report.scope}</p>
      {report.analysisTime && <p className="mt-1 text-xs">Measured: {new Date(report.analysisTime).toLocaleString()}</p>}
      <ul className="mt-4 space-y-3">{report.findings.map(item=><li key={item.label} className="rounded-lg border p-3"><p className="font-semibold">{item.label} — {item.status}</p>{item.measurement&&<p className="text-sm">{item.measurement}</p>}{item.status!=="pass"&&<p className="text-sm">{item.recommendation}</p>}</li>)}</ul>
      <p className="mt-4 text-sm">Want a tailored plan for local visibility and lead conversion? Complete the project intake below.</p>
      <button type="button" onClick={()=>window.print()} className="mt-3 rounded-lg border px-4 py-2">Print or save report</button>
    </div>}
  </section>;
}
