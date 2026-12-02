export function normalizeAuditUrl(value) {
  const input = String(value || "").trim();
  if (!input || input.length > 253) throw new Error("Enter a public website domain.");
  const url = new URL(/^https?:\/\//i.test(input) ? input : "https://" + input);
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.port || !/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(url.hostname) || !/\.[a-z]{2,}$/i.test(url.hostname) || /\.(local|internal|test|localhost|invalid)$/i.test(url.hostname)) throw new Error("Enter a public website domain.");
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
