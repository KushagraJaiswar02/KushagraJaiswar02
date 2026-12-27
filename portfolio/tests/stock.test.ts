import assert from "node:assert/strict";
import { test } from "node:test";
import { createBench, step, type Action } from "../src/lib/stock.ts";

const run = (actions: Action[], safe = true) => actions.reduce(step, createBench(safe));

test("a race sells the unit once, whoever commits first", () => {
  for (const first of ["A", "B"] as const) {
    const bench = run([{ type: "race", first }]);
    assert.equal(bench.available, 0);
    assert.equal(bench.reserved, 1);
    assert.equal(bench.buyers[first], "holding");
    assert.equal(bench.buyers[first === "A" ? "B" : "A"], "rejected");
  }
});

test("without transactions the race oversells", () => {
  const bench = run([{ type: "race", first: "A" }], false);
  assert.equal(bench.available, -1);
  assert.equal(bench.reserved, 2);
});

test("payment moves the unit from reserved to sold, only once", () => {
  const bench = run([{ type: "buy", buyer: "A" }, { type: "pay", buyer: "A" }, { type: "pay", buyer: "A" }]);
  assert.deepEqual([bench.available, bench.reserved, bench.sold], [0, 0, 1]);
});

test("expiry releases the unit so the other buyer can take it", () => {
  const bench = run([
    { type: "race", first: "A" },
    { type: "expire" },
    { type: "pay", buyer: "A" },
    { type: "buy", buyer: "B" },
  ]);
  assert.equal(bench.buyers.A, "expired");
  assert.equal(bench.buyers.B, "holding");
  assert.deepEqual([bench.available, bench.reserved, bench.sold], [0, 1, 0]);
});
