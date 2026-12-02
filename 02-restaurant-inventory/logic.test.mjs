import assert from "node:assert/strict";
import { summarizeInventory } from "./logic.js";

const result = summarizeInventory([
  { planned: 24, actual: 20.5 },
  { planned: 38, actual: 34 },
  { planned: 96, actual: 94 }
]);

assert.equal(result.itemsWithVariance, 3);
assert.equal(result.totalVariance, 9.5);
assert.equal(result.maxVariance, 4);
console.log("inventory logic test passed");
