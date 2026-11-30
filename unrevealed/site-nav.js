/* Official nav + homepage Reveal & Verification entry.
   The mint app is a static Next export; this re-applies links and the
   official section if client hydration or a language switch redraws the page. */
(() => {
  const COPY = {
    en: {
      unrevealed: "Unrevealed",
      reveal: "Reveal",
      kicker: "Reveal",
      title: "Reveal & Verification",
      p1: "The public sale of 8888 works is complete, at 0.6 ETH. To reveal your artwork and verify eligibility, a reveal fee of 0.1 ETH is required. This is not a second mint and not an additional purchase.",
      p2: "On December 25, this 0.1 ETH will be returned to the same wallet together with the airdrop.",
      p3: "When payment succeeds, your number will be revealed — one of 8888.",
      cta: "Open the reveal ceremony",
    },
    ko: {
      unrevealed: "미공개",
      reveal: "리빌",
      kicker: "리빌",
      title: "리빌 및 자격 확인",
      p1: "8888점의 작품은 모두 민팅이 완료되었으며, 공개 판매 가격은 0.6 ETH입니다. 작품을 공개하고 보유 자격을 확인하려면 0.1 ETH의 리빌 수수료가 필요합니다. 이 수수료는 재민팅이 아니며, 추가 구매도 아닙니다.",
      p2: "이 0.1 ETH는 12월 25일 에어드롭과 함께 원래 지갑으로 반환됩니다.",
      p3: "지불이 완료되면 당신의 번호(1–8888 중 하나)가 공개됩니다.",
      cta: "리빌 의식 열기",
    },
    "zh-Hant": {
      unrevealed: "尚未開圖",
      reveal: "開圖",
      kicker: "開圖",
      title: "開圖與資格驗證",
      p1: "8888 件作品已全部鑄造完成，公開銷售價格為 0.6 ETH。為開啟你的作品並驗證持有資格，需支付 0.1 ETH 開圖費用。此費用不是再次鑄造，也不是額外購買。",
      p2: "這 0.1 ETH 將於 12 月 25 日與空投一併退回至原錢包。",
      p3: "支付成功後，將揭曉你的編號（1–8888 之一）。",
      cta: "前往開圖儀式",
    },
  };

  function lang() {
    return document.documentElement.lang || "en";
  }
  function copy() {
    return COPY[lang()] || COPY.en;
  }

  function upsertLink(container, key, href, className, afterSel, beforeSel) {
    if (!container) return;
    const attr = "data-" + key + "-nav";
    let link = container.querySelector("a[" + attr + "]");
    if (!link) {
      link = document.createElement("a");
      link.setAttribute(attr, "1");
      link.href = href;
      if (className) link.className = className;
      const after = afterSel && container.querySelector(afterSel);
      const before = beforeSel && container.querySelector(beforeSel);
      if (after && after.parentNode === container) after.after(link);
      else if (before && before.parentNode === container) container.insertBefore(link, before);
      else container.appendChild(link);
    }
    const text = key === "unrevealed" ? copy().unrevealed : copy().reveal;
    if (link.textContent !== text) link.textContent = text;
    if (link.getAttribute("href") !== href) link.setAttribute("href", href);
  }

  function nav() {
    const c = copy();
    const header = document.querySelector("nav.header-nav");
    const mobile = document.querySelector(".mobile-menu-panel");
    const footer = document.querySelector("nav.footer-nav");
    upsertLink(header, "unrevealed", "/unrevealed/", "nav-link", 'a.nav-link[href="#faq"]', "details.mobile-menu");
    upsertLink(header, "reveal", "/unrevealed/#reveal", "nav-link", "a[data-unrevealed-nav]", "details.mobile-menu");
    upsertLink(mobile, "unrevealed", "/unrevealed/", "", 'a[href="#faq"]', null);
    upsertLink(mobile, "reveal", "/unrevealed/#reveal", "", "a[data-unrevealed-nav]", null);
    upsertLink(footer, "unrevealed", "/unrevealed/", "", 'a[href="#faq"]', 'a[href="#top"]');
    upsertLink(footer, "reveal", "/unrevealed/#reveal", "", "a[data-unrevealed-nav]", 'a[href="#top"]');
  }

  function ensureSection() {
    const footer = document.querySelector("footer.site-footer");
    if (!footer || !footer.parentNode) return;
    let section = document.getElementById("reveal");
    if (!section) {
      section = document.createElement("section");
      section.id = "reveal";
      section.className = "section-shell";
      section.innerHTML =
        '<p class="section-kicker" data-reveal-kicker></p>' +
        '<h2 class="section-title" data-reveal-title></h2>' +
        '<div class="story-copy" style="max-width:42rem">' +
        '<p class="story-lead" data-reveal-p1></p>' +
        '<p class="story-artist" data-reveal-p2></p>' +
        '<p class="story-artist" data-reveal-p3></p>' +
        '<p style="margin-top:1.25rem"><a class="nav-link" href="/unrevealed/#reveal" data-reveal-cta style="display:inline-block;border:1px solid rgba(231,200,154,0.28);border-radius:999px;padding:0.5rem 1rem"></a></p>' +
        "</div>";
      footer.parentNode.insertBefore(section, footer);
    }
    const c = copy();
    const decorate = (text) =>
      text
        .replace(/0\.1 ETH/g, '<span class="num">0.1 ETH</span>')
        .replace(/0\.6 ETH/g, '<span class="num">0.6 ETH</span>')
        .replace(/8888/g, '<span class="num">8888</span>')
        .replace(/December 25/g, '<span class="num">December 25</span>')
        .replace(/12월 25일/g, '<span class="num">12월 25일</span>')
        .replace(/12 月 25 日/g, '<span class="num">12 月 25 日</span>');
    const set = (sel, text, html) => {
      const n = section.querySelector(sel);
      if (!n) return;
      if (html) {
        if (n.innerHTML !== text) n.innerHTML = text;
      } else if (n.textContent !== text) n.textContent = text;
    };
    set("[data-reveal-kicker]", c.kicker);
    set("[data-reveal-title]", c.title);
    set("[data-reveal-p1]", decorate(c.p1), true);
    set("[data-reveal-p2]", decorate(c.p2), true);
    set("[data-reveal-p3]", decorate(c.p3), true);
    set("[data-reveal-cta]", c.cta);
  }

  function apply() {
    nav();
    ensureSection();
  }

  apply();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  window.addEventListener("load", apply);
  const obs = new MutationObserver(apply);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  if (document.body) obs.observe(document.body, { childList: true, subtree: true });
})();
