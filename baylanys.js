const ENDPOINT = "https://formspree.io/f/xnpvbjjr";

const fbForm = document.getElementById("fbForm");
const fbStatus = document.getElementById("fbStatus");

function showStatus(text, cls) {
  fbStatus.textContent = text;
  fbStatus.className = "fb-status " + cls;
}

fbForm.addEventListener("submit", async e => {
  e.preventDefault();

  const text = fbForm.elements["message"].value.trim();
  if (text.length < 10) {
    showStatus("Хабарлама кемінде 10 таңбадан тұруы керек.", "err");
    return;
  }

  showStatus("Жіберілуде...", "");
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      body: new FormData(fbForm),
      headers: { Accept: "application/json" }
    });
    if (res.ok) {
      fbForm.reset();
      showStatus("Рахмет! Пікіріңіз жіберілді.", "ok");
    } else {
      showStatus("Қате шықты. Кейінірек қайталап көріңіз.", "err");
    }
  } catch (err) {
    showStatus("Байланыс қатесі. Интернетті тексеріп, қайталап көріңіз.", "err");
  }
});
