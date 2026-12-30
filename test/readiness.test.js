import { test } from "node:test";
import assert from "node:assert/strict";
import { CHECKS, evaluate } from "../src/readiness.js";

const all = CHECKS.map((check) => check.id);
const required = CHECKS.filter((check) => check.required).map((check) => check.id);

test("nothing done is a no-go", () => {
  const result = evaluate([]);
  assert.equal(result.status, "no-go");
  assert.equal(result.blockers.length, required.length);
});

test("any single missing required check blocks the release", () => {
  for (const id of required) {
    const result = evaluate(all.filter((other) => other !== id));
    assert.equal(result.status, "no-go");
    assert.deepEqual(result.blockers.map((check) => check.id), [id]);
  }
});

test("only optional checks open means caution", () => {
  assert.equal(evaluate(required).status, "caution");
});

test("everything done is a go", () => {
  assert.equal(evaluate(all).status, "go");
});

test("unknown ids do not count towards approval", () => {
  assert.equal(evaluate(["made-up"]).status, "no-go");
});
