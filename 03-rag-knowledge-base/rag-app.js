import { summarizeEvaluation } from "./logic.js";

const cases = [
  { question: "Как восстановить доступ к системе?", document: "Инструкция по восстановлению доступа, v.3", grounded: true, source: true, useful: true },
  { question: "Где посмотреть статус заявки?", document: "Регламент обработки заявок, v.2", grounded: true, source: false, useful: true },
  { question: "Какие данные нужны для отчёта?", document: "Памятка по отчётности, v.1", grounded: false, source: true, useful: false },
  { question: "Кто согласует изменение роли?", document: "Матрица доступа, v.5", grounded: true, source: true, useful: true }
];

function badge(value) {
  return `<span class="status ${value ? "good" : "bad"}">${value ? "да" : "нет"}</span>`;
}

function render() {
  const filter = document.querySelector("#filter").value;
  const visible = cases.filter((item) => {
    const good = item.grounded && item.source && item.useful;
    return filter === "all" || (filter === "good" && good) || (filter === "bad" && !good);
  });
  const summary = summarizeEvaluation(cases);
  document.querySelector("#metrics").innerHTML = [
    ["Опора на источник", `${summary.groundedRate}%`],
    ["Есть ссылка", `${summary.sourceRate}%`],
    ["Ответ полезен", `${summary.usefulRate}%`]
  ].map(([label, value]) => `<article class="card"><span>${label}</span><strong>${value}</strong></article>`).join("");
  document.querySelector("#cases").innerHTML = visible.map((item) => `
    <tr>
      <td>${item.question}</td>
      <td>${item.document}</td>
      <td>${badge(item.grounded)}</td>
      <td>${badge(item.useful)}</td>
    </tr>`).join("");
}

document.querySelector("#filter").addEventListener("change", render);
document.querySelector("#refresh").addEventListener("click", render);
render();
