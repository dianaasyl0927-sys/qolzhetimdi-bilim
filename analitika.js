const datasets = {
  students: {
    title: "Квота бойынша қабылданған студенттер (2025/2026 оқу жылы)",
    unit: " адам", src: [1],
    items: [
      ["Көпбалалы отбасылар", 10600],
      ["Ауыл жастары", 5200],
      ["Толық емес отбасылар", 4100],
      ["Қандастар (ҚР азаматтығынсыз)", 2000],
      ["Ішкі қоныс аударушылар", 1800],
      ["Жетім балалар", 864],
      ["Мүгедектігі бар отбасы мүшелері", 852],
      ["Мүгедектігі бар адамдар", 700]
    ]
  },
  quota: {
    title: "Квота үлесі (грант санынан, %)",
    unit: "%", src: [2, 3],
    items: [
      ["Ауыл жастары", 35],
      ["Көпбалалы отбасылар", 5],
      ["Ішкі қоныс аударушылар", 5],
      ["Қандастар", 4],
      ["Мүгедектігі бар адамдар", 2],
      ["Мүгедектігі бар отбасы мүшелері", 2],
      ["Жетім балалар", 1]
    ]
  },
  kandas: {
    title: "Қандас квотасы бойынша грант иегерлері",
    unit: " адам", src: [4],
    items: [["2023", 801], ["2024", 1604], ["2025", 2138], ["2026", 2378]]
  },
  stipend: {
    title: "Бакалавр студенттерінің стипендиясы, теңге / ай",
    unit: " ₸", src: [6, 7],
    items: [["2022", 36660], ["2026", 52372]]
  }
};

const chart = document.getElementById("chart");

function show(key) {
  const d = datasets[key];
  const max = Math.max(...d.items.map(i => i[1]));

  document.getElementById("chartTitle").textContent = d.title;

  chart.innerHTML = d.items.map(([label, val]) => `
    <div class="bar-row">
      <span class="bar-label">${label}</span>
      <div class="bar-track"><div class="bar-fill" style="width:${(val / max) * 100}%"></div></div>
      <span class="bar-value">${val.toLocaleString("ru-RU")}${d.unit}</span>
    </div>`).join("");

  document.getElementById("chartSrc").innerHTML =
    "Дереккөз: " + d.src.map(n => `<a href="#src${n}">[${n}]</a>`).join(" ");

  document.querySelectorAll(".tabs button").forEach(b =>
    b.classList.toggle("active", b.dataset.key === key)
  );
}

document.querySelectorAll(".tabs button").forEach(b => {
  b.onclick = () => show(b.dataset.key);
});

show("students");
