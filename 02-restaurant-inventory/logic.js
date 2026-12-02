export function summarizeInventory(rows) {
  const differences = rows.map((row) => Math.abs(row.planned - row.actual));
  return {
    itemsWithVariance: differences.filter((value) => value > 0).length,
    totalVariance: Number(differences.reduce((sum, value) => sum + value, 0).toFixed(2)),
    maxVariance: Math.max(...differences, 0)
  };
}
