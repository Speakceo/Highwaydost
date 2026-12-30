(() => {
  const codes = ["en", "mr", "gu", "hi"];
  const storageKey = "highwayDostLanguage";
  const selector = document.getElementById("language");
  let language = "en";
  try {
    const saved = localStorage.getItem(storageKey);
    if (codes.includes(saved)) language = saved;
  } catch { /* Storage is optional. */ }

  const dictionary = window.dostTranslations || {};
  function translate(source, values) {
    const row = Object.hasOwn(dictionary, source) ? dictionary[source] : null;
    const message = row?.[codes.indexOf(language) - 1] ?? source;
    return values ? message.replace(/\{(\w+)\}/g, (_, key) => values[key]) : message;
  }
  window.dostText = translate;

  // Capture authored copy before site.js renders application data. Keep option
  // values stable so route matching and saved form values never depend on labels.
  const bindings = [];
  for (const option of document.querySelectorAll("option:not([value])")) {
    option.setAttribute("value", option.value);
  }
  const walker = document.createTreeWalker(document, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest('script, style, [translate="no"], .brand')) continue;
    const original = node.data;
    const key = original.trim().replace(/\s+/g, " ");
    if (Object.hasOwn(dictionary, key)) {
      bindings.push(() => { node.data = original.replace(original.trim(), () => translate(key)); });
    }
  }
  for (const attr of ["alt", "aria-label", "placeholder", "title", "content"]) {
    for (const el of document.querySelectorAll(`[${attr}]`)) {
      const source = el.getAttribute(attr);
      if (Object.hasOwn(dictionary, source)) {
        bindings.push(() => el.setAttribute(attr, translate(source)));
      }
    }
  }
  function render() {
    document.documentElement.lang = language;
    if (selector) selector.value = language;
    bindings.forEach(update => update());
  }
  render();
  selector?.addEventListener("change", () => {
    language = selector.value;
    try { localStorage.setItem(storageKey, language); } catch { /* Current page only. */ }
    render();
    window.dispatchEvent(new Event("dost:language"));
  });
  window.addEventListener("pageshow", event => {
    if (!event.persisted) return;
    try {
      const saved = localStorage.getItem(storageKey);
      if (codes.includes(saved) && saved !== language) {
        language = saved;
        render();
        window.dispatchEvent(new Event("dost:language"));
      }
    } catch { /* Keep the current selection. */ }
  });
})();
