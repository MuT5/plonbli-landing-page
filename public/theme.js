// Shared by the landing page and the standalone editor. Run before first paint.
(() => {
  const key = "odswoich.theme";
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  const bar = document.querySelector('meta[name="theme-color"]');
  const lightBar = bar?.content;
  let choice;

  function updateButton() {
    const dark = root.dataset.theme === "dark";
    const button = document.querySelector("[data-theme-toggle]");
    if (!button) return;
    button.setAttribute("aria-pressed", String(dark));
    button.title = dark ? "Włącz tryb jasny" : "Włącz tryb ciemny";
  }

  function apply() {
    const dark = choice ? choice === "dark" : system.matches;
    root.dataset.theme = dark ? "dark" : "light";
    root.style.colorScheme = root.dataset.theme;
    if (bar) bar.content = dark ? "#14241e" : lightBar;
    updateButton();
  }

  function restore() {
    try {
      const saved = localStorage.getItem(key);
      choice = saved === "light" || saved === "dark" ? saved : undefined;
    } catch { /* Storage may be disabled. Keep the in-memory choice. */ }
    apply();
  }

  restore();
  system.addEventListener("change", apply);
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) restore();
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) restore();
  });
  document.addEventListener("DOMContentLoaded", updateButton);
  document.addEventListener("click", event => {
    if (!event.target.closest("[data-theme-toggle]")) return;
    choice = root.dataset.theme === "dark" ? "light" : "dark";
    apply();
    try {
      localStorage.setItem(key, choice);
    } catch { /* Still allow switching on this page. */ }
  });
})();
