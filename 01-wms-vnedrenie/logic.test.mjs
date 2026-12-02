import assert from "node:assert/strict";
import { calculateReadiness } from "./logic.js";

const result = calculateReadiness([
  { status: "ready" },
  { status: "ready" },
  { status: "review" },
  { status: "blocked" }
]);

assert.equal(result.score, 63);
assert.equal(result.blocked, 1);
assert.equal(result.label, "есть риски");
console.log("wms logic test passed");
