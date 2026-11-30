/* Super Zipcy — unrevealed sealed-token loop. Deterministic 8s cycle. */
(() => {
  const SIZE = 1080;
  const DURATION = 8000;
  const TAU = Math.PI * 2;
  const SEAL_R = 282;
  const SEAL_BOX = 210;

  const INK = "#0c0a09";
  const INK_SOFT = "#120e0d";
  const IVORY = "#f4eee4";
  const IVORY_SOFT = "#e8dfd2";
  const PARCHMENT = "#9a8b7c";
  const CHAMPAGNE = "#e7c89a";
  const GOLD = "#c9a875";

  const canvas = document.getElementById("unrevealed");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });

  const reduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !new URLSearchParams(location.search).has("export");

  const isExport = new URLSearchParams(location.search).has("export");
  if (isExport) document.body.classList.add("is-export");

  const state = {
    ready: false,
    veil: null,
    noise: null,
    particles: [],
    start: 0,
    raf: 0,
    frozen: reduced,
  };

  function mulberry32(seed) {
    return function () {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeNoise() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const g = c.getContext("2d");
    const img = g.createImageData(256, 256);
    const rnd = mulberry32(0x5ea1ed);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 128 + (rnd() - 0.5) * 90;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 28;
    }
    g.putImageData(img, 0, 0);
    return c;
  }

  function makeParticles() {
    const rnd = mulberry32(0x21e3c7);
    const list = [];
    for (let i = 0; i < 72; i++) {
      list.push({
        x: 0.18 + rnd() * 0.64,
        y: 0.18 + rnd() * 0.64,
        ax: 0.012 + rnd() * 0.04,
        ay: 0.01 + rnd() * 0.035,
        px: rnd(),
        py: rnd(),
        freq: 1 + Math.floor(rnd() * 2),
        r: 0.6 + rnd() * 1.7,
        gold: rnd() > 0.35,
        a: 0.12 + rnd() * 0.38,
      });
    }
    return list;
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("failed to load " + src));
      img.src = src;
    });
  }

  async function loadFonts() {
    try {
      await Promise.all([
        document.fonts.load('500 120px "Cormorant Garamond"'),
        document.fonts.load('italic 500 64px "Cormorant Garamond"'),
        document.fonts.load('500 28px "Cormorant Garamond"'),
        document.fonts.load('500 24px "Source Serif 4"'),
        document.fonts.ready,
      ]);
    } catch (err) {
      /* still draw with fallbacks */
    }
  }

  function tracked(ctx, text, x, y, tracking) {
    const chars = Array.from(text);
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const total = widths.reduce((a, b) => a + b, 0) + tracking * Math.max(0, chars.length - 1);
    let cx = x - total / 2;
    for (let i = 0; i < chars.length; i++) {
      ctx.fillText(chars[i], cx, y);
      cx += widths[i] + tracking;
    }
    return total;
  }

  function strokeTracked(ctx, text, x, y, tracking) {
    const chars = Array.from(text);
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const total = widths.reduce((a, b) => a + b, 0) + tracking * Math.max(0, chars.length - 1);
    let cx = x - total / 2;
    for (let i = 0; i < chars.length; i++) {
      ctx.strokeText(chars[i], cx, y);
      cx += widths[i] + tracking;
    }
  }

  function cardRect() {
    const margin = 80;
    return { x: margin, y: margin, w: SIZE - margin * 2, h: SIZE - margin * 2 };
  }

  function breath(t) {
    return 0.5 + 0.5 * Math.sin(TAU * t);
  }

  function breath2(t) {
    return 0.5 + 0.5 * Math.sin(TAU * t * 2);
  }

  function drawBackground(ctx, t) {
    ctx.fillStyle = INK;
    ctx.fillRect(0, 0, SIZE, SIZE);

    const pulse = 0.07 + breath(t) * 0.045;
    const g = ctx.createRadialGradient(SIZE * 0.5, SIZE * 0.46, 40, SIZE * 0.5, SIZE * 0.5, SIZE * 0.62);
    g.addColorStop(0, `rgba(231, 200, 154, ${pulse})`);
    g.addColorStop(0.42, `rgba(80, 50, 42, ${0.1 + breath2(t) * 0.04})`);
    g.addColorStop(1, "rgba(12, 10, 9, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, SIZE, SIZE);

    const g2 = ctx.createRadialGradient(SIZE * 0.5, SIZE * 1.05, 20, SIZE * 0.5, SIZE * 0.7, SIZE * 0.8);
    g2.addColorStop(0, "rgba(18, 14, 13, 0.9)");
    g2.addColorStop(1, "rgba(12, 10, 9, 0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, SIZE, SIZE);
  }

  function drawCardShadow(ctx, x, y, w, h) {
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.72)";
    ctx.shadowBlur = 70;
    ctx.shadowOffsetY = 28;
    ctx.fillStyle = "rgba(8, 6, 5, 0.95)";
    ctx.fillRect(x, y, w, h);
    ctx.restore();
  }

  function clipCard(ctx, x, y, w, h) {
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
  }

  function drawVeilField(ctx, t, x, y, w, h) {
    const b = 0.72 + breath(t) * 0.28;
    const dx = Math.sin(TAU * t) * 22;
    const dy = Math.cos(TAU * t) * 16;

    ctx.save();
    clipCard(ctx, x, y, w, h);

    ctx.fillStyle = INK_SOFT;
    ctx.fillRect(x, y, w, h);

    if (state.veil) {
      const scale = 1.18;
      const tw = w * scale;
      const th = h * scale;
      ctx.globalAlpha = 0.55 + breath(t) * 0.12;
      ctx.drawImage(state.veil, x + (w - tw) / 2 + dx, y + (h - th) / 2 + dy, tw, th);
      ctx.globalAlpha = 1;
    }

    // Living color blooms — warm blush and a cooler shadow, never a figure.
    const cx = x + w * (0.46 + Math.sin(TAU * t) * 0.03);
    const cy = y + h * (0.42 + Math.cos(TAU * t) * 0.025);
    const r = Math.max(w, h) * (0.42 + breath(t) * 0.05);

    ctx.globalCompositeOperation = "screen";
    const warm = ctx.createRadialGradient(cx, cy, 10, cx, cy, r);
    warm.addColorStop(0, `rgba(210, 150, 132, ${0.26 * b})`);
    warm.addColorStop(0.35, `rgba(231, 200, 154, ${0.18 * b})`);
    warm.addColorStop(1, "rgba(231, 200, 154, 0)");
    ctx.fillStyle = warm;
    ctx.fillRect(x, y, w, h);

    const cx2 = x + w * (0.62 + Math.cos(TAU * t) * 0.03);
    const cy2 = y + h * (0.58 + Math.sin(TAU * t) * 0.02);
    const cool = ctx.createRadialGradient(cx2, cy2, 8, cx2, cy2, r * 1.05);
    cool.addColorStop(0, `rgba(90, 110, 150, ${0.12 * b})`);
    cool.addColorStop(1, "rgba(40, 50, 80, 0)");
    ctx.fillStyle = cool;
    ctx.fillRect(x, y, w, h);
    ctx.globalCompositeOperation = "source-over";

    drawSilk(ctx, t, x, y, w, h);

    // Recessed inner vignette
    const vig = ctx.createRadialGradient(x + w / 2, y + h * 0.46, w * 0.18, x + w / 2, y + h / 2, w * 0.72);
    vig.addColorStop(0, "rgba(12, 10, 9, 0)");
    vig.addColorStop(0.62, "rgba(12, 10, 9, 0.12)");
    vig.addColorStop(1, "rgba(8, 6, 5, 0.62)");
    ctx.fillStyle = vig;
    ctx.fillRect(x, y, w, h);

    ctx.restore();
  }

  function ensureSilk() {
    if (state.silk) return state.silk;
    const c = document.createElement("canvas");
    c.width = SIZE;
    c.height = SIZE;
    state.silk = c;
    return c;
  }

  function drawSilk(ctx, t, x, y, w, h) {
    const silk = ensureSilk();
    const s = silk.getContext("2d");
    s.clearRect(0, 0, SIZE, SIZE);
    s.save();
    s.beginPath();
    s.rect(x, y, w, h);
    s.clip();
    s.filter = "blur(16px)";

    const folds = 4;
    for (let i = 0; i < folds; i++) {
      const phase = t + i * 0.19;
      const wobble = Math.sin(TAU * phase) * 36;
      const mid = x + w * (0.18 + i * 0.2) + wobble;
      const a = 0.07 + 0.05 * (0.5 + 0.5 * Math.sin(TAU * (t + i * 0.2)));
      const band = s.createLinearGradient(mid - 90, 0, mid + 90, 0);
      band.addColorStop(0, "rgba(244, 238, 228, 0)");
      band.addColorStop(0.5, `rgba(244, 238, 228, ${a})`);
      band.addColorStop(1, "rgba(244, 238, 228, 0)");
      s.fillStyle = band;

      s.beginPath();
      const steps = 20;
      for (let step = 0; step <= steps; step++) {
        const yy = y + (h * step) / steps;
        const xx =
          mid +
          Math.sin((step / steps) * TAU + TAU * t + i) * 22 +
          Math.sin((step / steps) * TAU * 2 + TAU * t * 2) * 8;
        if (step === 0) s.moveTo(xx, yy);
        else s.lineTo(xx, yy);
      }
      for (let step = steps; step >= 0; step--) {
        const yy = y + (h * step) / steps;
        const xx =
          mid +
          70 +
          Math.sin((step / steps) * TAU + TAU * t + i) * 22 +
          Math.sin((step / steps) * TAU * 2 + TAU * t * 2) * 8;
        s.lineTo(xx, yy);
      }
      s.closePath();
      s.fill();
    }
    s.restore();

    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.globalAlpha = 0.85;
    ctx.drawImage(silk, 0, 0);
    ctx.globalAlpha = 0.1 + breath(t) * 0.05;
    const shroud = ctx.createLinearGradient(x, y, x + w, y + h);
    shroud.addColorStop(0, "rgba(232, 223, 210, 0.0)");
    shroud.addColorStop(0.4, "rgba(232, 223, 210, 0.2)");
    shroud.addColorStop(0.62, "rgba(231, 200, 154, 0.1)");
    shroud.addColorStop(1, "rgba(12, 10, 9, 0.0)");
    ctx.fillStyle = shroud;
    ctx.fillRect(x, y, w, h);
    ctx.restore();
  }

  function drawFrame(ctx, t, x, y, w, h) {
    const inset = 18;
    const ix = x + inset;
    const iy = y + inset;
    const iw = w - inset * 2;
    const ih = h - inset * 2;

    ctx.save();
    ctx.strokeStyle = "rgba(201, 168, 117, 0.78)";
    ctx.lineWidth = 1.15;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);

    ctx.strokeStyle = "rgba(231, 200, 154, 0.42)";
    ctx.lineWidth = 0.7;
    ctx.strokeRect(x + 4.5, y + 4.5, w - 9, h - 9);

    ctx.strokeStyle = "rgba(201, 168, 117, 0.7)";
    ctx.lineWidth = 1.05;
    ctx.strokeRect(ix + 0.5, iy + 0.5, iw - 1, ih - 1);

    // Corner ticks, like a museum plate
    ctx.strokeStyle = "rgba(231, 200, 154, 0.85)";
    ctx.lineWidth = 1.6;
    const tick = 28;
    const pad = 14;
    const corners = [
      [ix + pad, iy + pad, 1, 1],
      [ix + iw - pad, iy + pad, -1, 1],
      [ix + pad, iy + ih - pad, 1, -1],
      [ix + iw - pad, iy + ih - pad, -1, -1],
    ];
    ctx.beginPath();
    for (const [cx, cy, sx, sy] of corners) {
      ctx.moveTo(cx, cy + sy * tick);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + sx * tick, cy);
    }
    ctx.stroke();

    // Traveling specular along the outer frame
    const peri = 2 * (w + h);
    ctx.shadowColor = "rgba(231, 200, 154, 0.85)";
    ctx.shadowBlur = 10;
    ctx.strokeStyle = "rgba(244, 238, 228, 0.7)";
    ctx.lineWidth = 1.35;
    ctx.setLineDash([peri * 0.07, peri * 0.93]);
    ctx.lineDashOffset = -t * peri;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.restore();
  }

  function strokeCircle(ctx, cx, cy, r) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, TAU);
    ctx.stroke();
  }

  function drawPetal(ctx, cx, cy, angle, inner, outer, width) {
    const tipX = cx + Math.cos(angle) * outer;
    const tipY = cy + Math.sin(angle) * outer;
    const baseX = cx + Math.cos(angle) * inner;
    const baseY = cy + Math.sin(angle) * inner;
    const mid = (inner + outer) * 0.52;
    const lx = cx + Math.cos(angle - width) * mid;
    const ly = cy + Math.sin(angle - width) * mid;
    const rx = cx + Math.cos(angle + width) * mid;
    const ry = cy + Math.sin(angle + width) * mid;
    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.quadraticCurveTo(lx, ly, tipX, tipY);
    ctx.quadraticCurveTo(rx, ry, baseX, baseY);
    ctx.closePath();
  }

  function drawMonogram(ctx, t, cx, cy) {
    // Sealed signet: a warm circular plate with a bezel and an
    // engraved rosette in the core — no letter monogram.
    const box = SEAL_BOX;
    const R = SEAL_R;
    const glow = 0.42 + breath(t) * 0.48;

    ctx.save();

    const core = ctx.createRadialGradient(cx, cy, 16, cx, cy, R * 1.75);
    core.addColorStop(0, `rgba(231, 200, 154, ${0.3 * glow})`);
    core.addColorStop(0.34, `rgba(198, 150, 145, ${0.16 * glow})`);
    core.addColorStop(0.64, `rgba(201, 168, 117, ${0.08 * glow})`);
    core.addColorStop(1, "rgba(231, 200, 154, 0)");
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.75, 0, TAU);
    ctx.fill();

    // Physical seal body — a darkened champagne plate, not a hollow ring
    const disc = ctx.createRadialGradient(cx - 8, cy - 14, 8, cx, cy, R);
    disc.addColorStop(0, "rgba(72, 54, 44, 0.9)");
    disc.addColorStop(0.28, "rgba(48, 36, 30, 0.92)");
    disc.addColorStop(0.7, "rgba(28, 21, 18, 0.9)");
    disc.addColorStop(1, "rgba(16, 12, 11, 0.55)");
    ctx.fillStyle = disc;
    ctx.beginPath();
    ctx.arc(cx, cy, R - 1, 0, TAU);
    ctx.fill();

    // Soft engraved wash in the annulus around the square
    const wash = ctx.createRadialGradient(cx, cy, box * 0.42, cx, cy, R - 8);
    wash.addColorStop(0, "rgba(18, 14, 12, 0)");
    wash.addColorStop(0.45, `rgba(231, 200, 154, ${0.05 + 0.03 * glow})`);
    wash.addColorStop(1, `rgba(201, 168, 117, ${0.08 + 0.04 * glow})`);
    ctx.fillStyle = wash;
    ctx.beginPath();
    ctx.arc(cx, cy, R - 2, 0, TAU);
    ctx.fill();

    ctx.shadowColor = `rgba(231, 200, 154, ${0.62 * glow})`;
    ctx.shadowBlur = 18 + breath(t) * 10;
    ctx.strokeStyle = `rgba(201, 168, 117, ${0.86 + glow * 0.12})`;
    ctx.lineWidth = 1.7;
    strokeCircle(ctx, cx, cy, R);

    ctx.shadowBlur = 0;
    ctx.strokeStyle = `rgba(231, 200, 154, ${0.42 + glow * 0.14})`;
    ctx.lineWidth = 0.9;
    strokeCircle(ctx, cx, cy, R - 16);

    // Quiet inner bezel just outside the square
    ctx.strokeStyle = `rgba(201, 168, 117, ${0.4 + glow * 0.12})`;
    ctx.lineWidth = 0.9;
    strokeCircle(ctx, cx, cy, SEAL_BOX * 0.5 + 28);

    // Short hallmark ticks on the bezel only — not a crosshair
    ctx.strokeStyle = `rgba(231, 200, 154, ${0.82 + glow * 0.12})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * TAU) / 4 - Math.PI / 2;
      ctx.moveTo(cx + Math.cos(a) * (R - 20), cy + Math.sin(a) * (R - 20));
      ctx.lineTo(cx + Math.cos(a) * (R - 4), cy + Math.sin(a) * (R - 4));
    }
    ctx.stroke();

    // Four tiny diagonal studs, like a pressed-seal setting
    ctx.fillStyle = `rgba(231, 200, 154, ${0.55 + glow * 0.2})`;
    for (let i = 0; i < 4; i++) {
      const a = (i * TAU) / 4 + Math.PI / 4;
      const rr = (SEAL_BOX * 0.5 + 28 + (R - 16)) / 2;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 2.4, 0, TAU);
      ctx.fill();
    }

    const peri = TAU * R;
    ctx.shadowColor = "rgba(231, 200, 154, 0.8)";
    ctx.shadowBlur = 8;
    ctx.strokeStyle = "rgba(244, 238, 228, 0.68)";
    ctx.lineWidth = 1.3;
    ctx.setLineDash([peri * 0.08, peri * 0.92]);
    ctx.lineDashOffset = -t * peri;
    strokeCircle(ctx, cx, cy, R);
    ctx.setLineDash([]);
    ctx.shadowBlur = 0;

    // Engraved rosette pressed into the core of the signet
    const wellR = SEAL_BOX * 0.5 + 24;
    const well = ctx.createRadialGradient(cx, cy, 8, cx, cy, wellR);
    well.addColorStop(0, "rgba(28, 21, 18, 0.35)");
    well.addColorStop(1, "rgba(12, 10, 9, 0.45)");
    ctx.fillStyle = well;
    ctx.beginPath();
    ctx.arc(cx, cy, wellR, 0, TAU);
    ctx.fill();

    const outerPetal = wellR - 6;
    const innerPetal = 28;
    ctx.shadowColor = `rgba(231, 200, 154, ${0.45 * glow})`;
    ctx.shadowBlur = 16 + breath(t) * 8;
    for (let i = 0; i < 8; i++) {
      const a = (i * TAU) / 8 - Math.PI / 2;
      drawPetal(ctx, cx, cy, a, innerPetal, outerPetal, 0.3);
      ctx.fillStyle = `rgba(231, 200, 154, ${0.14 + 0.06 * glow})`;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = `rgba(231, 200, 154, ${0.8 + glow * 0.14})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }

    // Secondary foils, set in the gaps
    for (let i = 0; i < 8; i++) {
      const a = (i * TAU) / 8 - Math.PI / 2 + Math.PI / 8;
      drawPetal(ctx, cx, cy, a, 24, outerPetal * 0.72, 0.18);
      ctx.fillStyle = `rgba(201, 168, 117, ${0.09 + 0.04 * glow})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(201, 168, 117, ${0.5 + glow * 0.12})`;
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }

    ctx.strokeStyle = `rgba(201, 168, 117, ${0.55 + glow * 0.12})`;
    ctx.lineWidth = 0.8;
    strokeCircle(ctx, cx, cy, 36);
    ctx.strokeStyle = `rgba(231, 200, 154, ${0.4 + glow * 0.12})`;
    ctx.lineWidth = 0.6;
    strokeCircle(ctx, cx, cy, 26);

    // Central boss: ringed disc with a four-lozenge star, not a letter
    const boss = ctx.createRadialGradient(cx - 3, cy - 4, 2, cx, cy, 22);
    boss.addColorStop(0, `rgba(244, 238, 228, ${0.22 + 0.1 * glow})`);
    boss.addColorStop(0.55, `rgba(231, 200, 154, ${0.16 + 0.08 * glow})`);
    boss.addColorStop(1, "rgba(28, 21, 18, 0.2)");
    ctx.fillStyle = boss;
    ctx.beginPath();
    ctx.arc(cx, cy, 22, 0, TAU);
    ctx.fill();

    ctx.shadowColor = `rgba(231, 200, 154, ${0.55 * glow})`;
    ctx.shadowBlur = 12 + breath(t) * 8;
    ctx.strokeStyle = `rgba(231, 200, 154, ${0.88 + glow * 0.1})`;
    ctx.lineWidth = 1.15;
    strokeCircle(ctx, cx, cy, 22);
    ctx.shadowBlur = 0;

    ctx.fillStyle = `rgba(244, 238, 228, ${0.88 + 0.1 * glow})`;
    ctx.strokeStyle = `rgba(231, 200, 154, ${0.7 + glow * 0.15})`;
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * TAU) / 8 - Math.PI / 2;
      const r = i % 2 === 0 ? 13.5 : 6.5;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = `rgba(28, 21, 18, ${0.55})`;
    ctx.beginPath();
    ctx.arc(cx, cy, 3.2, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = `rgba(231, 200, 154, ${0.75 + glow * 0.15})`;
    ctx.lineWidth = 0.7;
    strokeCircle(ctx, cx, cy, 3.2);
    ctx.restore();
  }

  function drawType(ctx, t, cx, topY, bottomY) {
    const fade = 0.82 + breath(t) * 0.18;
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = `rgba(231, 200, 154, ${0.86 * fade})`;
    ctx.font = '500 17px "Cormorant Garamond", Georgia, serif';
    tracked(ctx, "ZIPCY", cx, topY, 7.2);

    ctx.fillStyle = `rgba(231, 200, 154, ${0.9 * fade})`;
    ctx.font = '500 20px "Cormorant Garamond", Georgia, serif';
    tracked(ctx, "UNREVEALED", cx, bottomY, 7.4);

    ctx.fillStyle = `rgba(244, 238, 228, ${0.92 * fade})`;
    ctx.font = 'italic 500 38px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("Super Zipcy", cx, bottomY + 44);
    ctx.restore();
  }

  function drawParticles(ctx, t, x, y, w, h) {
    ctx.save();
    clipCard(ctx, x, y, w, h);
    for (const p of state.particles) {
      const px = x + (p.x + p.ax * Math.sin(TAU * (t * p.freq + p.px))) * w;
      const py = y + (p.y + p.ay * Math.cos(TAU * (t * p.freq + p.py))) * h;
      const a = p.a * (0.45 + 0.55 * (0.5 + 0.5 * Math.sin(TAU * (t + p.px))));
      ctx.fillStyle = p.gold
        ? `rgba(231, 200, 154, ${a})`
        : `rgba(244, 238, 228, ${a * 0.85})`;
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawGrain(ctx, t) {
    if (!state.noise) return;
    ctx.save();
    ctx.globalAlpha = 0.07;
    const ox = Math.floor(Math.sin(TAU * t) * 40);
    const oy = Math.floor(Math.cos(TAU * t) * 28);
    const pattern = ctx.createPattern(state.noise, "repeat");
    ctx.fillStyle = pattern;
    ctx.translate(ox, oy);
    ctx.fillRect(-ox, -oy, SIZE, SIZE);
    ctx.restore();
  }

  function drawOuterVignette(ctx) {
    const v = ctx.createRadialGradient(SIZE / 2, SIZE / 2, SIZE * 0.32, SIZE / 2, SIZE / 2, SIZE * 0.72);
    v.addColorStop(0, "rgba(12, 10, 9, 0)");
    v.addColorStop(1, "rgba(8, 6, 5, 0.55)");
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, SIZE, SIZE);
  }

  function render(t) {
    // t in [0, 1)
    const { x, y, w, h } = cardRect();
    drawBackground(ctx, t);
    drawCardShadow(ctx, x, y, w, h);
    drawVeilField(ctx, t, x, y, w, h);
    drawParticles(ctx, t, x, y, w, h);
    drawFrame(ctx, t, x, y, w, h);
    const cx = x + w / 2;
    const monogramY = y + h * 0.475;
    drawMonogram(ctx, t, cx, monogramY);
    drawType(ctx, t, cx, monogramY - SEAL_R - 42, monogramY + SEAL_R + 32);
    drawGrain(ctx, t);
    drawOuterVignette(ctx);
  }

  function loop(now) {
    if (!state.start) state.start = now;
    const t = ((now - state.start) % DURATION) / DURATION;
    render(t);
    if (!state.frozen) state.raf = requestAnimationFrame(loop);
  }

  function sizeCanvas() {
    if (isExport) {
      canvas.width = SIZE;
      canvas.height = SIZE;
      canvas.style.width = SIZE + "px";
      canvas.style.height = SIZE + "px";
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const px = Math.max(1, Math.round(rect.width * dpr));
    // Always render in a 1080 space, then scale the context.
    canvas.width = SIZE;
    canvas.height = SIZE;
    // CSS already sets display size; backing store stays 1080 for a stable look.
    void px;
  }

  async function init() {
    sizeCanvas();
    state.noise = makeNoise();
    state.particles = makeParticles();
    try {
      state.veil = await loadImage("veil.jpg");
    } catch (err) {
      state.veil = null;
    }
    await loadFonts();
    state.ready = true;
    render(0);
    if (!state.frozen && !isExport) {
      state.start = performance.now();
      state.raf = requestAnimationFrame(loop);
    }
  }

  const ready = init();

  window.__unrevealed = {
    duration: DURATION,
    size: SIZE,
    canvas,
    ready,
    isReady() {
      return state.ready;
    },
    render(t) {
      const u = ((t % 1) + 1) % 1;
      render(u);
    },
    toDataURL(type, quality) {
      return canvas.toDataURL(type, quality);
    },
  };
})();
