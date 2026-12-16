const data = [
  { name: "Мемлекеттік білім беру гранты", group: "Барлық топтар", type: "Грант",
    who: "ҰБТ бойынша конкурстан өткен талапкерлер",
    detail: "2026–2027 оқу жылына 89 457 грант бөлінген",
    where: "Грант конкурсына өтінім беру (ҰБТ нәтижесі бойынша)", src: [6] },

  { name: "Ауыл жастарына арналған квота", group: "Ауыл жастары", type: "Квота",
    who: "Ауыл мектебін бітірген талапкерлер",
    detail: "Грант санының 35%-ы, ауыл дамуына қажетті мамандықтар бойынша",
    where: "Қосымша құжат керек емес: деректер электрондық базада бар", src: [1, 2] },

  { name: "Жетім балаларға арналған квота", group: "Жетім балалар", type: "Квота",
    who: "Жетім және ата-анасының қамқорлығынсыз қалған балалар",
    detail: "Грант санының 1%-ы",
    where: "Растайтын құжаттармен (ата-анасының қайтыс болғаны туралы куәлік, сот шешімі және т.б.)", src: [1, 2] },

  { name: "Мүгедектігі бар адамдарға арналған квота", group: "Мүгедектігі бар адамдар", type: "Квота",
    who: "I–II топтағы мүгедектер, бала кезінен мүгедектер, мүгедек балалар",
    detail: "Грант санының 2%-ы",
    where: "Мүгедектік анықтамасы және оқуға қарсы көрсетілім жоқ екені туралы медициналық қорытынды", src: [2] },

  { name: "Мүгедектігі бар отбасы мүшелеріне арналған квота", group: "Мүгедектігі бар отбасы мүшелері", type: "Квота",
    who: "Бала кезінен мүгедек баласы немесе I–II топтағы мүгедек мүшесі бар отбасылардың талапкерлері",
    detail: "Грант санының 2%-ы",
    where: "Отбасы мүшесінің мүгедектік анықтамасы және туыстықты растайтын құжат", src: [2] },

  { name: "Көпбалалы отбасыларға арналған квота", group: "Көпбалалы отбасылар", type: "Квота",
    who: "Төрт және одан да көп кәмелетке толмаған баласы бар отбасылардың балалары",
    detail: "Грант санының 5%-ы",
    where: "Грант конкурсына өтінім беру, растайтын құжаттармен", src: [2, 4] },

  { name: "Қандастарға арналған квота", group: "Қандастар", type: "Квота",
    who: "Қазақ ұлтының өкілдері, ҚР азаматы емес",
    detail: "Грант санының 4%-ы, ҰБТ-ның шекті балы белгіленбеген",
    where: "Шетелдік төлқұжат (ұлты қазақ)", src: [2, 3] },

  { name: "Ішкі қоныс аударушыларға арналған квота", group: "Ішкі қоныс аударушылар", type: "Квота",
    who: "Үкімет белгілеген өңірлерге қоныс аударатын ауыл жастары",
    detail: "Грант санының 5%-ы",
    where: "Қоныс аударғаны туралы анықтама", src: [2, 4] },

  { name: "Мемлекеттік стипендия", group: "Барлық топтар", type: "Стипендия",
    who: "Грантта оқитын студенттер",
    detail: "Бакалавр студенттеріне айына 52 372 теңге (2026), мамандыққа қарай өзгеруі мүмкін",
    where: "Университет арқылы тағайындалады", src: [5] },

  { name: "Университеттің ректорлық / университеттік гранттары", group: "Барлық топтар", type: "Грант",
    who: "Университет өзі белгілеген талаптарға сай талапкерлер",
    detail: "2026 жылы жоғары оқу орындары 2000-нан астам осындай грант бөлген",
    where: "Таңдаған университеттің қабылдау комиссиясы", src: [7] },

  { name: "Білім беру кредиті", group: "Ақылы оқитын студенттер", type: "Несие",
    who: "Ақылы бөлімде оқитын студенттер",
    detail: "Қаржы орталығы кепілдік береді, шешімді банк қабылдайды. ҰБТ/КТА кемінде 70 балл, негізгі қарызды оқу кезеңіне +6 айға кейінге қалдыруға болады. Нақты шартты банктен тексеріңіз",
    where: "Қаржы орталығының серіктес банктері", src: [8, 9] }
];

let sortKey = "name";
let sortAsc = true;

const body = document.getElementById("tbody");
const search = document.getElementById("search");
const groupSel = document.getElementById("groupFilter");
const typeSel = document.getElementById("typeFilter");
const count = document.getElementById("count");

function fillSelect(sel, key, label) {
  const values = [...new Set(data.map(d => d[key]))].sort((a, b) => a.localeCompare(b, "kk"));
  sel.innerHTML = `<option value="">${label}</option>` + values.map(v => `<option>${v}</option>`).join("");
}

function render() {
  const q = search.value.trim().toLowerCase();
  const rows = data
    .filter(d =>
      (!groupSel.value || d.group === groupSel.value) &&
      (!typeSel.value || d.type === typeSel.value) &&
      (!q || [d.name, d.group, d.type, d.who, d.detail, d.where].join(" ").toLowerCase().includes(q))
    )
    .sort((a, b) => a[sortKey].localeCompare(b[sortKey], "kk") * (sortAsc ? 1 : -1));

  body.innerHTML = rows.map((d, i) =>
    `<tr><td>${i + 1}</td><td>${d.name}</td><td>${d.group}</td><td>${d.type}</td><td>${d.who}</td><td>${d.detail}</td><td>${d.where}</td><td>${d.src.map(n => `<a href="#src${n}">[${n}]</a>`).join(" ")}</td></tr>`
  ).join("") || `<tr><td colspan="8">Ештеңе табылмады</td></tr>`;

  count.textContent = `Табылғаны: ${rows.length}`;

  document.querySelectorAll("th[data-key]").forEach(th => {
    th.classList.remove("asc", "desc");
    if (th.dataset.key === sortKey) th.classList.add(sortAsc ? "asc" : "desc");
  });
}

document.querySelectorAll("th[data-key]").forEach(th => {
  th.onclick = () => {
    if (sortKey === th.dataset.key) {
      sortAsc = !sortAsc;
    } else {
      sortKey = th.dataset.key;
      sortAsc = true;
    }
    render();
  };
});

[search, groupSel, typeSel].forEach(el => el.addEventListener("input", render));

fillSelect(groupSel, "group", "Барлық топтар");
fillSelect(typeSel, "type", "Барлық түрлері");
render();
