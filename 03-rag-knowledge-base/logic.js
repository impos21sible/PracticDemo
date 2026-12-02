export function summarizeEvaluation(rows) {
  const rate = (key) => Math.round((rows.filter((row) => row[key]).length / Math.max(rows.length, 1)) * 100);
  return {
    groundedRate: rate("grounded"),
    sourceRate: rate("source"),
    usefulRate: rate("useful")
  };
}
