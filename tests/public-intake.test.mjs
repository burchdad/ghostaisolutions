import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { explicitSmsConsent, publicTestModeRequested, persistPublicIntake } from "../lib/public-intake.mjs";
const fixture = { name: "Isolated example", email: "qa@example.com" };
test("SMS consent requires an actual unchecked-to-checked affirmative boolean", () => {
  assert.equal(explicitSmsConsent(true), true);
  for (const value of [false, "true", "false", 1, null, undefined, {}]) assert.equal(explicitSmsConsent(value), false);
});
test("public request cannot opt into silent test mode", () => {
  assert.equal(publicTestModeRequested({}, new Headers()), false);
  assert.equal(publicTestModeRequested({ testMode: false }, new Headers()), false);
  assert.equal(publicTestModeRequested({ testMode: true }, new Headers()), true);
  assert.equal(publicTestModeRequested({ testMode: "false" }, new Headers()), true);
  assert.equal(publicTestModeRequested({}, new Headers({ "x-ghost-test-mode": "true" })), true);
});
test("missing database or failed write produces no receipt and no handoff", async () => {
  const calls = [];
  const handoffs = [["owner", async () => { calls.push("owner"); }]];
  assert.equal(await persistPublicIntake(fixture, { databaseConfigured: () => false, save: async () => { calls.push("save"); }, handoffs }), null);
  assert.equal(await persistPublicIntake(fixture, { databaseConfigured: () => true, save: async () => { throw Error("failed"); }, handoffs }), null);
  assert.equal(await persistPublicIntake(fixture, { databaseConfigured: () => true, save: async () => ({}), handoffs }), null);
  assert.deepEqual(calls, []);
});
test("database receipt remains successful despite secondary delivery failure", async () => {
  const calls = [], failures = [];
  const result = await persistPublicIntake(fixture, {
    databaseConfigured: () => true,
    save: async payload => { assert.equal(payload, fixture); calls.push("saved"); return { id: "fixture-db-id" }; },
    handoffs: [["mission", async () => { assert.equal(calls[0], "saved"); throw Error("downstream"); }], ["notify", async () => { calls.push("notify"); }]],
    onFailure: name => failures.push(name),
  });
  assert.deepEqual(result, { leadId: "fixture-db-id" });
  assert.deepEqual(calls, ["saved", "notify"]);
  assert.deepEqual(failures, ["mission"]);
});
test("public intake route and rendered success state require durable receipt", () => {
  const route = fs.readFileSync("app/api/intake/route.js", "utf8");
  assert.match(route, /databaseConfigured: hasDatabaseConfig/);
  assert.match(route, /save: createIntakeLead/);
  assert.match(route, /success: true, leadId: receipt.leadId/);
  const component = fs.readFileSync("components/QualificationIntake.js", "utf8");
  assert.match(component, /receipt\?\.success !== true \|\| !receipt\?\.leadId/);
});
