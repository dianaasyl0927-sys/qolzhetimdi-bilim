const pages = [
  ["index.html", "Басты бет"],
  ["katalog.html", "Каталог"],
  ["qadamdar.html", "Қадамдар"],
  ["analitika.html", "Аналитика"],
  ["ai-komekshi.html", "AI-көмекші"],
  ["media.html", "Медиа"],
  ["baylanys.html", "Байланыс"]
];

const current = location.pathname.split("/").pop() || "index.html";

const links = pages.map(([file, name]) =>
  `<li><a class="link ${file === current ? "active" : ""}" href="${file}">${name}</a></li>`
).join("");

document.getElementById("site-header").innerHTML =
  `<nav class="nav"><a class="logo" href="index.html">Білім жолы</a><ul>${links}</ul></nav>`;

document.getElementById("site-footer").innerHTML = `
  <p>Авторлар: Молдыбай Диана, Албай Әлижан</p>
  <p>Пән: АКТ</p>
  <p>Нархоз университеті, Цифрлық технологиялар мектебі</p>
  <p>Мамандық: Туризм және қонақжайлылық</p>
  <p>Байланыс: <a href="mailto:kolzetimdibilim@gmail.com" style="color:#cfd9e6">kolzetimdibilim@gmail.com</a></p>
  <p>© ${new Date().getFullYear()}</p>`;

const btn = document.createElement("button");
btn.id = "toTop";
btn.textContent = "↑";
btn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
document.body.appendChild(btn);
window.addEventListener("scroll", () => {
  btn.style.display = window.scrollY > 300 ? "block" : "none";
});
