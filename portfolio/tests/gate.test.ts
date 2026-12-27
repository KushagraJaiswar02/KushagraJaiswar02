import assert from "node:assert/strict";
import { test } from "node:test";
import { approved } from "../src/lib/gate.ts";

test("safe and low risk calls run without asking", () => {
  assert.ok(approved("SAFE", ""));
  assert.ok(approved("LOW", ""));
});

test("confirm accepts yes and defaults to no", () => {
  assert.ok(approved("CONFIRM", " y "));
  assert.ok(!approved("CONFIRM", ""));
});

test("high risk needs the exact phrase", () => {
  assert.ok(!approved("HIGH", "yes"));
  assert.ok(approved("HIGH", "confirm delete"));
});
