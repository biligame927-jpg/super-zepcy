/* Official nav + homepage artwork-reveal and number-ceremony entries.
   The mint app is a static Next export; this re-applies links and the
   official sections if client hydration or a language switch redraws the page. */
(() => {
  const COPY = {
    en: {
      unrevealed: "Unrevealed",
      guide: "Trading guide",
      guideLink: "How to trade on OpenSea",
      reveal: "Reveal number",
      open: "Open artwork",
      openKicker: "Artwork reveal",
      openTitle: "Open your artwork",
      openP1: "The official artwork reveal is today at 11:00 AM ET. Connect the wallet that holds your Super Zipcy. Your artwork opens according to your own token number.",
      openCta: "Open artwork",
      kicker: "Reveal number",
      title: "Reveal & Verification",
      p1: "The public sale of 8888 works is complete, at 0.6 ETH. To reveal your artwork and verify eligibility, a reveal fee of 0.1 ETH is required. This is not a second mint and not an additional purchase.",
      p2: "On December 25, this 0.1 ETH will be returned to the same wallet together with the airdrop.",
      p3: "The number reveal has ended. The 0.1 ETH payment is no longer available.",
      cta: "Ended",
      feesKicker: "Official fees",
      feesTitle: "Official fees",
      feeP1: "0.6 ETH is the public mint price, paid to receive the Super Zipcy artwork itself. This amount is not refundable.",
      feeP2: "0.1 ETH is the number-reveal fee, used to verify holder eligibility and reveal the token number. This is not a second mint and not an additional purchase. It will be returned to the same wallet on December 25.",
      feeP3: "0.275 ETH is the official artwork-reveal fee, used to complete the official reveal of the artwork matching your token number. This is not a second mint and not a purchase of the work. It will be returned to the same wallet on December 25, when trading opens. This is the final official fee; no further fees will be charged thereafter.",
      cardKicker: "Utility card",
      cardTitle: "Utility card",
      cardP: "The utility card is issued separately and is not included in the mint or artwork-reveal fees above. It can be claimed on the utility-card claim page for a payment of 0.25 ETH. The 0.25 ETH paid to claim the utility card will be refunded in full when trading opens. The card serves as the credential for subsequent-round whitelist access, official merchandise priority, and official airdrops, events, and other official benefits.",
      cardCta: "Claim the utility card",
      cardCdLabel: "Time until utility-card claiming ends",
      cardCdOpen: "Utility-card claiming has ended. Unclaimed utility cards have been destroyed.",
      cardCdNote: "Claiming ends at 11:00 AM ET on January 2, 2027. Utility cards not claimed by then will be destroyed.",
      cardCdD: "Days",
      cardCdH: "Hours",
      cardCdM: "Minutes",
      cardCdS: "Seconds",
      noticeP: "A global livestream will be held on December 26. The team will allocate 2000 ETH for a buyback, to provide greater support for the project's ongoing development.",
    },
    ko: {
      unrevealed: "미공개",
      guide: "거래 가이드",
      guideLink: "OpenSea 거래 방법 보기",
      reveal: "번호 공개",
      open: "작품 공개",
      openKicker: "공식 작품 공개",
      openTitle: "작품 열기",
      openP1: "공식 작품 공개는 오늘 미국 동부 시간 오전 11시입니다. Super Zipcy를 보유한 지갑을 연결하세요. 작품은 당신의 토큰 번호에 따라 열립니다.",
      openCta: "작품 공개",
      kicker: "번호 공개",
      title: "리빌 및 자격 확인",
      p1: "8888점의 작품은 모두 민팅이 완료되었으며, 공개 판매 가격은 0.6 ETH입니다. 작품을 공개하고 보유 자격을 확인하려면 0.1 ETH의 리빌 수수료가 필요합니다. 이 수수료는 재민팅이 아니며, 추가 구매도 아닙니다.",
      p2: "이 0.1 ETH는 12월 25일 에어드롭과 함께 원래 지갑으로 반환됩니다.",
      p3: "번호 공개가 종료되었습니다. 더 이상 0.1 ETH를 지불할 수 없습니다.",
      cta: "종료됨",
      feesKicker: "공식 수수료",
      feesTitle: "공식 수수료",
      feeP1: "0.6 ETH는 Super Zipcy 작품 자체를 받기 위한 공개 민팅 가격이며, 이 금액은 반환되지 않습니다.",
      feeP2: "0.1 ETH는 보유 자격을 확인하고 토큰 번호를 공개하기 위한 번호 공개 수수료입니다. 재민팅이 아니며 추가 구매도 아닙니다. 이 금액은 12월 25일 원래 지갑으로 반환됩니다.",
      feeP3: "0.275 ETH는 토큰 번호에 해당하는 작품의 공식 공개를 완료하기 위한 공식 작품 공개 수수료입니다. 재민팅이 아니며 작품을 구매하는 금액도 아닙니다. 이 금액은 거래 개시일인 12월 25일에 원래 지갑으로 반환됩니다. 이는 마지막 공식 수수료이며, 이후 추가 수수료는 받지 않습니다.",
      cardKicker: "유틸리티 카드",
      cardTitle: "유틸리티 카드",
      cardP: "유틸리티 카드는 별도로 지급되며, 위의 민팅 또는 작품 공개 수수료에 포함되지 않습니다. 유틸리티 카드 수령 페이지에서 0.25 ETH를 지불하고 받을 수 있습니다. 유틸리티 카드 수령을 위해 지불하신 0.25 ETH는 거래가 시작될 때 전액 반환됩니다. 이 카드는 이후 라운드 화이트리스트, 공식 굿즈 우선권, 그리고 공식 에어드롭·이벤트 및 기타 공식 혜택의 증빙입니다.",
      cardCta: "유틸리티 카드 받기",
      cardCdLabel: "유틸리티 카드 수령 마감까지 남은 시간",
      cardCdOpen: "유틸리티 카드 수령이 마감되었습니다. 기한 내에 받지 않은 유틸리티 카드는 소각됩니다.",
      cardCdNote: "수령은 미국 동부 시간 2027년 1월 2일 오전 11시에 마감됩니다. 그때까지 받지 않은 유틸리티 카드는 소각됩니다.",
      cardCdD: "일",
      cardCdH: "시간",
      cardCdM: "분",
      cardCdS: "초",
      noticeP: "프로젝트는 12월 26일 글로벌 라이브 방송을 진행합니다. 팀은 프로젝트의 지속적인 건설을 더욱 지원하기 위해 2000 ETH를 매수(바이백)에 투입합니다.",
    },
    "zh-Hant": {
      unrevealed: "尚未開圖",
      guide: "交易教程",
      guideLink: "查看 OpenSea 交易教程",
      reveal: "揭曉編號",
      open: "開圖",
      openKicker: "官方開圖",
      openTitle: "開啟你的作品",
      openP1: "官方開圖將於今日美國東部時間上午 11:00 揭曉。請連接持有 Super Zipcy 的錢包，作品將依你自己的編號開啟。",
      openCta: "前往開圖",
      kicker: "揭曉編號",
      title: "開編號與資格驗證",
      p1: "8888 件作品已全部鑄造完成，公開銷售價格為 0.6 ETH。為揭曉你的編號並驗證持有資格，需支付 0.1 ETH 開編號費用。此費用不是再次鑄造，也不是額外購買。",
      p2: "這 0.1 ETH 將於 12 月 25 日與空投一併退回至原錢包。",
      p3: "揭曉編號已結束，無法再支付 0.1 ETH。",
      cta: "已結束",
      feesKicker: "費用說明",
      feesTitle: "官方費用",
      feeP1: "0.6 ETH 為公開鑄造價格，用於獲得 Super Zipcy 作品本身，此金額不予退還。",
      feeP2: "0.1 ETH 為揭曉編號費用，用於確認持有資格並揭曉作品編號。此費用不是再次鑄造，也不是額外購買，將於 12 月 25 日退回至同一錢包。",
      feeP3: "0.275 ETH 為官方開圖費用，用於完成對應編號作品的官方開圖。此費用不是再次鑄造，也不是購買作品，將於 12 月 25 日開交易當日退回至同一錢包。此為最後一項官方費用，此後不再另行收取。",
      cardKicker: "權益卡說明",
      cardTitle: "權益卡",
      cardP: "權益卡為另行發放的權益憑證，不計入上述鑄造或開圖費用。可於權益卡領取頁支付 0.25 ETH 領取。領取權益卡所支付的 0.25 ETH，將於交易正式開啟時全額退還。權益卡作為後續輪次白名單、官方周邊優先權，以及官方空投、活動及其他官方權益的憑證。",
      cardCta: "領取權益卡",
      cardCdLabel: "距離權益卡領取截止",
      cardCdOpen: "權益卡領取已截止。逾期未領取的權益卡將被銷毀。",
      cardCdNote: "領取將於美國東部時間 2027 年 1 月 2 日上午 11:00 截止。逾期未領取的權益卡將被銷毀。",
      cardCdD: "天",
      cardCdH: "時",
      cardCdM: "分",
      cardCdS: "秒",
      noticeP: "官方將於 12 月 26 日舉行全球直播。團隊將投入 2000 ETH 用於回購，為項目後續建設提供更大支持。",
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
    const labels = { unrevealed: copy().unrevealed, reveal: copy().reveal, open: copy().open, guide: copy().guide };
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
    upsertLink(header, "guide", "/guide/", "nav-link", "a[data-reveal-nav]", "details.mobile-menu");
    upsertLink(mobile, "guide", "/guide/", "", "a[data-reveal-nav]", null);
    upsertLink(footer, "guide", "/guide/", "", "a[data-reveal-nav]", 'a[href="#top"]');
  }

  // Entry on the roadmap item "Airdrop, Then Trading" (second item).
  function ensureRoadmapGuide() {
    const items = document.querySelectorAll("#roadmap .roadmap-list .roadmap-item");
    if (items.length < 2) return;
    const copyEl = items[1].querySelector(".roadmap-copy");
    if (!copyEl) return;
    let link = copyEl.querySelector("a[data-guide-roadmap]");
    if (!link) {
      link = document.createElement("a");
      link.setAttribute("data-guide-roadmap", "1");
      link.href = "/guide/";
      link.style.cssText =
        "display:inline-block;margin-top:0.7rem;color:#e7c89a;font-size:0.86rem;letter-spacing:0.04em;text-decoration:none;border-bottom:1px solid rgba(231,200,154,0.4);padding-bottom:0.1rem";
      copyEl.appendChild(link);
    }
    const text = copy().guideLink + " →";
    if (link.textContent !== text) link.textContent = text;
    if (link.getAttribute("href") !== "/guide/") link.setAttribute("href", "/guide/");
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
      .replace(/0\.275 ETH/g, '<span class="num">0.275 ETH</span>')
      .replace(/0\.1 ETH/g, '<span class="num">0.1 ETH</span>')
      .replace(/0\.6 ETH/g, '<span class="num">0.6 ETH</span>')
      .replace(/2000 ETH/g, '<span class="num">2000 ETH</span>')
      .replace(/8888/g, '<span class="num">8888</span>')
      .replace(/11:00 AM ET/g, '<span class="num">11:00 AM ET</span>')
      .replace(/December 26/g, '<span class="num">December 26</span>')
      .replace(/December 25/g, '<span class="num">December 25</span>')
      .replace(/December 24/g, '<span class="num">December 24</span>')
      .replace(/12월 26일/g, '<span class="num">12월 26일</span>')
      .replace(/12월 25일/g, '<span class="num">12월 25일</span>')
      .replace(/12월 24일/g, '<span class="num">12월 24일</span>')
      .replace(/12 月 26 日/g, '<span class="num">12 月 26 日</span>')
      .replace(/12 月 25 日/g, '<span class="num">12 月 25 日</span>')
      .replace(/12 月 24 日/g, '<span class="num">12 月 24 日</span>');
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

  // 2026-12-26 23:00 Beijing time = 15:00 UTC. Fixed instant, independent of the visitor's timezone.
  const CARD_CLAIM_OPEN_AT = Date.UTC(2026, 11, 26, 15, 0, 0);
  // Claiming ends at 2027-01-03 00:00 Beijing time = 2027-01-02 11:00 AM ET = 2027-01-02 16:00 UTC.
  const CARD_CLAIM_CLOSE_AT = Date.UTC(2027, 0, 2, 16, 0, 0);
  let cardCdTimer = 0;

  function cardLink0(cardWrap) {
    const a = cardWrap.querySelector("a[data-card-claim]");
    return a ? a.parentNode : null;
  }

  function pad2(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function updateCardCountdown() {
    const cd = document.querySelector("#official-notice [data-card-countdown]");
    if (!cd) return;
    const c = copy();
    const now = Date.now();
    const beforeOpen = now < CARD_CLAIM_OPEN_AT;
    const ended = now >= CARD_CLAIM_CLOSE_AT;
    const counting = !ended;
    const target = beforeOpen ? CARD_CLAIM_OPEN_AT : CARD_CLAIM_CLOSE_AT;
    const left = target - now;
    const lab = cd.querySelector("[data-card-cd-label]");
    const clock = cd.querySelector("[data-card-cd-clock]");
    const note = cd.querySelector("[data-card-cd-note]");
    const openEl = cd.querySelector("[data-card-cd-open]");
    const setT = (el, v) => {
      if (el && el.textContent !== v) el.textContent = v;
    };
    const setD = (el, hide, shown) => {
      const d = hide ? "none" : shown || "";
      if (el && el.style.display !== d) el.style.display = d;
    };
    setD(lab, !counting);
    setD(clock, !counting, "flex");
    setD(note, beforeOpen || ended);
    setD(openEl, !ended);
    if (ended) {
      setT(openEl, c.cardCdOpen);
      if (cardCdTimer) {
        clearInterval(cardCdTimer);
        cardCdTimer = 0;
      }
      return;
    }
    const total = Math.max(0, Math.ceil(left / 1000));
    setT(lab, beforeOpen ? c.cardCdLabel : c.cardCdLabel);
    setT(note, c.cardCdNote);
    setT(cd.querySelector("[data-card-cd-d]"), pad2(Math.floor(total / 86400)));
    setT(cd.querySelector("[data-card-cd-h]"), pad2(Math.floor((total % 86400) / 3600)));
    setT(cd.querySelector("[data-card-cd-m]"), pad2(Math.floor((total % 3600) / 60)));
    setT(cd.querySelector("[data-card-cd-s]"), pad2(total % 60));
    setT(cd.querySelector("[data-card-cd-d-label]"), c.cardCdD);
    setT(cd.querySelector("[data-card-cd-h-label]"), c.cardCdH);
    setT(cd.querySelector("[data-card-cd-m-label]"), c.cardCdM);
    setT(cd.querySelector("[data-card-cd-s-label]"), c.cardCdS);
    if (!cardCdTimer) cardCdTimer = setInterval(updateCardCountdown, 1000);
  }

  function ensureCardCountdownStyle() {
    if (document.querySelector("style[data-sz-card-countdown]")) return;
    const style = document.createElement("style");
    style.setAttribute("data-sz-card-countdown", "1");
    style.textContent =
      ".sz-card-countdown{position:relative;width:min(100%,34rem);margin-top:1.6rem;padding:1.35rem 1.4rem 1.3rem;text-align:center;border-radius:4px;background:radial-gradient(80% 90% at 50% 0%,rgba(231,200,154,.10),rgba(231,200,154,0) 62%),linear-gradient(180deg,rgba(26,21,18,.92),rgba(12,10,9,.72));box-shadow:inset 0 0 0 1px rgba(231,200,154,.28)}" +
      ".sz-card-countdown::before,.sz-card-countdown::after{content:'';position:absolute;left:10px;right:10px;height:1px;background:linear-gradient(90deg,transparent,rgba(231,200,154,.55),transparent);pointer-events:none}" +
      ".sz-card-countdown::before{top:7px}.sz-card-countdown::after{bottom:7px}" +
      ".sz-card-countdown-ornament{display:flex;align-items:center;justify-content:center;gap:.7rem;margin:0 0 .7rem}" +
      ".sz-card-countdown-ornament span{display:block;width:3.4rem;height:1px;background:linear-gradient(90deg,transparent,rgba(231,200,154,.7))}" +
      ".sz-card-countdown-ornament span:last-child{background:linear-gradient(90deg,rgba(231,200,154,.7),transparent)}" +
      ".sz-card-countdown-ornament b{font-weight:400;font-size:.72rem;color:#e7c89a}" +
      ".sz-card-countdown-label{margin:0;font-family:var(--font-display),'Cormorant Garamond',Georgia,serif;font-size:.78rem;letter-spacing:.32em;text-transform:uppercase;color:#e7c89a}" +
      ".sz-card-countdown-clock{display:flex;justify-content:center;align-items:stretch;margin:.95rem 0 .9rem}" +
      ".sz-card-countdown-clock .unit{display:flex;flex-direction:column;align-items:center;min-width:4.6rem;padding:0 .35rem}" +
      ".sz-card-countdown-clock .unit span{font-family:var(--font-display),'Cormorant Garamond',Georgia,serif;font-variant-numeric:lining-nums tabular-nums;font-size:clamp(2.5rem,7vw,3.5rem);font-weight:500;letter-spacing:.08em;line-height:1;color:#f3e2c4}" +
      ".sz-card-countdown-clock .unit small{margin-top:.55rem;font-size:.62rem;letter-spacing:.22em;text-transform:uppercase;color:#9a8b7c}" +
      ".sz-card-countdown-clock .sep{width:1px;align-self:stretch;margin:.15rem .15rem 1.15rem;background:linear-gradient(180deg,transparent,rgba(231,200,154,.55),transparent)}" +
      ".sz-card-countdown-note{margin:0 auto;max-width:26rem;font-family:var(--font-display),'Cormorant Garamond',Georgia,serif;font-style:italic;font-size:1.02rem;line-height:1.55;letter-spacing:.03em;color:#e8dfd2}" +
      ".sz-card-countdown-open{margin:.15rem 0 0;font-family:var(--font-display),'Cormorant Garamond',Georgia,serif;font-size:1.45rem;letter-spacing:.06em;color:#e7c89a}" +
      "@media (max-width:420px){.sz-card-countdown{padding:1.2rem .7rem 1.15rem}.sz-card-countdown-clock .unit{min-width:2.6rem;padding:0 .15rem}.sz-card-countdown-clock .unit span{font-size:clamp(1.7rem,8vw,2.4rem)}.sz-card-countdown-label{letter-spacing:.18em}}";
    (document.head || document.documentElement).appendChild(style);
  }

  function isOfficialHome() {
    if (!document.querySelector("footer.site-footer")) return false;
    if (!document.querySelector(".mint-card")) return false;
    const path = (window.location.pathname || "/").replace(/\/+$/, "") || "/";
    return path === "/";
  }

  function ensureNoticeSection() {
    const existing = document.getElementById("official-notice");
    if (!isOfficialHome()) {
      if (existing) existing.remove();
      return;
    }
    const footer = document.querySelector("footer.site-footer");
    if (!footer || !footer.parentNode) return;
    let section = existing;
    if (!section) {
      section = document.createElement("section");
      section.id = "official-notice";
      section.className = "section-shell fee";
      section.style.paddingBottom = "5.25rem";
      section.setAttribute("aria-labelledby", "official-fees-title");
      section.innerHTML =
        '<p class="section-kicker" data-fee-kicker></p>' +
        '<h2 class="section-title" id="official-fees-title" data-fee-title></h2>' +
        '<div class="story-copy" style="max-width:42rem">' +
        '<p class="story-lead" data-fee-p1></p>' +
        '<p class="story-artist" data-fee-p2></p>' +
        '<p class="story-artist" data-fee-p3></p>' +
        "</div>" +
        '<p class="section-kicker" data-card-kicker style="margin-top:3.2rem"></p>' +
        '<h2 class="section-title" data-card-title></h2>' +
        '<div class="story-copy" style="max-width:42rem">' +
        '<p class="story-lead" data-card-p></p>' +
        "</div>" +
        '<div class="story-copy" style="max-width:42rem;margin-top:3.2rem">' +
        '<p class="story-artist" data-notice-p></p>' +
        "</div>";
      const reveal = document.getElementById("reveal");
      const parent = footer.parentNode;
      if (reveal && reveal.parentNode === parent) reveal.after(section);
      else parent.insertBefore(section, footer);
    }
    const c = copy();
    setText(section, "[data-fee-kicker]", c.feesKicker);
    setText(section, "[data-fee-title]", c.feesTitle);
    setText(section, "[data-fee-p1]", decorate(c.feeP1), true);
    setText(section, "[data-fee-p2]", decorate(c.feeP2), true);
    setText(section, "[data-fee-p3]", decorate(c.feeP3), true);
    setText(section, "[data-card-kicker]", c.cardKicker);
    setText(section, "[data-card-title]", c.cardTitle);
    setText(section, "[data-card-p]", decorate(c.cardP), true);
    // Entry to the separate utility-card claim page (/card/). The claim flow lives only there.
    const cardCopy = section.querySelector("[data-card-p]");
    const cardWrap = cardCopy && cardCopy.parentNode;
    if (cardWrap) {
      let cardLink = cardWrap.querySelector("a[data-card-claim]");
      if (!cardLink) {
        const p = document.createElement("p");
        p.style.marginTop = "1.25rem";
        cardLink = document.createElement("a");
        cardLink.setAttribute("data-card-claim", "1");
        cardLink.href = "/card/";
        cardLink.className = "nav-link";
        cardLink.style.cssText =
          "display:inline-block;border:1px solid rgba(231,200,154,0.28);border-radius:999px;padding:0.5rem 1rem;text-decoration:none";
        p.appendChild(cardLink);
        cardWrap.appendChild(p);
      }
      const cardText = c.cardCta + " →";
      if (cardLink.textContent !== cardText) cardLink.textContent = cardText;
      if (cardLink.getAttribute("href") !== "/card/") cardLink.setAttribute("href", "/card/");
    }
    // Countdown to the utility-card claim opening: 2026-12-26 23:00 Beijing time (fixed instant, UTC+8).
    if (cardWrap) {
      let cd = cardWrap.querySelector("[data-card-countdown]");
      if (!cd) {
        cd = document.createElement("div");
        cd.setAttribute("data-card-countdown", "1");
        cd.className = "sz-card-countdown";
        const orn = document.createElement("div");
        orn.className = "sz-card-countdown-ornament";
        orn.setAttribute("aria-hidden", "true");
        orn.innerHTML = "<span></span><b>✦</b><span></span>";
        const lab = document.createElement("p");
        lab.className = "sz-card-countdown-label";
        lab.setAttribute("data-card-cd-label", "1");
        const clock = document.createElement("div");
        clock.className = "sz-card-countdown-clock";
        clock.setAttribute("data-card-cd-clock", "1");
        clock.setAttribute("role", "timer");
        const unit = (key) =>
          '<div class="unit"><span data-card-cd-' + key + '>00</span><small data-card-cd-' + key + '-label></small></div>';
        const sep = '<span class="sep" aria-hidden="true"></span>';
        clock.innerHTML = unit("d") + sep + unit("h") + sep + unit("m") + sep + unit("s");
        const note = document.createElement("p");
        note.className = "sz-card-countdown-note";
        note.setAttribute("data-card-cd-note", "1");
        const open = document.createElement("p");
        open.className = "sz-card-countdown-open";
        open.setAttribute("data-card-cd-open", "1");
        cd.appendChild(orn);
        cd.appendChild(lab);
        cd.appendChild(clock);
        cd.appendChild(note);
        cd.appendChild(open);
        const linkP = cardLink0(cardWrap);
        if (linkP) cardWrap.insertBefore(cd, linkP);
        else cardWrap.appendChild(cd);
      }
      updateCardCountdown();
    }
    const staleKicker = section.querySelector("[data-notice-kicker]");
    if (staleKicker) staleKicker.remove();
    setText(section, "[data-notice-p]", decorate(c.noticeP), true);
  }

  // The extra header link makes the English desktop nav too wide on common
  // laptop widths. Tighten spacing on desktop only; below 901px the menu is used.
  function ensureNavFitStyle() {
    if (document.querySelector("style[data-guide-nav-fit]")) return;
    const style = document.createElement("style");
    style.setAttribute("data-guide-nav-fit", "1");
    style.textContent =
      "@media (min-width: 901px){" +
      "nav.header-nav{gap:1.05rem}" +
      "nav.header-nav a.nav-link{letter-spacing:.11em}" +
      ".site-header-inner{gap:1rem}" +
      "}";
    (document.head || document.documentElement).appendChild(style);
  }

  function apply() {
    ensureNavFitStyle();
    nav();
    ensureRoadmapGuide();
    ensureMintCta();
    ensureOpenSection();
    ensureSection();
    ensureCardCountdownStyle();
    ensureNoticeSection();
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
