/* Shared theme preference across both locales; no network or account required. */
(() => {
  const key = "byoai.theme";
  const root = document.documentElement;
  const valid = (value) => ["light", "dark", "system"].includes(value) ? value : "system";
  const read = () => { try { return valid(localStorage.getItem(key)); } catch { return "system"; } };
  const apply = (value) => { root.dataset.theme = valid(value); };
  apply(read());
  document.addEventListener("DOMContentLoaded", () => {
    const control = document.getElementById("theme-select");
    if (!control) return;
    const icon = document.getElementById("brand-favicon");
    const sync = () => {
      control.value = root.dataset.theme;
      if (icon) icon.href = new URL(root.dataset.theme === "dark" ? "icon-dark.svg" : root.dataset.theme === "light" ? "icon.svg" : "favicon.svg", new URL(icon.dataset.base, document.baseURI)).href;
    };
    sync();
    control.closest(".theme-control").hidden = false;
    control.addEventListener("change", () => {
      apply(control.value);
      try { localStorage.setItem(key, root.dataset.theme); } catch {}
      sync();
    });
    window.addEventListener("storage", (event) => {
      if (event.key === key || event.key === null) { apply(read()); sync(); }
    });
  });
})();
