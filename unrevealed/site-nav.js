/* Inject an official Unrevealed nav link into the mint homepage header and footer.
   The mint app is a static Next export; this keeps mint copy untouched and
   re-applies the link if client hydration or a language switch redraws the nav. */
(() => {
  const HREF = "/unrevealed/";
  const LABELS = {
    en: "Unrevealed",
    ko: "미공개",
    "zh-Hant": "尚未開圖",
  };

  function label() {
    const lang = document.documentElement.lang || "en";
    return LABELS[lang] || LABELS.en;
  }

  function upsert(container, className, afterSel, beforeSel) {
    if (!container) return;
    let link = container.querySelector("a[data-unrevealed-nav]");
    if (!link) {
      link = document.createElement("a");
      link.setAttribute("data-unrevealed-nav", "1");
      link.href = HREF;
      if (className) link.className = className;
      const after = afterSel && container.querySelector(afterSel);
      const before = beforeSel && container.querySelector(beforeSel);
      if (after && after.parentNode === container) after.after(link);
      else if (before && before.parentNode === container) container.insertBefore(link, before);
      else container.appendChild(link);
    }
    const text = label();
    if (link.textContent !== text) link.textContent = text;
    if (link.getAttribute("href") !== HREF) link.setAttribute("href", HREF);
  }

  function apply() {
    upsert(
      document.querySelector("nav.header-nav"),
      "nav-link",
      'a.nav-link[href="#faq"]',
      "details.mobile-menu",
    );
    upsert(
      document.querySelector(".mobile-menu-panel"),
      "",
      'a[href="#faq"]',
      null,
    );
    upsert(
      document.querySelector("nav.footer-nav"),
      "",
      'a[href="#faq"]',
      'a[href="#top"]',
    );
  }

  apply();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", apply);
  }
  window.addEventListener("load", apply);
  const obs = new MutationObserver(apply);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  if (document.body) obs.observe(document.body, { childList: true, subtree: true });
})();
