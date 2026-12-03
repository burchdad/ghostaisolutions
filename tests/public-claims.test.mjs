import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = path => fs.readFileSync(path, "utf8");

test("public portfolio separates client work from internal products and concepts", async () => {
  const source = read("lib/portfolioProjects.js");
  const { portfolioProjects, portfolioConcepts } = await import("data:text/javascript;base64," + Buffer.from(source).toString("base64"));
  assert.ok(portfolioProjects.length > 0);
  assert.ok(portfolioProjects.every(project => !/Peppers|Ghost GEO|Blue Anchor/i.test(project.name)));
  assert.deepEqual(portfolioConcepts.map(project => project.name), ["Ghost GEO", "Blue Anchor Seafood"]);
  const bougie = portfolioProjects.find(project => project.name === "Bougie & Company");
  assert.equal(bougie.category, "Boutique e-commerce");
  assert.equal(bougie.url, "https://bougieandcompany.com");
  assert.ok([...portfolioProjects, ...portfolioConcepts].every(project => fs.existsSync("public" + project.image)));
  assert.match(read("app/work/page.js"), /<PortfolioShowcase concepts\s*\/>/);
});

test("homepage removes unsubstantiated numerical claims and labels illustrative scenarios", () => {
  const content = read("app/page.js") + read("components/HeroSection.js") + read("app/work/page.js");
  assert.doesNotMatch(content, /43%|2-8 weeks|100%|Template-Only Builds|Live Website Builds|Industries Served/);
  assert.match(content, /not client case studies or measured results/);
  assert.match(content, /Internal products and design concepts/);
});

test("blog conversion CTAs use the current audit path without contradictory pricing promises", () => {
  for (const path of ["app/blog/page.js", "app/blog/[slug]/page.js", "components/BlogServiceCTA.js"]) {
    const body = read(path);
    assert.doesNotMatch(body, /no retainers?|fixed[ -]fee|free blueprint|\/contact#blueprint/i, path);
    assert.match(body, /Request a Free Website Audit/);
    assert.match(body, /"\/start"/);
  }
});
