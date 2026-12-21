/* Super Zipcy — homepage "Coming Soon" launch panel.
   Inserts a self-contained animated section right after the hero, as a sibling
   outside the hero, and keeps its copy in sync with the site language
   (English / 한국어 / 繁體中文). It never touches React-managed nodes' content. */
(() => {
  if (window.__szLaunchBanner) return;
  window.__szLaunchBanner = true;

  const COPY = {
    en: { kicker: "Super Zipcy", title: "Coming Soon", label: "NFT Debut Auction Floor Price" },
    ko: { kicker: "Super Zipcy", title: "곧 공개", label: "NFT 첫 출시 경매 최저가" },
    "zh-Hant": { kicker: "Super Zipcy", title: "即將上線", label: "NFT 首發拍賣地板價" },
  };
  const PRICE = "8.65";

  function lang() {
    const locale = (document.documentElement.getAttribute("data-locale") || "").trim();
    if (locale === "zh-TW" || locale === "zh-Hant" || locale === "zh-HK") return "zh-Hant";
    if (locale === "ko" || locale === "en") return locale;
    try {
      const stored = window.localStorage.getItem("super-zepcy-lang");
      if (stored === "zh-TW" || stored === "zh-Hant") return "zh-Hant";
      if (stored === "ko" || stored === "en") return stored;
    } catch (e) {}
    const htmlLang = (document.documentElement.getAttribute("lang") || "").trim().toLowerCase();
    if (htmlLang.startsWith("zh")) return "zh-Hant";
    if (htmlLang.startsWith("ko")) return "ko";
    const summary = document.querySelector(".lang-switch summary");
    const label = ((summary && summary.textContent) || "").trim();
    if (label.indexOf("繁") !== -1) return "zh-Hant";
    if (label.indexOf("한국") !== -1) return "ko";
    return "en";
  }

  const reduceMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let section = null;
  let particles = null;

  function build() {
    const s = document.createElement("section");
    s.id = "coming-soon";
    s.className = "szl";
    s.setAttribute("data-szl", "1");
    s.setAttribute("aria-labelledby", "szl-title");
    s.innerHTML =
      '<div class="szl-bg" aria-hidden="true">' +
      '<div class="szl-rays"></div><div class="szl-halo"></div>' +
      '<canvas class="szl-canvas"></canvas>' +
      '<span class="szl-edge szl-edge-top"></span><span class="szl-edge szl-edge-bottom"></span>' +
      "</div>" +
      '<div class="szl-inner">' +
      '<p class="szl-kicker"><span class="szl-kicker-line"></span><span data-szl-kicker></span><span class="szl-kicker-line"></span></p>' +
      '<h2 class="szl-title" id="szl-title" data-szl-title></h2>' +
      '<p class="szl-label"><span class="szl-label-orn" aria-hidden="true">◆</span><span data-szl-label></span><span class="szl-label-orn" aria-hidden="true">◆</span></p>' +
      '<p class="szl-price">' +
      '<span class="szl-flash" aria-hidden="true"></span>' +
      '<span class="szl-ring" aria-hidden="true"></span><span class="szl-ring szl-ring-2" aria-hidden="true"></span>' +
      '<span class="szl-num" data-szl-num aria-hidden="true"></span>' +
      '<span class="szl-eth" aria-hidden="true">ETH</span>' +
            '<span class="szl-sr" data-szl-sr style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap"></span>' +
      "</p>" +
      '<div class="szl-rule" aria-hidden="true"><span></span><i></i><span></span></div>' +
      "</div>";
    const num = s.querySelector("[data-szl-num]");
    num.textContent = PRICE;
    num.setAttribute("data-text", PRICE);
    return s;
  }

  function setText(el, text) {
    if (el && el.textContent !== text) el.textContent = text;
  }

  function applyCopy() {
    if (!section) return;
    const l = lang();
    const c = COPY[l] || COPY.en;
    if (section.getAttribute("data-szl-lang") !== l) section.setAttribute("data-szl-lang", l);
    setText(section.querySelector("[data-szl-kicker]"), c.kicker);
    setText(section.querySelector("[data-szl-title]"), c.title);
    setText(section.querySelector("[data-szl-label]"), c.label);
    setText(section.querySelector("[data-szl-sr]"), c.title + " · " + c.label + " " + PRICE + " ETH");
  }

  /* Count-up / rolling digits: 0.00 -> 8.65, eased, starting with the impact. */
  function rollDigits() {
    const num = section && section.querySelector("[data-szl-num]");
    if (!num || reduceMotion()) return;
    const target = parseFloat(PRICE);
    const delay = 1350;
    const dur = 1500;
    const start = performance.now();
    num.textContent = "0.00";
    num.setAttribute("data-text", "0.00");
    function frame(now) {
      if (!section || !section.isConnected) return;
      const t = now - start - delay;
      if (t < 0) {
        requestAnimationFrame(frame);
        return;
      }
      const p = Math.min(1, t / dur);
      const eased = 1 - Math.pow(1 - p, 4);
      num.textContent = (target * eased).toFixed(2);
      num.setAttribute("data-text", num.textContent);
      if (p < 1) requestAnimationFrame(frame);
      else {
        num.textContent = PRICE;
        num.setAttribute("data-text", PRICE);
      }
    }
    requestAnimationFrame(frame);
  }

  function startWhenVisible() {
    if (!section) return;
    const go = () => {
      if (!section || section.classList.contains("is-in")) return;
      section.classList.add("is-in");
      rollDigits();
      if (particles) particles.start();
    };
    if (!("IntersectionObserver" in window)) {
      go();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            go();
            io.disconnect();
          }
        }
      },
      { threshold: 0.25 }
    );
    io.observe(section);
  }

  /* Gold dust: soft rising motes with twinkle. Pauses when offscreen. */
  function initParticles() {
    const canvas = section.querySelector(".szl-canvas");
    if (!canvas || reduceMotion()) return null;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    let w = 0, h = 0, dpr = 1, raf = 0, running = false, visible = true;
    let motes = [];
    function resize() {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(110, Math.max(36, (w * h) / 14000)));
      motes = [];
      for (let i = 0; i < count; i++) motes.push(spawn(true));
    }
    function spawn(anywhere) {
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : h + 10,
        r: 0.6 + Math.random() * 1.8,
        vy: 0.12 + Math.random() * 0.35,
        vx: (Math.random() - 0.5) * 0.18,
        a: 0.25 + Math.random() * 0.6,
        ph: Math.random() * Math.PI * 2,
        sp: 0.01 + Math.random() * 0.025,
      };
    }
    let last = performance.now();
    function tick(now) {
      if (!running) return;
      const dt = Math.min(40, now - last) / 16.67;
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.y -= m.vy * dt;
        m.x += (m.vx + Math.sin(m.ph) * 0.12) * dt;
        m.ph += m.sp * dt;
        if (m.y < -10) motes[i] = spawn(false);
        const tw = 0.55 + 0.45 * Math.sin(m.ph * 2.3);
        const alpha = m.a * tw;
        const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 4);
        g.addColorStop(0, "rgba(255,240,210," + alpha.toFixed(3) + ")");
        g.addColorStop(0.35, "rgba(231,200,154," + (alpha * 0.6).toFixed(3) + ")");
        g.addColorStop(1, "rgba(231,200,154,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    }
    function update() {
      const should = visible && !document.hidden && section && section.isConnected;
      if (should && !running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(tick);
      } else if (!should && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    }
    resize();
    window.addEventListener("resize", () => resize());
    document.addEventListener("visibilitychange", update);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => {
        visible = es.some((e) => e.isIntersecting);
        update();
      }).observe(section);
    }
    return {
      start() {
        update();
      },
    };
  }

  function ensure() {
    const hero = document.querySelector("section.hero");
    if (!hero || !hero.parentNode) return;
    if (!section) section = build();
    const credit = hero.parentNode.querySelector(":scope > .credit-block");
    if (section.parentNode !== hero.parentNode || section.previousElementSibling !== hero) {
      if (credit && credit.parentNode === hero.parentNode) hero.parentNode.insertBefore(section, credit);
      else hero.after(section);
      if (!section.__szlInit) {
        section.__szlInit = true;
        particles = initParticles();
        startWhenVisible();
      }
    }
    applyCopy();
  }

  let scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      ensure();
    });
  }

  ensure();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ensure);
  window.addEventListener("load", ensure);
  const obs = new MutationObserver(schedule);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-locale"] });
  if (document.body) obs.observe(document.body, { childList: true, subtree: true });
  document.addEventListener(
    "click",
    (e) => {
      if (!e.target.closest || !e.target.closest(".lang-switch")) return;
      setTimeout(applyCopy, 0);
      setTimeout(applyCopy, 80);
      setTimeout(applyCopy, 250);
    },
    true
  );
  window.addEventListener("storage", (e) => {
    if (e.key === "super-zepcy-lang") applyCopy();
  });
})();
