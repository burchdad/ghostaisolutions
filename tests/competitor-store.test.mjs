import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import vm from "node:vm";

const source = fs.readFileSync(new URL("../lib/competitorStore.js", import.meta.url), "utf8")
  .replace(/^import .*;\s*$/gm, "")
  .replace(/^export /gm, "");

function fixture(initial = []) {
  const records = new Map(initial.map(record => [record.domain, record]));
  const query = async (sql, params = []) => {
    if (sql.includes("CREATE ")) return { rows: [] };
    if (sql.includes("SELECT data FROM competitor_records")) {
      return { rows: [...records.values()].map(data => ({ data })) };
    }
    if (sql.includes("INSERT INTO competitor_records")) {
      const [id, domain, , data] = params;
      if ([...records.values()].some(row => row.id === id && row.domain !== domain)) {
        throw new Error("duplicate key value violates competitor_records_pkey");
      }
      records.set(domain, data);
      return { rows: [] };
    }
    throw new Error("Unexpected fixture SQL");
  };
  const upsert = vm.runInNewContext(source + "\nupsertCompetitorsAsync;", {
    crypto, fs, path, process: { env: {}, cwd: () => process.cwd() },
    query, hasDatabaseConfig: () => true,
  });
  return { records, upsert };
}

test("same competitor name at different domains does not reuse an ID", async () => {
  const { records, upsert } = fixture([{ id: "original", name: "Example", domain: "old.test" }]);
  const result = await upsert([{ id: "original", name: "Example", domain: "https://www.new.test/" }]);
  assert.equal(result.added, 1);
  assert.equal(result.updated, 0);
  assert.equal(records.size, 2);
  assert.equal(records.get("old.test").id, "original");
  assert.notEqual(records.get("new.test").id, "original");
});

test("normalized matching domain preserves the existing primary key", async () => {
  const { records, upsert } = fixture([{ id: "original", name: "Old name", domain: "same.test" }]);
  const result = await upsert([{ id: "ignored", name: "New name", domain: "https://WWW.SAME.TEST/" }]);
  assert.equal(result.added, 0);
  assert.equal(result.updated, 1);
  assert.equal(records.size, 1);
  assert.equal(records.get("same.test").id, "original");
  assert.equal(records.get("same.test").name, "New name");
});

test("two same-name domains in one discovery batch get distinct IDs", async () => {
  const { records, upsert } = fixture();
  const result = await upsert([{ name: "Example", domain: "one.test" }, { name: "Example", domain: "two.test" }]);
  assert.equal(result.added, 2);
  assert.equal(records.size, 2);
  assert.notEqual(records.get("one.test").id, records.get("two.test").id);
});
