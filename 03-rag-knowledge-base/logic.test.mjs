import assert from "node:assert/strict";
import { summarizeEvaluation } from "./logic.js";

const result = summarizeEvaluation([
  { grounded: true, source: true, useful: true },
  { grounded: true, source: false, useful: true },
  { grounded: false, source: true, useful: false }
]);

assert.equal(result.groundedRate, 67);
assert.equal(result.sourceRate, 67);
assert.equal(result.usefulRate, 67);
console.log("rag logic test passed");
