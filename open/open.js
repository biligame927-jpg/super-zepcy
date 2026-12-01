/* Official Super Zipcy artwork reveal. Separate from the number ceremony. */
(() => {
  const STORAGE_KEY = "super-zepcy-lang";
  const CONTRACT = "0x8614e3B270Dd28350Db02Db4821eD7F038eF51dD";
  const CHAIN_ID_HEX = "0x1";
  const MAX = 8888;
  const ART_MAX = 10;
  const REVEAL_AT = new Date("2026-12-01T15:30:00Z").getTime();
  const TRANSFER_TOPIC =
    "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef";
  const RPCS = [
    "https://mainnet.gateway.tenderly.co",
    "https://ethereum.publicnode.com",
    "https://cloudflare-eth.com",
    "https://rpc.ankr.com/eth",
    "https://1rpc.io/eth",
  ];

  const COPY = {
    en: {
      htmlLang: "en",
      short: "EN",
      title: "Open Artwork",
      kicker: "Artwork",
      navUnrevealed: "Unrevealed",
      navNumber: "Reveal number",
      navOpen: "Open artwork",
      lead1: "Connect the wallet that holds your Super Zipcy. The artwork that opens is the one that matches your own token number — for example, #1 opens work #1.",
      lead2: "This page opens the artwork itself. The number ceremony is on a separate page.",
      waitLead1: "The official artwork reveal is today at 15:30 UTC (11:30 p.m. Beijing time).",
      waitLead2: "When the countdown ends, connect the wallet that holds your Super Zipcy. Your artwork opens according to your own token number.",
      countLabel: "Reveals today",
      countNote: "Opens at 15:30 UTC (23:30 Beijing time) on 1 December 2026.",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
      connect: "Connect wallet",
      connected: "Connected {addr}",
      openBtn: "Open artwork",
      opening: "Opening your artwork…",
      openSecond: "Open your second artwork",
      checking: "Checking eligibility…",
      holdsOne: "This wallet holds Super Zipcy {n}.",
      holdsTwo: "This wallet holds Super Zipcy {n} and {m}.",
      noToken: "No Super Zipcy token was found in this wallet, so the artwork cannot be opened.",
      unreadId: "This wallet appears to hold Super Zipcy token(s), but the token ID could not be read.",
      notReady: "Artwork for Super Zipcy {n} is not ready to open yet.",
      needWallet: "Connect an Ethereum wallet that holds Super Zipcy.",
      wrongChain: "Please switch this wallet to Ethereum Mainnet.",
      connectFailed: "The wallet could not be connected.",
      traitsTitle: "Attributes",
      pageTitle: "Super Zipcy — Open Artwork",
    },
    ko: {
      htmlLang: "ko",
      short: "한국어",
      title: "작품 공개",
      kicker: "작품",
      navUnrevealed: "미공개",
      navNumber: "번호 공개",
      navOpen: "작품 공개",
      lead1: "Super Zipcy를 보유한 지갑을 연결하세요. 공개되는 작품은 당신의 토큰 번호와 같습니다. 예를 들어 #1은 1번 작품을 엽니다.",
      lead2: "이 페이지는 작품 자체를 공개합니다. 번호 공개 의식은 별도의 페이지에 있습니다.",
      waitLead1: "공식 작품 공개는 오늘 15:30 UTC(베이징 시간 오후 11:30)입니다.",
      waitLead2: "카운트다운이 끝나면 Super Zipcy를 보유한 지갑을 연결하세요. 작품은 당신의 토큰 번호에 따라 열립니다.",
      countLabel: "오늘 공개",
      countNote: "2026년 12월 1일 15:30 UTC(베이징 시간 23:30)에 공개됩니다.",
      hours: "시간",
      minutes: "분",
      seconds: "초",
      connect: "지갑 연결",
      connected: "연결됨 {addr}",
      openBtn: "작품 열기",
      opening: "작품을 여는 중…",
      openSecond: "두 번째 작품 열기",
      checking: "자격 확인 중…",
      holdsOne: "이 지갑은 Super Zipcy {n}을(를) 보유하고 있습니다.",
      holdsTwo: "이 지갑은 Super Zipcy {n}과(와) {m}을(를) 보유하고 있습니다.",
      noToken: "이 지갑에서 Super Zipcy 토큰을 찾을 수 없어 작품을 열 수 없습니다.",
      unreadId: "이 지갑이 Super Zipcy를 보유한 것으로 보이지만, 토큰 번호를 읽지 못했습니다.",
      notReady: "Super Zipcy {n}의 작품은 아직 공개할 수 없습니다.",
      needWallet: "Super Zipcy를 보유한 이더리움 지갑을 연결하세요.",
      wrongChain: "지갑을 이더리움 메인넷으로 전환해 주세요.",
      connectFailed: "지갑을 연결할 수 없습니다.",
      traitsTitle: "속성",
      pageTitle: "Super Zipcy — 작품 공개",
    },
    "zh-TW": {
      htmlLang: "zh-Hant",
      short: "繁體中文",
      title: "開圖",
      kicker: "作品",
      navUnrevealed: "尚未開圖",
      navNumber: "揭曉編號",
      navOpen: "開圖",
      lead1: "請連接持有 Super Zipcy 的錢包。開啟的作品對應你自己的編號，例如 1 號就開啟 1 號作品。",
      lead2: "此頁用於開啟作品本身。揭曉編號的儀式在另一頁。",
      waitLead1: "官方開圖將於今日 15:30 UTC（北京時間晚上 11:30）揭曉。",
      waitLead2: "倒計時結束後，請連接持有 Super Zipcy 的錢包。作品將依你自己的編號開啟。",
      countLabel: "今日揭曉",
      countNote: "2026年12月1日 15:30 UTC（北京時間晚上 11:30）開放開圖。",
      hours: "時",
      minutes: "分",
      seconds: "秒",
      connect: "連接錢包",
      connected: "已連接 {addr}",
      openBtn: "開圖",
      opening: "正在開圖…",
      openSecond: "開啟第二件作品",
      checking: "正在確認資格…",
      holdsOne: "此錢包持有 Super Zipcy {n}。",
      holdsTwo: "此錢包持有 Super Zipcy {n} 與 {m}。",
      noToken: "此錢包未持有 Super Zipcy，無法開圖。",
      unreadId: "此錢包似乎持有 Super Zipcy，但無法讀取編號。",
      notReady: "Super Zipcy {n} 的作品尚未準備好開圖。",
      needWallet: "請連接持有 Super Zipcy 的以太坊錢包。",
      wrongChain: "請將錢包切換至以太坊主網。",
      connectFailed: "錢包無法連接。",
      traitsTitle: "屬性",
      pageTitle: "Super Zipcy — 開圖",
    },
  };

  const state = {
    locale: "en",
    account: null,
    chainOk: false,
    ids: null,
    lookupError: false,
    checking: false,
    opening: false,
    opened: new Set(),
    works: {},
    live: false,
  };
  const els = {};
  let fxRaf = 0;

  function t() {
    return COPY[state.locale] || COPY.en;
  }
  function fmt(s, map) {
    return s.replace(/\{(\w+)\}/g, (_, k) => (map[k] != null ? map[k] : ""));
  }
  function pad(n) {
    return "#" + String(n).padStart(4, "0");
  }
  function shortAddr(a) {
    return a.slice(0, 6) + "…" + a.slice(-4);
  }
  function nextTarget() {
    if (!state.ids) return null;
    return state.ids.find((id) => !state.opened.has(id)) || null;
  }

  function detectLocale() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (COPY[saved]) return saved;
    } catch (_) {}
    const langs = navigator.languages || [navigator.language || "en"];
    for (const lang of langs) {
      const l = String(lang).toLowerCase();
      if (l.startsWith("ko")) return "ko";
      if (l.startsWith("zh")) return "zh-TW";
    }
    return "en";
  }

  function setLocale(next) {
    state.locale = COPY[next] ? next : "en";
    try {
      localStorage.setItem(STORAGE_KEY, state.locale);
    } catch (_) {}
    const c = t();
    document.documentElement.lang = c.htmlLang;
    document.title = c.pageTitle;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (c[key]) node.textContent = c[key];
    });
    const sum = document.querySelector(".lang-switch summary");
    if (sum) sum.textContent = c.short;
    document.querySelectorAll(".lang-switch-panel button").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === state.locale);
    });
    paintLeads();
    paintWalletLine();
    updateOpenButton();
    if (state.opened.size) {
      const last = [...state.opened].pop();
      if (last) fillDossier(last);
    }
  }

  function isRevealOpen() {
    return Date.now() >= REVEAL_AT;
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function paintLeads() {
    const c = t();
    const lead1 = document.querySelector("[data-i18n='lead1']");
    const lead2 = document.querySelector("[data-i18n='lead2']");
    if (lead1) lead1.textContent = state.live ? c.lead1 : c.waitLead1;
    if (lead2) lead2.textContent = state.live ? c.lead2 : c.waitLead2;
  }

  function paintCountdown() {
    const ms = Math.max(0, REVEAL_AT - Date.now());
    const total = Math.floor(ms / 1000);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (els.cdH) els.cdH.textContent = pad2(h);
    if (els.cdM) els.cdM.textContent = pad2(m);
    if (els.cdS) els.cdS.textContent = pad2(s);
  }

  function setRevealState(live) {
    const wasLive = state.live;
    state.live = !!live;
    if (els.section) {
      els.section.classList.toggle("is-waiting", !state.live);
      els.section.classList.toggle("is-live", state.live);
    }
    if (els.countdown) els.countdown.hidden = state.live;
    paintLeads();
    if (!state.live) paintCountdown();
    paintWalletLine();
    updateOpenButton();
    if (state.live && !wasLive && els.section) {
      els.section.scrollIntoView({ block: "start" });
    }
  }

  function tickCountdown() {
    if (isRevealOpen()) {
      if (!state.live) setRevealState(true);
      return;
    }
    if (state.live) setRevealState(false);
    paintCountdown();
  }

  function paintWalletLine() {
    const c = t();
    const line = els.walletLine;
    if (!line) return;
    line.hidden = false;
    if (state.checking) {
      line.textContent = c.checking;
      return;
    }
    if (!state.account) {
      line.textContent = c.needWallet;
      return;
    }
    if (!state.chainOk) {
      line.textContent = c.wrongChain;
      return;
    }
    const prefix = fmt(c.connected, { addr: shortAddr(state.account) });
    let detail = "";
    if (state.lookupError) detail = c.unreadId;
    else if (state.ids && state.ids.length === 0) detail = c.noToken;
    else if (state.ids && state.ids.length === 1) detail = fmt(c.holdsOne, { n: pad(state.ids[0]) });
    else if (state.ids && state.ids.length > 1) detail = fmt(c.holdsTwo, { n: pad(state.ids[0]), m: pad(state.ids[1]) });
    line.textContent = detail ? prefix + " — " + detail : prefix;
  }

  function updateOpenButton() {
    const btn = els.btnOpen;
    if (!btn) return;
    const c = t();
    const target = nextTarget();
    let label = state.opened.size ? c.openSecond : c.openBtn;
    let enabled = false;
    if (state.opening) {
      label = c.opening;
    } else if (state.live && state.account && state.chainOk && target) {
      enabled = true;
      if (state.opened.size) label = c.openSecond;
    }
    btn.textContent = label;
    btn.disabled = !enabled;
    btn.classList.toggle("btn-gold", enabled);
    btn.classList.toggle("btn-disabled", !enabled);
    if (!c.openBtn) return;
  }

  async function rpc(method, params) {
    let last;
    for (const url of RPCS) {
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
        });
        const json = await res.json();
        if (json.error) {
          last = json.error;
          continue;
        }
        return json.result;
      } catch (err) {
        last = err;
      }
    }
    throw last || new Error("rpc failed");
  }

  function encodeAddr(addr) {
    return "0x" + addr.slice(2).toLowerCase().padStart(64, "0");
  }
  async function ethCall(data) {
    const result = await rpc("eth_call", [{ to: CONTRACT, data }, "latest"]);
    return BigInt(result);
  }
  async function balanceOf(owner) {
    const data = "0x70a08231" + encodeAddr(owner).slice(2);
    return Number(await ethCall(data));
  }
  async function ownerOf(id) {
    try {
      const raw = await rpc("eth_call", [
        { to: CONTRACT, data: "0x6352211e" + BigInt(id).toString(16).padStart(64, "0") },
        "latest",
      ]);
      if (!raw || raw === "0x") return null;
      return "0x" + raw.slice(-40);
    } catch (_) {
      return null;
    }
  }
  async function totalSupply() {
    const raw = await rpc("eth_call", [{ to: CONTRACT, data: "0x18160ddd" }, "latest"]);
    return Number(BigInt(raw));
  }

  async function tokensOf(owner) {
    const bal = await balanceOf(owner);
    if (bal === 0) return [];
    const latestHex = await rpc("eth_blockNumber", []);
    const latest = parseInt(latestHex, 16);
    const fromBlock = "0x" + Math.max(0, latest - 250000).toString(16);
    const topicTo = encodeAddr(owner);
    let logs = [];
    try {
      logs = await rpc("eth_getLogs", [
        { address: CONTRACT, fromBlock, toBlock: "latest", topics: [TRANSFER_TOPIC, null, topicTo] },
      ]);
    } catch (_) {
      const span = 40000;
      for (let end = latest; end > latest - 250000; end -= span) {
        const start = Math.max(0, end - span + 1);
        try {
          const part = await rpc("eth_getLogs", [
            {
              address: CONTRACT,
              fromBlock: "0x" + start.toString(16),
              toBlock: "0x" + end.toString(16),
              topics: [TRANSFER_TOPIC, null, topicTo],
            },
          ]);
          logs = logs.concat(part || []);
        } catch (_) {}
      }
    }
    const ids = new Set();
    for (const log of logs || []) {
      const topic = log.topics && log.topics[3];
      if (!topic) continue;
      const id = Number(BigInt(topic));
      if (id >= 1 && id <= MAX) ids.add(id);
    }
    const owned = [];
    for (const id of ids) {
      const current = await ownerOf(id);
      if (current && current.toLowerCase() === owner.toLowerCase()) owned.push(id);
    }
    if (owned.length === 0 && bal > 0) {
      try {
        const supply = await totalSupply();
        if (supply > 0 && supply <= 128) {
          for (let id = 1; id <= supply; id++) {
            const current = await ownerOf(id);
            if (current && current.toLowerCase() === owner.toLowerCase()) owned.push(id);
          }
        }
      } catch (_) {}
    }
    owned.sort((a, b) => a - b);
    const unique = [...new Set(owned)];
    if (unique.length === 0 && bal > 0) {
      const err = new Error("unread");
      err.unread = true;
      throw err;
    }
    return unique.slice(0, 2);
  }

  async function refreshTokens() {
    state.ids = null;
    state.lookupError = false;
    if (!state.account || !state.chainOk) {
      paintWalletLine();
      updateOpenButton();
      return;
    }
    try {
      state.ids = await tokensOf(state.account);
    } catch (_) {
      state.ids = [];
      state.lookupError = true;
    }
    paintWalletLine();
    updateOpenButton();
  }

  function getEthereum() {
    return window.ethereum;
  }

  async function connect() {
    if (!isRevealOpen()) return;
    const c = t();
    const eth = getEthereum();
    if (!eth) {
      els.walletLine.hidden = false;
      els.walletLine.textContent = c.connectFailed + " " + c.needWallet;
      updateOpenButton();
      return;
    }
    try {
      const acc = await eth.request({ method: "eth_requestAccounts" });
      state.account = acc && acc[0] ? acc[0] : null;
      const chain = await eth.request({ method: "eth_chainId" });
      state.chainOk = String(chain).toLowerCase() === CHAIN_ID_HEX;
      if (state.account && !state.chainOk) {
        try {
          await eth.request({ method: "wallet_switchEthereumChain", params: [{ chainId: CHAIN_ID_HEX }] });
          const again = await eth.request({ method: "eth_chainId" });
          state.chainOk = String(again).toLowerCase() === CHAIN_ID_HEX;
        } catch (_) {}
      }
      els.btnConnect.textContent = state.account ? fmt(c.connected, { addr: shortAddr(state.account) }) : c.connect;
      state.checking = true;
      paintWalletLine();
      updateOpenButton();
      await refreshTokens();
      state.checking = false;
      paintWalletLine();
      updateOpenButton();
    } catch (_) {
      state.checking = false;
      els.walletLine.hidden = false;
      els.walletLine.textContent = c.connectFailed;
      updateOpenButton();
    }
  }

  function resetAccount(account) {
    state.account = account || null;
    state.ids = null;
    state.lookupError = false;
    state.opening = false;
    state.opened = new Set();
    hideWork();
  }

  function artworkUrl(n) {
    const id = Number(n);
    if (!Number.isInteger(id) || id < 1 || id > ART_MAX) return null;
    return "art/" + id + ".jpg";
  }

  function hideWork() {
    els.stage.classList.remove("is-opening", "is-opened", "is-savable");
    els.work.hidden = true;
    els.work.removeAttribute("src");
    els.work.alt = "";
    els.dossier.hidden = true;
    els.status.textContent = "";
    if (els.sealed && els.sealed.paused) els.sealed.play().catch(() => {});
  }

  function fillDossier(n) {
    const c = t();
    const work = state.works[String(n)] || {};
    els.dossierNum.textContent = pad(n);
    els.dossierName.textContent = work.name || "Super Zipcy " + pad(n);
    els.dossierDesc.textContent = work.description || "";
    const body = els.traits.querySelector("tbody");
    body.innerHTML = "";
    (work.attributes || []).forEach((attr) => {
      const tr = document.createElement("tr");
      const th = document.createElement("th");
      th.scope = "row";
      th.textContent = attr.trait_type;
      const td = document.createElement("td");
      td.textContent = attr.value;
      tr.appendChild(th);
      tr.appendChild(td);
      body.appendChild(tr);
    });
    const cap = els.traits.querySelector("caption");
    if (cap) cap.textContent = c.traitsTitle;
    els.dossier.hidden = false;
  }

  function preload(n) {
    return new Promise((resolve, reject) => {
      const url = artworkUrl(n);
      if (!url) {
        reject(new Error("no art"));
        return;
      }
      const im = new Image();
      im.onload = () => resolve(url);
      im.onerror = () => reject(new Error("load"));
      im.src = url;
    });
  }

  function playEffect() {
    const canvas = els.fx;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    canvas.width = w;
    canvas.height = h;
    const cx = w / 2;
    const cy = h / 2;
    const colors = ["#e7c89a", "#f4eee4", "#c9a875", "#fff4d8", "#d4b483"];
    const parts = [];
    for (let i = 0; i < 90; i++) {
      const ang = Math.random() * Math.PI * 2;
      const speed = (1.6 + Math.random() * 4.8) * dpr;
      parts.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed - 0.6 * dpr,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.18,
        life: 1,
        decay: 0.007 + Math.random() * 0.01,
        len: (6 + Math.random() * 16) * dpr,
        thick: (1.2 + Math.random() * 2.4) * dpr,
        alpha: 0.55 + Math.random() * 0.45,
        color: colors[i % colors.length],
        kind: i % 5 === 0 ? "petal" : i % 3 === 0 ? "dot" : "ribbon",
      });
    }
    const start = performance.now();
    cancelAnimationFrame(fxRaf);
    const tick = (now) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, w, h);
      let ring = Math.min(1, elapsed / 900);
      ctx.beginPath();
      ctx.arc(cx, cy, 40 * dpr + ring * Math.max(w, h) * 0.55, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(231,200,154," + (0.55 * (1 - ring)) + ")";
      ctx.lineWidth = 3 * dpr * (1 - ring * 0.5);
      ctx.stroke();
      let alive = false;
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035 * dpr;
        p.rot += p.vr;
        p.life -= p.decay;
        if (p.life <= 0) continue;
        alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.life) * p.alpha;
        ctx.fillStyle = p.color;
        if (p.kind === "ribbon") ctx.fillRect(-p.len / 2, -p.thick / 2, p.len, p.thick);
        else if (p.kind === "petal") {
          ctx.beginPath();
          ctx.moveTo(0, -p.len / 2);
          ctx.quadraticCurveTo(p.thick / 2, 0, 0, p.len / 2);
          ctx.quadraticCurveTo(-p.thick / 2, 0, 0, -p.len / 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.len * 0.28, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (alive && elapsed < 2800) fxRaf = requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, w, h);
    };
    fxRaf = requestAnimationFrame(tick);
  }

  function delay(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }


  function isIOSTouch() {
    const ua = navigator.userAgent || "";
    if (/iP(hone|ad|od)/.test(ua)) return true;
    return navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  }

  function workIsOpen() {
    return !!(
      els.work &&
      !els.work.hidden &&
      els.work.src &&
      els.stage &&
      els.stage.classList.contains("is-opened") &&
      !state.opening
    );
  }

  async function saveOpenedWork() {
    if (!workIsOpen()) return;
    const src = els.work.currentSrc || els.work.src;
    const id = (src.match(/(\d+)\.jpg/) || [])[1];
    const raw = (els.work.alt || "Super Zipcy") + (id ? " " + pad(id) : "");
    const name = raw.replace(/[^\w\u4e00-\u9fff.#-]+/g, " ").trim().replace(/\s+/g, "-") + ".jpg";
    try {
      const res = await fetch(src, { cache: "force-cache" });
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    } catch (_) {}
  }

  function bindWorkSave() {
    const img = els.work;
    if (!img || img.dataset.saveBound) return;
    img.dataset.saveBound = "1";
    img.setAttribute("draggable", "true");
    let timer = null;
    let sx = 0;
    let sy = 0;
    const clear = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
    };
    img.addEventListener("pointerdown", (e) => {
      if (!workIsOpen()) return;
      // On iPhone/iPad, keep the system “Save Image” sheet. Do not intercept.
      if (e.pointerType === "touch" && isIOSTouch()) return;
      sx = e.clientX;
      sy = e.clientY;
      clear();
      timer = setTimeout(() => {
        timer = null;
        saveOpenedWork();
      }, 550);
    });
    img.addEventListener("pointermove", (e) => {
      if (!timer) return;
      if (Math.hypot(e.clientX - sx, e.clientY - sy) > 12) clear();
    });
    img.addEventListener("pointerup", clear);
    img.addEventListener("pointercancel", clear);
    img.addEventListener("lostpointercapture", clear);
  }

  async function openArtwork() {
    if (state.opening || !isRevealOpen()) return;
    const c = t();
    const target = nextTarget();
    if (!target) return;
    if (!artworkUrl(target)) {
      els.status.textContent = fmt(c.notReady, { n: pad(target) });
      return;
    }
    state.opening = true;
    updateOpenButton();
    if (els.stage.classList.contains("is-opened") || els.stage.classList.contains("is-opening")) {
      hideWork();
    }
    els.dossier.hidden = true;
    els.stage.classList.remove("is-opened");
    els.status.textContent = c.opening;
    try {
      const url = await preload(target);
      els.work.src = url;
      els.work.alt = (state.works[String(target)] || {}).name || "Super Zipcy " + pad(target);
      els.work.hidden = false;
      els.stage.classList.add("is-opening");
      playEffect();
      await delay(900);
      els.stage.classList.add("is-opened");
      els.status.textContent = "";
      await delay(700);
      fillDossier(target);
      state.opened.add(target);
      await delay(1200);
      if (els.stage.classList.contains("is-opened")) els.stage.classList.add("is-savable");
    } catch (_) {
      els.status.textContent = fmt(c.notReady, { n: pad(target) });
      els.stage.classList.remove("is-opening", "is-opened");
    }
    state.opening = false;
    updateOpenButton();
  }

  async function loadWorks() {
    try {
      const res = await fetch("works.json?v=20261201");
      if (!res.ok) return;
      state.works = await res.json();
    } catch (_) {
      state.works = {};
    }
  }

  function init() {
    els.section = document.getElementById("open");
    els.countdown = document.getElementById("countdown");
    els.cdH = document.getElementById("cd-h");
    els.cdM = document.getElementById("cd-m");
    els.cdS = document.getElementById("cd-s");
    els.walletLine = document.getElementById("wallet-line");
    els.btnConnect = document.getElementById("btn-connect");
    els.btnOpen = document.getElementById("btn-open");
    els.status = document.getElementById("status");
    els.stage = document.getElementById("stage");
    els.sealed = document.getElementById("sealed");
    els.work = document.getElementById("work");
    els.fx = document.getElementById("fx");
    els.dossier = document.getElementById("dossier");
    els.dossierNum = document.getElementById("dossier-num");
    els.dossierName = document.getElementById("dossier-name");
    els.dossierDesc = document.getElementById("dossier-desc");
    els.traits = document.getElementById("traits");

    setLocale(detectLocale());
    setRevealState(isRevealOpen());
    tickCountdown();
    setInterval(tickCountdown, 250);
    loadWorks();
    if (els.sealed) els.sealed.play().catch(() => {});

    document.querySelectorAll(".lang-switch-panel button").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLocale(btn.getAttribute("data-lang"));
        document.querySelector(".lang-switch")?.removeAttribute("open");
      });
    });
    els.btnConnect.addEventListener("click", connect);
    bindWorkSave();
    els.btnOpen.addEventListener("click", openArtwork);

    const eth = getEthereum();
    if (eth && eth.on) {
      eth.on("accountsChanged", (acc) => {
        const next = acc && acc[0] ? acc[0] : null;
        resetAccount(next);
        if (state.account) connect();
        else {
          els.btnConnect.textContent = t().connect;
          paintWalletLine();
          updateOpenButton();
        }
      });
      eth.on("chainChanged", () => {
        if (state.account) connect();
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
