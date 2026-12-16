// Run from the project folder using node tests/check.cjs
// Supply a small stand-in for the browser, then exercise the actual source.
const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const elements = {};
const storage = new Map();
const context = vm.createContext({
  assert,
  document: {
    documentElement: { dataset: { theme: "light" } },
    querySelector(selector) {
      return elements[selector] ??= { innerHTML: "", close() {} };
    }
  },
  localStorage: {
    getItem: key => storage.get(key),
    setItem: (key, value) => storage.set(key, value)
  },
  scrollTo() {}
});
vm.runInContext(fs.readFileSync(__dirname + "/../app.js", "utf8"), context);
vm.runInContext(`
  assert.equal(db.records.length, 12);
  assert.equal(strong().length, 9);
  const sample = record(1);
  assert.equal(score(sample), 91);
  const full = {...sample, req: [0, 1], ok: [0, 1, 2, 3, 4, 5]};
  assert.equal(score(full), 100);
  assert.equal(score({...full, start: "2027-02"}), 97);
  assert.equal(score({...full, req: []}), 70);
  assert.equal(active({...full, expiry: day(-1)}), false);
  assert.equal(active({...full, safe: "Unsafe"}), false);
  assert.equal(active({...full, status: "Rejected"}), false);
  train(8, true);
  assert.equal(score(sample), 96);
  switchMode(false);
  assert.equal(db.records.length, 0);
  assert.ok(!verified(sample));
  switchMode(true);
  assert.equal(score(record(1)), 96);
  go(1);
  assert.ok($("#results").innerHTML.includes("Aegis Cyber"));
  go(2);
  assert.ok($("#results").innerHTML.includes("BlueFort Security"));
  go(3);
  assert.ok(main.innerHTML.includes("Practice priorities"));
`, context);
console.log("All 16 checks passed.");
