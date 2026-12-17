/* Суреттер: файл табылмаса, сұр блок көрсетіледі */
document.querySelectorAll(".gallery img").forEach(img => {
  img.addEventListener("error", () => {
    const ph = document.createElement("div");
    ph.className = "ph";
    ph.textContent = "Сурет жүктелмеген";
    img.replaceWith(ph);
  });
});

/* Бейнелер дыбыссыз басталады */
document.querySelectorAll(".video-grid video").forEach(v => {
  v.muted = true;
});
