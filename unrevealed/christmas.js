/* Super Zipcy — removable Christmas atmosphere layer (homepage only).
   Adds a warm string of lights under the header, slow falling snow and a short
   greeting, all fixed to the first viewport. Overlays never receive clicks. */
(() => {
  if (window.__szXmas) return;
  window.__szXmas = true;

  const COPY = { en: "Merry Christmas", ko: "메리 크리스마스", "zh-Hant": "聖誕快樂" };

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

  let root = null, greet = null, lights = null, canvas = null, ctx = null;
  let flakes = [], raf = 0, last = 0, W = 0, H = 0, dpr = 1;

  function buildLights() {
    const w = Math.max(320, window.innerWidth);
    const mobile = w <= 860;
    const h = mobile ? 100 : 120;
    const span = mobile ? 78 : 120;      // distance between hanging points
    const sag = mobile ? 22 : 30;        // how far each swag dips
    const top = 2;
    const n = Math.ceil(w / span);
    let wire = "M 0 " + top;
    const bulbs = [];
    for (let i = 0; i < n; i++) {
      const x0 = i * span, x1 = (i + 1) * span;
      wire += " Q " + ((x0 + x1) / 2) + " " + (top + sag * 2) + " " + x1 + " " + top;
      const count = mobile ? 3 : 4;
      for (let k = 1; k <= count; k++) {
        const t = k / (count + 1);
        // point on quadratic curve
        const cx = (x0 + x1) / 2, cy = top + sag * 2;
        const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1;
        const y = (1 - t) * (1 - t) * top + 2 * (1 - t) * t * cy + t * t * top;
        bulbs.push({ x, y, i: bulbs.length });
      }
    }
    const palette = [
      ["#ffe3a3", "#f2b95c"],
      ["#ffd27a", "#e39a3b"],
      ["#fff1cf", "#f0c27a"],
      ["#ffb3a0", "#d9534f"],
      ["#ffe3a3", "#f2b95c"],
      ["#bfe3b0", "#5f9e62"],
    ];
    let defs = '<defs><filter id="szxg" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="3.2"/></filter>' +
      '<filter id="szxs" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="1" stdDeviation="1.1" flood-color="#2a1608" flood-opacity="0.55"/></filter>';
    palette.forEach((p, i) => {
      defs += '<radialGradient id="szxb' + i + '" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset="0.35" stop-color="' + p[0] + '"/><stop offset="1" stop-color="' + p[1] + '"/></radialGradient>';
    });
    defs += "</defs>";
    let g = '<path d="' + wire + '" fill="none" stroke="#3a2614" stroke-opacity="0.55" stroke-width="2.6"/>';
    g += '<path d="' + wire + '" fill="none" stroke="#e7c89a" stroke-opacity="0.95" stroke-width="1.3"/>';
    bulbs.forEach((b) => {
      const pi = b.i % palette.length;
      const r = mobile ? 4.2 : 5;
      const cls = "sz-xmas-bulb b" + (b.i % 4);
      g += '<g class="' + cls + '">';
      g += '<circle cx="' + b.x.toFixed(1) + '" cy="' + (b.y + r + 4).toFixed(1) + '" r="' + (r * 2.4).toFixed(1) + '" fill="' + palette[pi][0] + '" opacity="0.38" filter="url(#szxg)"/>';
      g += '<line x1="' + b.x.toFixed(1) + '" y1="' + b.y.toFixed(1) + '" x2="' + b.x.toFixed(1) + '" y2="' + (b.y + 4).toFixed(1) + '" stroke="#e7c89a" stroke-width="1"/>';
      g += '<rect x="' + (b.x - 1.8).toFixed(1) + '" y="' + (b.y + 3.4).toFixed(1) + '" width="3.6" height="3" rx="0.8" fill="#c9a36a"/>';
      g += '<ellipse cx="' + b.x.toFixed(1) + '" cy="' + (b.y + r + 6).toFixed(1) + '" rx="' + r + '" ry="' + (r * 1.35).toFixed(1) + '" fill="url(#szxb' + pi + ')" stroke="#3a2614" stroke-opacity="0.35" stroke-width="0.6" filter="url(#szxs)"/>';
      g += "</g>";
    });
    lights.setAttribute("viewBox", "0 0 " + w + " " + h);
    lights.setAttribute("preserveAspectRatio", "none");
    lights.innerHTML = defs + g;
  }

  function makeFlakes() {
    const mobile = W <= 860;
    const count = mobile ? 46 : 90;
    flakes = [];
    for (let i = 0; i < count; i++) {
      const big = Math.random() < 0.22;
      flakes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: big ? 3.2 + Math.random() * 2.2 : 1.3 + Math.random() * 1.8,
        vy: (big ? 26 : 16) + Math.random() * 18,
        drift: 8 + Math.random() * 16,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.6,
        a: 0.7 + Math.random() * 0.3,
        star: big,
      });
    }
  }

  function drawFlake(f) {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.globalAlpha = f.a;
    ctx.shadowColor = "rgba(30, 18, 8, 0.55)";
    ctx.shadowBlur = 3;
    if (f.star) {
      ctx.strokeStyle = "rgba(255, 252, 245, 0.95)";
      ctx.lineWidth = 1.1;
      ctx.lineCap = "round";
      for (let k = 0; k < 6; k++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -f.r * 1.6);
        ctx.moveTo(0, -f.r * 0.9);
        ctx.lineTo(f.r * 0.45, -f.r * 1.25);
        ctx.moveTo(0, -f.r * 0.9);
        ctx.lineTo(-f.r * 0.45, -f.r * 1.25);
        ctx.stroke();
      }
    } else {
      const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, f.r);
      grd.addColorStop(0, "rgba(255,255,255,1)");
      grd.addColorStop(0.7, "rgba(255,250,240,0.9)");
      grd.addColorStop(1, "rgba(255,244,225,0.25)");
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(0, 0, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) drawFlake(f);
  }

  function resize() {
    if (!canvas) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    makeFlakes();
    buildLights();
    draw();
  }

  function tick(ts) {
    raf = 0;
    if (document.hidden) return;
    const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016;
    last = ts;
    const t = ts / 1000;
    for (const f of flakes) {
      f.y += f.vy * dt;
      f.x += Math.sin(t * f.speed + f.phase) * f.drift * dt;
      if (f.y - f.r * 2 > H) { f.y = -f.r * 2; f.x = Math.random() * W; }
      if (f.x < -10) f.x = W + 10;
      if (f.x > W + 10) f.x = -10;
    }
    draw();
    raf = requestAnimationFrame(tick);
  }

  function start() {
    if (reduceMotion()) { draw(); return; }
    if (!raf && !document.hidden) { last = 0; raf = requestAnimationFrame(tick); }
  }

  function applyCopy() {
    if (!greet) return;
    const l = lang();
    greet.setAttribute("data-lang", l);
    const txt = greet.querySelector("[data-sz-xmas-text]");
    if (txt && txt.textContent !== COPY[l]) txt.textContent = COPY[l];
  }

  function ensure() {
    if (!document.body) return;
    if (!root) {
      root = document.createElement("div");
      root.id = "sz-xmas";
      root.setAttribute("aria-hidden", "true");
      canvas = document.createElement("canvas");
      canvas.className = "sz-xmas-snow";
      lights = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      lights.setAttribute("class", "sz-xmas-lights");
      greet = document.createElement("p");
      greet.className = "sz-xmas-greet";
      greet.innerHTML = '<span class="sz-xmas-star">✦</span><span data-sz-xmas-text></span><span class="sz-xmas-star">✦</span>';
      root.appendChild(canvas);
      root.appendChild(lights);
      root.appendChild(greet);
      ctx = canvas.getContext("2d");
      resize();
      start();
    }
    if (root.parentNode !== document.body) document.body.appendChild(root);
    applyCopy();
  }

  ensure();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ensure);
  window.addEventListener("load", ensure);
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) start(); });
  const obs = new MutationObserver(() => { if (root && root.parentNode !== document.body) ensure(); applyCopy(); });
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-locale"] });
  document.addEventListener("click", (e) => {
    if (!e.target.closest || !e.target.closest(".lang-switch")) return;
    setTimeout(applyCopy, 0);
    setTimeout(applyCopy, 120);
    setTimeout(applyCopy, 300);
  }, true);
  window.addEventListener("storage", (e) => { if (e.key === "super-zepcy-lang") applyCopy(); });
})();
