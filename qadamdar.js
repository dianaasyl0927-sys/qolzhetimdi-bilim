const common = [
  "Жеке куәлік",
  "ҰБТ сертификаты",
  "Білім туралы құжат (аттестат немесе диплом)",
  "Фотосурет"
];

const quotas = {
  none:   { name: "Квотасыз (жалпы конкурс)", docs: [], info: "Қосымша құжат қажет емес." },
  rural:  { name: "Ауыл жастары (35%)", docs: [],
            info: "Ауыл мектебінің түлегі екені туралы мәліметтер электрондық базада бар, қосымша анықтама талап етілмейді. Квота ауыл дамуына қажетті мамандықтар бойынша беріледі." },
  orphan: { name: "Жетім балалар (1%)", docs: ["Жетім немесе ата-анасының қамқорлығынсыз қалған бала мәртебесін растайтын құжат"],
            info: "2026 жылы бұл квота грант санының 1%-ын құрады. Құжаттардың нақты тізімін қабылдау комиссиясынан нақтылаңыз." },
  disab:  { name: "Мүгедектігі бар адамдар (2%)", docs: ["Мүгедектік анықтамасы", "Оқуға қарсы көрсетілім жоқ екені туралы медициналық қорытынды"], info: "" },
  disabFam: { name: "Мүгедектігі бар отбасы мүшелері (2%)", docs: ["Отбасы мүшесінің мүгедектік анықтамасы", "Туыстықты растайтын құжат"], info: "" },
  large:  { name: "Көпбалалы отбасылар (5%)", docs: ["Көпбалалы отбасы мәртебесін растайтын құжат"], info: "Құжаттардың нақты тізімін қабылдау комиссиясынан нақтылаңыз." },
  kandas: { name: "Қандастар (4%)", docs: ["Ұлты «қазақ» деп көрсетілген шетелдік төлқұжат", "Ұлты мен ҚР азаматтығы жоқ екенін растайтын құжат"],
            info: "Қандастар үшін ҰБТ-ның шекті балы белгіленбеген." },
  migrant: { name: "Ішкі қоныс аударушылар (5%)", docs: ["Қоныс аударғаныңызды растайтын құжат"], info: "Құжаттардың нақты тізімін қабылдау комиссиясынан нақтылаңыз." },
  army:   { name: "Мерзімді әскери қызмет өткендер (2,5%)", docs: ["Әскери билеттің көшірмесі", "Мерзімді әскери қызметті өткенін растайтын анықтама (ЦОН немесе e-Gov арқылы)"], info: "" }
};

const sel = document.getElementById("quotaSel");
const list = document.getElementById("checklist");
const bar = document.getElementById("bar");
const progressText = document.getElementById("progressText");
const quotaInfo = document.getElementById("quotaInfo");

sel.innerHTML = Object.entries(quotas).map(([k, q]) => `<option value="${k}">${q.name}</option>`).join("");

function item(text) {
  return `<label class="check-item"><input type="checkbox">${text}</label>`;
}

function render() {
  const q = quotas[sel.value];
  let html = `<div class="group-title">Барлық талапкерге</div>` + common.map(item).join("");
  if (q.docs.length) {
    html += `<div class="group-title">Таңдалған санат бойынша</div>` + q.docs.map(item).join("");
  }
  list.innerHTML = html;
  quotaInfo.textContent = q.info;
  update();
}

function update() {
  const boxes = [...list.querySelectorAll("input")];
  const done = boxes.filter(b => b.checked).length;
  boxes.forEach(b => b.parentElement.classList.toggle("done", b.checked));
  bar.style.width = (boxes.length ? done / boxes.length * 100 : 0) + "%";
  progressText.textContent = `Дайын құжаттар: ${done} / ${boxes.length}`;
}

list.addEventListener("change", update);
sel.addEventListener("change", render);
render();
