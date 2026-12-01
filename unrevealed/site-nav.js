/* Official nav + homepage artwork-reveal and number-ceremony entries.
   The mint app is a static Next export; this re-applies links and the
   official sections if client hydration or a language switch redraws the page. */
(() => {
  const COPY = {
    en: {
      unrevealed: "Unrevealed",
      reveal: "Reveal number",
      open: "Open artwork",
      openKicker: "Artwork reveal",
      openTitle: "Open your artwork",
      openP1: "The official artwork reveal is today at 15:30 UTC (11:30 p.m. Beijing time). Connect the wallet that holds your Super Zipcy. Your artwork opens according to your own token number.",
      openCta: "Open artwork",
      kicker: "Reveal number",
      title: "Reveal & Verification",
      p1: "The public sale of 8888 works is complete, at 0.6 ETH. To reveal your artwork and verify eligibility, a reveal fee of 0.1 ETH is required. This is not a second mint and not an additional purchase.",
      p2: "On December 25, this 0.1 ETH will be returned to the same wallet together with the airdrop.",
      p3: "The number reveal has ended. The 0.1 ETH payment is no longer available.",
      cta: "Ended",
    },
    ko: {
      unrevealed: "미공개",
      reveal: "번호 공개",
      open: "작품 공개",
      openKicker: "공식 작품 공개",
      openTitle: "작품 열기",
      openP1: "공식 작품 공개는 오늘 15:30 UTC(베이징 시간 오후 11:30)입니다. Super Zipcy를 보유한 지갑을 연결하세요. 작품은 당신의 토큰 번호에 따라 열립니다.",
      openCta: "작품 공개",
      kicker: "번호 공개",
      title: "리빌 및 자격 확인",
      p1: "8888점의 작품은 모두 민팅이 완료되었으며, 공개 판매 가격은 0.6 ETH입니다. 작품을 공개하고 보유 자격을 확인하려면 0.1 ETH의 리빌 수수료가 필요합니다. 이 수수료는 재민팅이 아니며, 추가 구매도 아닙니다.",
      p2: "이 0.1 ETH는 12월 25일 에어드롭과 함께 원래 지갑으로 반환됩니다.",
      p3: "번호 공개가 종료되었습니다. 더 이상 0.1 ETH를 지불할 수 없습니다.",
      cta: "종료됨",
    },
    "zh-Hant": {
      unrevealed: "尚未開圖",
      reveal: "揭曉編號",
      open: "開圖",
      openKicker: "官方開圖",
      openTitle: "開啟你的作品",
      openP1: "官方開圖將於今日 15:30 UTC（北京時間晚上 11:30）揭曉。請連接持有 Super Zipcy 的錢包，作品將依你自己的編號開啟。",
      openCta: "前往開圖",
      kicker: "揭曉編號",
      title: "開編號與資格驗證",
      p1: "8888 件作品已全部鑄造完成，公開銷售價格為 0.6 ETH。為揭曉你的編號並驗證持有資格，需支付 0.1 ETH 開編號費用。此費用不是再次鑄造，也不是額外購買。",
      p2: "這 0.1 ETH 將於 12 月 25 日與空投一併退回至原錢包。",
      p3: "揭曉編號已結束，無法再支付 0.1 ETH。",
      cta: "已結束",
    },
  };

  function lang() {
    const locale = (document.documentElement.getAttribute("data-locale") || "").trim();
    if (locale === "zh-TW" || locale === "zh-Hant" || locale === "zh-HK") return "zh-Hant";
    if (locale === "ko" || locale === "en") return locale;

    try {
      const stored = window.localStorage.getItem("super-zepcy-lang");
      if (stored === "zh-TW" || stored === "zh-Hant") return "zh-Hant";
      if (stored === "ko" || stored === "en") return stored;
    } catch (e) {}

    const htmlLang = (document.documentElement.getAttribute("lang") || document.documentElement.lang || "")
      .trim()
      .toLowerCase();
    if (htmlLang.startsWith("zh")) return "zh-Hant";
    if (htmlLang.startsWith("ko")) return "ko";

    const summary = document.querySelector(".lang-switch summary");
    const label = ((summary && summary.textContent) || "").trim();
    if (label.indexOf("繁") !== -1) return "zh-Hant";
    if (label.indexOf("한국") !== -1) return "ko";
    return "en";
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
    const labels = { unrevealed: copy().unrevealed, reveal: copy().reveal, open: copy().open };
    const text = labels[key] || copy().reveal;
    if (link.textContent !== text) link.textContent = text;
    if (link.getAttribute("href") !== href) link.setAttribute("href", href);
  }

  function nav() {
    const header = document.querySelector("nav.header-nav");
    const mobile = document.querySelector(".mobile-menu-panel");
    const footer = document.querySelector("nav.footer-nav");
    upsertLink(header, "unrevealed", "/unrevealed/", "nav-link", 'a.nav-link[href="#faq"]', "details.mobile-menu");
    upsertLink(header, "open", "/open/", "nav-link", "a[data-unrevealed-nav]", "details.mobile-menu");
    upsertLink(header, "reveal", "/unrevealed/#reveal", "nav-link", "a[data-open-nav]", "details.mobile-menu");
    upsertLink(mobile, "unrevealed", "/unrevealed/", "", 'a[href="#faq"]', null);
    upsertLink(mobile, "open", "/open/", "", "a[data-unrevealed-nav]", null);
    upsertLink(mobile, "reveal", "/unrevealed/#reveal", "", "a[data-open-nav]", null);
    upsertLink(footer, "unrevealed", "/unrevealed/", "", 'a[href="#faq"]', 'a[href="#top"]');
    upsertLink(footer, "open", "/open/", "", "a[data-unrevealed-nav]", 'a[href="#top"]');
    upsertLink(footer, "reveal", "/unrevealed/#reveal", "", "a[data-open-nav]", 'a[href="#top"]');
  }

  function ensureMintCta() {
    const card = document.querySelector(".mint-card");
    if (!card) return;
    let a = card.querySelector("a[data-open-mint-cta]");
    if (!a) {
      a = document.createElement("a");
      a.setAttribute("data-open-mint-cta", "1");
      a.href = "/open/";
      a.className = "btn-gold";
      a.style.display = "inline-flex";
      a.style.marginTop = "0.85rem";
      a.style.textDecoration = "none";
      a.style.fontFamily = "inherit";
      a.style.color = "#1a1612";
      a.style.boxSizing = "border-box";
      const sold = card.querySelector("button.btn-gold");
      if (sold && sold.parentNode) sold.after(a);
      else card.appendChild(a);
    }
    const text = copy().openCta;
    if (a.textContent !== text) a.textContent = text;
    if (a.getAttribute("href") !== "/open/") a.setAttribute("href", "/open/");
  }

  function decorate(text) {
    return text
      .replace(/0\.1 ETH/g, '<span class="num">0.1 ETH</span>')
      .replace(/0\.6 ETH/g, '<span class="num">0.6 ETH</span>')
      .replace(/8888/g, '<span class="num">8888</span>')
      .replace(/15:30 UTC/g, '<span class="num">15:30 UTC</span>')
      .replace(/11:30 p\.m\. Beijing time/g, '<span class="num">11:30 p.m. Beijing time</span>')
      .replace(/오후 11:30/g, '<span class="num">오후 11:30</span>')
      .replace(/晚上 11:30/g, '<span class="num">晚上 11:30</span>')
      .replace(/December 25/g, '<span class="num">December 25</span>')
      .replace(/12월 25일/g, '<span class="num">12월 25일</span>')
      .replace(/12 月 25 日/g, '<span class="num">12 月 25 日</span>');
  }

  function setText(root, sel, text, html) {
    const n = root.querySelector(sel);
    if (!n) return;
    if (html) {
      if (n.innerHTML !== text) n.innerHTML = text;
    } else if (n.textContent !== text) n.textContent = text;
  }

  function ensureOpenSection() {
    const footer = document.querySelector("footer.site-footer");
    if (!footer || !footer.parentNode) return;
    let section = document.getElementById("open-artwork");
    if (!section) {
      section = document.createElement("section");
      section.id = "open-artwork";
      section.className = "section-shell";
      section.innerHTML =
        '<p class="section-kicker" data-open-kicker></p>' +
        '<h2 class="section-title" data-open-title></h2>' +
        '<div class="story-copy" style="max-width:42rem">' +
        '<p class="story-lead" data-open-p1></p>' +
        '<p style="margin-top:1.25rem"><a class="nav-link" href="/open/" data-open-cta style="display:inline-block;border:1px solid rgba(231,200,154,0.28);border-radius:999px;padding:0.5rem 1rem"></a></p>' +
        "</div>";
      const reveal = document.getElementById("reveal");
      const parent = footer.parentNode;
      if (reveal && reveal.parentNode === parent) parent.insertBefore(section, reveal);
      else parent.insertBefore(section, footer);
    }
    const c = copy();
    setText(section, "[data-open-kicker]", c.openKicker);
    setText(section, "[data-open-title]", c.openTitle);
    setText(section, "[data-open-p1]", decorate(c.openP1), true);
    setText(section, "[data-open-cta]", c.openCta);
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
        '<p style="margin-top:1.25rem"><button type="button" class="btn-gold" disabled data-reveal-cta style="width:auto;min-width:11rem;padding:0 1.2rem;cursor:not-allowed;display:inline-flex"></button></p>' +
        "</div>";
      footer.parentNode.insertBefore(section, footer);
    }
    const c = copy();
    setText(section, "[data-reveal-kicker]", c.kicker);
    setText(section, "[data-reveal-title]", c.title);
    setText(section, "[data-reveal-p1]", decorate(c.p1), true);
    setText(section, "[data-reveal-p2]", decorate(c.p2), true);
    setText(section, "[data-reveal-p3]", decorate(c.p3), true);
    let cta = section.querySelector("[data-reveal-cta]");
    if (cta && cta.tagName === "A") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.disabled = true;
      btn.className = "btn-gold";
      btn.setAttribute("data-reveal-cta", "1");
      btn.style.cssText = "width:auto;min-width:11rem;padding:0 1.2rem;cursor:not-allowed;display:inline-flex";
      cta.replaceWith(btn);
      cta = btn;
    }
    setText(section, "[data-reveal-cta]", c.cta);
  }

  function apply() {
    nav();
    ensureMintCta();
    ensureOpenSection();
    ensureSection();
  }

  apply();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  window.addEventListener("load", apply);
  const obs = new MutationObserver(apply);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-locale"] });
  if (document.body) {
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  document.addEventListener(
    "click",
    (e) => {
      if (!e.target.closest(".lang-switch")) return;
      requestAnimationFrame(apply);
      setTimeout(apply, 0);
      setTimeout(apply, 80);
      setTimeout(apply, 200);
    },
    true
  );
  window.addEventListener("storage", (e) => {
    if (e.key === "super-zepcy-lang") apply();
  });
})();
