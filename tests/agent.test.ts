
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { compute, DEMO } from "../src/core.ts";
import { PAGE } from "../src/pagina.ts";
test("known result", () => { const r=compute({size_nm:50}); assert.equal(r.zone,"nanoscale (1-100 nm)"); assert.equal(r.nearest_reference,"virus"); assert.throws(()=>compute({size_nm:0})); });
test("demo computes", () => { assert.ok(Object.keys(compute(DEMO)).length > 3); });
test("trilingual page: equal i18n keys + selector + localStorage", () => {
  const m = PAGE.match(/const I18N=(\{.*?\});\nlet lang/s); assert.ok(m);
  const d = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(d).sort(), ["en","es","pt"]);
  assert.deepEqual(Object.keys(d.pt).sort(), Object.keys(d.en).sort());
  assert.deepEqual(Object.keys(d.es).sort(), Object.keys(d.en).sort());
  for (const l of ["en","pt","es"]) assert.ok(PAGE.includes(`data-lang="${l}"`));
  assert.ok(PAGE.includes("localStorage"));
});
test("readmes exist and cross-link", () => {
  const en = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  assert.ok(en.includes("README.pt-BR.md") && en.includes("README.es.md"));
  for (const f of ["README.pt-BR.md","README.es.md"])
    assert.ok(readFileSync(new URL("../"+f, import.meta.url), "utf8").includes("README.md"));
});
