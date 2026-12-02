export function calculateReadiness(items) {
  const values = { ready: 100, review: 50, blocked: 0 };
  const total = items.reduce((sum, item) => sum + (values[item.status] ?? 0), 0);
  const score = Math.round(total / Math.max(items.length, 1));
  const blocked = items.filter((item) => item.status === "blocked").length;
  const label = blocked > 0 ? "есть риски" : score === 100 ? "готово к запуску" : "нужна проверка";
  return { score, blocked, label };
}
