import { calculateReadiness } from "./logic.js";

const initialChecks = [
  { area: "Данные", check: "Сверка артикулов, штрихкодов и остатков", owner: "оператор учёта", status: "ready" },
  { area: "Адреса", check: "Проверка зон, ячеек и ограничений размещения", owner: "руководитель склада", status: "review" },
  { area: "Оборудование", check: "Тест Wi-Fi, ТСД и принтеров этикеток", owner: "системный администратор", status: "blocked" },
  { area: "Интеграции", check: "Обмен с учётной системой и маркировкой", owner: "аналитик", status: "review" },
  { area: "Обучение", check: "Сценарии приёмки и отбора для смены", owner: "руководитель смены", status: "ready" }
];

let checks = structuredClone(initialChecks);
const names = { ready: "готово", review: "нужно проверить", blocked: "блокер" };

function render() {
  const filter = document.querySelector("#filter").value;
  const visible = filter === "all" ? checks : checks.filter((item) => item.status === filter);
  const readiness = calculateReadiness(checks);
  document.querySelector("#metrics").innerHTML = [
    ["Готовность", `${readiness.score}%`],
    ["Блокеры", readiness.blocked],
    ["Статус", readiness.label]
  ].map(([label, value]) => `<article class="card"><span>${label}</span><strong>${value}</strong></article>`).join("");
  document.querySelector("#checks").innerHTML = visible.map((item) => `
    <tr>
      <td>${item.area}</td>
      <td>${item.check}</td>
      <td>${item.owner}</td>
      <td><span class="status ${item.status}">${names[item.status]}</span></td>
    </tr>`).join("");
}

document.querySelector("#filter").addEventListener("change", render);
document.querySelector("#reset").addEventListener("click", () => {
  checks = structuredClone(initialChecks);
  document.querySelector("#filter").value = "all";
  render();
});
render();
