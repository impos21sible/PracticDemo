import { summarizeInventory } from "./logic.js";

const initialRows = [
  { category: "Молочная продукция", product: "Сыр моцарелла", planned: 24, actual: 20.5, unit: "кг", check: "списания и техкарты" },
  { category: "Овощи", product: "Томаты", planned: 38, actual: 34, unit: "кг", check: "приёмку и фасовку" },
  { category: "Напитки", product: "Минеральная вода", planned: 96, actual: 94, unit: "шт.", check: "продажи и возвраты" },
  { category: "Овощи", product: "Авокадо", planned: 18, actual: 18, unit: "шт.", check: "расхождений нет" }
];

let rows = structuredClone(initialRows);
let sorted = false;

function render() {
  const filter = document.querySelector("#filter").value;
  const visible = (filter === "all" ? rows : rows.filter((row) => row.category === filter))
    .slice()
    .sort((a, b) => sorted ? Math.abs(b.planned - b.actual) - Math.abs(a.planned - a.actual) : 0);
  const summary = summarizeInventory(rows);
  document.querySelector("#metrics").innerHTML = [
    ["Позиций с расхождением", summary.itemsWithVariance],
    ["Сумма отклонений", `${summary.totalVariance} ед.`],
    ["Максимальное отклонение", `${summary.maxVariance} ед.`]
  ].map(([label, value]) => `<article class="card"><span>${label}</span><strong>${value}</strong></article>`).join("");
  document.querySelector("#rows").innerHTML = visible.map((row) => {
    const diff = Number((row.planned - row.actual).toFixed(2));
    const state = diff === 0 ? "good" : "warn";
    return `<tr><td>${row.category}<br><small>${row.product}</small></td><td>${row.planned} ${row.unit}</td><td>${row.actual} ${row.unit}</td><td><span class="status ${state}">${diff === 0 ? "нет" : diff + " " + row.unit}</span></td><td>${row.check}</td></tr>`;
  }).join("");
}

document.querySelector("#filter").addEventListener("change", render);
document.querySelector("#sort").addEventListener("click", () => { sorted = !sorted; render(); });
render();
