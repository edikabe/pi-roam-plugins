const dialog = document.querySelector("dialog");
const manual = document.querySelector("#manual");
const input = document.querySelector("#url");
const notice = document.querySelector("#notice");
const languages = document.querySelectorAll(".languages button");
const strings = document.querySelectorAll("[data-fr]");
const timers = new Map();
let notification;
let language;

for (const el of strings) el.dataset.en = el.textContent;
function reset(button) {
  clearTimeout(timers.get(button));
  button.classList.remove("done");
  button.querySelector("use").setAttribute("href", "#copy");
  const label = button.querySelector("span");
  label.textContent = label.dataset[language];
}
function translate(lang) {
  language = lang;
  document.documentElement.lang = lang;
  for (const button of languages) button.setAttribute("aria-pressed", String(button.lang === lang));
  for (const el of strings) el.textContent = el.dataset[lang];
  for (const button of timers.keys()) reset(button);
  notice.textContent = "";
}
let preferred = navigator.language.startsWith("fr") ? "fr" : "en";
try {
  preferred = localStorage.getItem("plugins-lang") || preferred;
} catch {}
translate(preferred === "fr" ? "fr" : "en");
for (const button of languages)
  button.onclick = () => {
    translate(button.lang);
    try {
      localStorage.setItem("plugins-lang", language);
    } catch {}
  };

document.querySelector(".guide").onclick = () => {
  manual.hidden = true;
  dialog.showModal();
};
for (const button of document.querySelectorAll(".copy")) {
  const card = button.closest("article");
  const url = new URL(card.querySelector("a").href);
  const source = `git:${url.host}${url.pathname}`;
  button.title = source;
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(source);
    } catch {
      manual.hidden = false;
      input.value = source;
      dialog.showModal();
      input.select();
      return;
    }
    clearTimeout(notification);
    reset(button);
    button.classList.add("done");
    button.querySelector("use").setAttribute("href", "#check");
    button.querySelector("span").textContent = language === "fr" ? "Copié !" : "Copied!";
    const name = card.querySelector("h2").textContent;
    notice.textContent =
      language === "fr"
        ? `${name} · Source copiée. Collez-la dans Plugins → Ajouter un plugin.`
        : `${name} · Source copied. Paste it in Plugins → Add plugin.`;
    timers.set(
      button,
      setTimeout(() => reset(button), 2300),
    );
    notification = setTimeout(() => {
      notice.textContent = "";
    }, 4300);
  };
}
