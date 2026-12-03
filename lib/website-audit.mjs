export function normalizeAuditUrl(value) {
  if (typeof value !== "string") throw new Error("Enter a public website domain.");
  const input = value.trim();
  if (!input || input.length > 253 || /[\s\\]/.test(input) || [...input].some(c => c.charCodeAt(0) < 32 || c.charCodeAt(0) === 127)) throw new Error("Enter a public website domain.");
  // Accept an HTTP(S) URL or a domain. An explicitly different scheme, port,
  // credential, or malformed authority is rejected before URL normalization.
  const explicitScheme = /^[a-z][a-z0-9+.-]*:/i.test(input);
  if (explicitScheme && !/^https?:\/\//i.test(input)) throw new Error("Enter a public website domain.");
  const absolute = explicitScheme ? input : "https://" + input;
  const authority = absolute.match(/^https?:\/\/([^/?#]+)/i)?.[1] || "";
  if (!authority || /[:@%]/.test(authority)) throw new Error("Enter a public website domain.");
  const url = new URL(absolute);
  const labels = url.hostname.split(".");
  if (url.username || url.password || url.port || labels.length < 2 || url.hostname.length > 253 ||
      !labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label)) ||
      !/^[a-z]{2,63}$/i.test(labels.at(-1)) ||
      /\.(local|internal|test|localhost|invalid|example|onion)$/i.test(url.hostname)) {
    throw new Error("Enter a public website domain.");
  }
  // The fixed third-party measurement endpoint receives the homepage only.
  return url.origin + "/";
}
const checks = [
 ["document-title","Page title","Add a descriptive, page-specific title."],
 ["meta-description","Meta description","Write a concise description of the service and audience."],
 ["is-crawlable","Crawlability","Review the page’s search indexing settings."],
 ["viewport","Mobile viewport","Make the page adapt to mobile screens."],
 ["image-alt","Image descriptions","Add meaningful alternative text to informative images."],
 ["link-text","Link clarity","Use descriptive link labels."],
 ["largest-contentful-paint","Main content loading","Optimize large images and critical page resources."],
 ["total-blocking-time","Page responsiveness","Reduce unnecessary script work."],
 ["cumulative-layout-shift","Visual stability","Reserve space for images and dynamic content."]
];
export function summarizeAudit(data) {
  const result = data?.lighthouseResult;
  if (!result || result.runtimeError || !result.categories) throw new Error("The page could not be analyzed.");
  const scores = Object.fromEntries(["performance","seo","accessibility","best-practices"].map(key=>[key,typeof result.categories[key]?.score === "number" ? Math.round(result.categories[key].score*100) : null]));
  if (Object.values(scores).every(v=>v===null)) throw new Error("No measurement was returned.");
  const findings = checks.map(([id,label,recommendation])=>{
    const audit=result.audits?.[id];
    return {label,status:typeof audit?.score !== "number"?"not measured":audit.score===1?"pass":audit.score>=0.5?"improve":"priority",measurement:typeof audit?.displayValue==="string"?audit.displayValue.slice(0,150):null,recommendation};
  });
  return {scores,findings,analysisTime:result.fetchTime || null,scope:"Mobile Lighthouse lab analysis of the homepage. Local rankings, actual leads, field performance and business listings are not measured."};
}
