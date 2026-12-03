export function explicitSmsConsent(value) {
  return value === true;
}
export function publicTestModeRequested(body, headers) {
  return (body.testMode !== undefined && body.testMode !== false) || headers.has("x-ghost-test-mode");
}
// A receipt means the required database persistence succeeded. Secondary
// handoffs cannot create a false receipt or turn a saved request into a failure.
export async function persistPublicIntake(payload, { databaseConfigured, save, handoffs, onFailure = () => {} }) {
  if (!databaseConfigured()) return null;
  let lead;
  try { lead = await save(payload); }
  catch { onFailure("database"); return null; }
  if (!lead?.id) return null;
  await Promise.allSettled(handoffs.map(async ([name, send]) => {
    try { await send(payload); } catch { onFailure(name); }
  }));
  return { leadId: lead.id };
}
