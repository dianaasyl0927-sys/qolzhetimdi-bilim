/* Суреттер: файл табылмаса, сұр блок көрсетіледі */
document.querySelectorAll(".gallery img").forEach(img => {
  img.addEventListener("error", () => {
    const ph = document.createElement("div");
    ph.className = "ph";
    ph.textContent = "Сурет жүктелмеген";
    img.replaceWith(ph);
  });
});

/* Бейне: клиптер тізімі */
const player = document.getElementById("player");
const buttons = [...document.querySelectorAll(".playlist button")];
let current = 0;

function playClip(index, autoplay) {
  current = index;
  player.src = buttons[index].dataset.src;
  player.load();
  if (autoplay) player.play().catch(() => {});
  buttons.forEach((b, i) => b.classList.toggle("active", i === index));
}

buttons.forEach((b, i) => {
  b.onclick = () => playClip(i, true);
});

player.addEventListener("ended", () => {
  if (current < buttons.length - 1) playClip(current + 1, true);
});
