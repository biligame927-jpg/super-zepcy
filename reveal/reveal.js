/* Official Super Zipcy reveal ceremony. */
(() => {
  const STORAGE_KEY = "super-zepcy-lang";
  const CONTRACT = "0x8614e3B270Dd28350Db02Db4821eD7F038eF51dD";
  const CHAIN_ID_HEX = "0x1";
  const MAX = 8888;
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
      title: "Reveal & Verification",
      kicker: "Reveal",
      navReveal: "Reveal",
      navUnrevealed: "Unrevealed",
      lead1:
        "The public sale of 8888 works is complete, at 0.6 ETH. To reveal your artwork and verify eligibility, a reveal fee of 0.1 ETH is required. This is not a second mint and not an additional purchase.",
      lead2: "On December 25, this 0.1 ETH will be returned to the same wallet together with the airdrop.",
      lead3: "When payment succeeds, your number will be revealed — one of 8888.",
      payNote:
        "Official collection of the 0.1 ETH reveal fee is not enabled yet. The Super Zepcy contract has no payable function for this fee, and no official recipient has been designated for it. This page will not send ETH or pretend that a payment went through. You can preview the opening ceremony below. If this wallet holds Super Zipcy token(s), the motion will land on your real token number(s). If a token ID cannot be read, no official number will be assigned.",
      connect: "Connect wallet",
      connected: "Connected {addr}",
      switchChain: "Switch to Ethereum Mainnet",
      payDisabled: "Pay 0.1 ETH — not yet enabled",
      preview: "Preview the opening ceremony",
      previewStatus: "Preview of the opening ceremony.",
      paidStatus: "Payment confirmed.",
      revealing: "Revealing your number…",
      yourNumber: "Your number is {n}",
      refund:
        "Your 0.1 ETH reveal fee will be returned to this wallet with the airdrop on December 25.",
      noToken:
        "No Super Zipcy token was found in this wallet, so an official number cannot be shown.",
      unreadId:
        "This wallet appears to hold Super Zipcy token(s), but the token ID could not be read. An official number will not be invented.",
      holdsOne: "This wallet holds Super Zipcy {n}. The ceremony will land on your token number.",
      holdsTwo: "This wallet holds Super Zipcy {n} and {m}. You may reveal each number once.",
      second: "Reveal your second number",
      already: "{n} has already been revealed on this device.",
      needWallet: "Connect an Ethereum wallet to look up a held token, or preview the ceremony without an official number.",
      wrongChain: "Please switch this wallet to Ethereum Mainnet.",
      connectFailed: "The wallet could not be connected.",
    },
    ko: {
      htmlLang: "ko",
      short: "한국어",
      title: "리빌 및 자격 확인",
      kicker: "리빌",
      navReveal: "리빌",
      navUnrevealed: "미공개",
      lead1:
        "8888점의 작품은 모두 민팅이 완료되었으며, 공개 판매 가격은 0.6 ETH입니다. 작품을 공개하고 보유 자격을 확인하려면 0.1 ETH의 리빌 수수료가 필요합니다. 이 수수료는 재민팅이 아니며, 추가 구매도 아닙니다.",
      lead2: "이 0.1 ETH는 12월 25일 에어드롭과 함께 원래 지갑으로 반환됩니다.",
      lead3: "지불이 완료되면 당신의 번호(1–8888 중 하나)가 공개됩니다.",
      payNote:
        "0.1 ETH 리빌 수수료의 공식 수납은 아직 활성화되지 않았습니다. Super Zepcy 계약에는 이 수수료를 받는 payable 함수가 없고, 공식 수령 주소도 지정되지 않았습니다. 이 페이지는 ETH를 전송하거나 지불이 완료된 것처럼 표시하지 않습니다. 아래에서 공개 의식을 미리 볼 수 있습니다. 이 지갑이 Super Zipcy 토큰을 보유하고 있다면, 애니메이션은 실제 토큰 번호에 멈춥니다. 토큰 ID를 읽을 수 없으면 공식 번호를 임의로 부여하지 않습니다.",
      connect: "지갑 연결",
      connected: "연결됨 {addr}",
      switchChain: "이더리움 메인넷으로 전환",
      payDisabled: "0.1 ETH 지불 — 아직 활성화되지 않음",
      preview: "공개 의식 미리보기",
      previewStatus: "공개 의식 미리보기입니다.",
      paidStatus: "지불이 확인되었습니다.",
      revealing: "번호를 공개하는 중입니다…",
      yourNumber: "당신의 번호는 {n}",
      refund: "0.1 ETH 리빌 수수료는 12월 25일 에어드롭과 함께 이 지갑으로 반환됩니다.",
      noToken: "이 지갑에서 Super Zipcy 토큰을 찾을 수 없어 공식 번호를 표시할 수 없습니다.",
      unreadId:
        "이 지갑이 Super Zipcy 토큰을 보유한 것으로 보이지만, 토큰 ID를 읽을 수 없습니다. 공식 번호를 임의로 만들지 않습니다.",
      holdsOne: "이 지갑은 Super Zipcy {n}을(를) 보유하고 있습니다. 의식은 해당 번호에 멈춥니다.",
      holdsTwo: "이 지갑은 Super Zipcy {n}과 {m}을(를) 보유하고 있습니다. 각 번호는 한 번씩 공개할 수 있습니다.",
      second: "두 번째 번호 공개",
      already: "{n}은(는) 이 기기에서 이미 공개되었습니다.",
      needWallet: "보유 토큰을 확인하려면 이더리움 지갑을 연결하세요. 공식 번호 없이 의식만 미리 볼 수도 있습니다.",
      wrongChain: "지갑을 이더리움 메인넷으로 전환해 주세요.",
      connectFailed: "지갑을 연결할 수 없습니다.",
    },
    "zh-TW": {
      htmlLang: "zh-Hant",
      short: "繁體",
      title: "開圖與資格驗證",
      kicker: "開圖",
      navReveal: "開圖",
      navUnrevealed: "尚未開圖",
      lead1:
        "8888 件作品已全部鑄造完成，公開銷售價格為 0.6 ETH。為開啟你的作品並驗證持有資格，需支付 0.1 ETH 開圖費用。此費用不是再次鑄造，也不是額外購買。",
      lead2: "這 0.1 ETH 將於 12 月 25 日與空投一併退回至原錢包。",
      lead3: "支付成功後，將揭曉你的編號（1–8888 之一）。",
      payNote:
        "0.1 ETH 開圖費用的正式收款尚未啟用。Super Zepcy 合約沒有收取此費用的 payable 函數，官方也尚未指定收款地址。本頁不會發送 ETH，也不會假裝支付已完成。你可以預覽下方的開圖儀式。若此錢包持有 Super Zipcy 代幣，動畫會落在你的真實編號上。若無法讀取代幣編號，不會編造官方編號。",
      connect: "連接錢包",
      connected: "已連接 {addr}",
      switchChain: "切換至以太坊主網",
      payDisabled: "支付 0.1 ETH — 尚未啟用",
      preview: "預覽開圖儀式",
      previewStatus: "開圖儀式預覽。",
      paidStatus: "支付已確認。",
      revealing: "正在揭曉你的編號…",
      yourNumber: "你的編號是 {n}",
      refund: "你的 0.1 ETH 開圖費用將於 12 月 25 日與空投一併退回此錢包。",
      noToken: "此錢包中未找到 Super Zipcy 代幣，因此無法顯示官方編號。",
      unreadId: "此錢包似乎持有 Super Zipcy 代幣，但無法讀取代幣編號。不會編造官方編號。",
      holdsOne: "此錢包持有 Super Zipcy {n}。儀式將落在你的代幣編號上。",
      holdsTwo: "此錢包持有 Super Zipcy {n} 與 {m}。每個編號可揭曉一次。",
      second: "揭曉你的第二個編號",
      already: "{n} 已在此裝置上揭曉。",
      needWallet: "請連接以太坊錢包以查詢持有的代幣，或先預覽不含官方編號的儀式。",
      wrongChain: "請將錢包切換至以太坊主網。",
      connectFailed: "無法連接錢包。",
    },
  };

  const state = {
    locale: "en",
    account: null,
    chainOk: false,
    ids: null, // null = not looked up, [] = none, [n,…] = real ids
    lookupError: false,
    revealed: new Set(),
    running: false,
    paid: false,
  };

  const els = {};


  function decorateNums(text) {
    return text
      .replace(/0\.1 ETH/g, '<span class="num">0.1 ETH</span>')
      .replace(/0\.6 ETH/g, '<span class="num">0.6 ETH</span>')
      .replace(/8888/g, '<span class="num">8888</span>')
      .replace(/December 25/g, '<span class="num">December 25</span>')
      .replace(/12월 25일/g, '<span class="num">12월 25일</span>')
      .replace(/12 月 25 日/g, '<span class="num">12 月 25 日</span>');
  }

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
    document.title = "Super Zipcy — " + c.title;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (!c[key]) return;
      if (key.startsWith("lead")) node.innerHTML = decorateNums(c[key]);
      else node.textContent = c[key];
    });
    const sum = document.querySelector(".lang-switch summary");
    if (sum) sum.textContent = c.short;
    document.querySelectorAll(".lang-switch-panel button").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === state.locale);
    });
    paintWalletLine();
  }

  function paintWalletLine() {
    const line = els.walletLine;
    if (!line) return;
    const c = t();
    if (!state.account) {
      line.hidden = false;
      line.textContent = c.needWallet;
      return;
    }
    if (!state.chainOk) {
      line.hidden = false;
      line.textContent = c.wrongChain;
      return;
    }
    line.hidden = false;
    const prefix = fmt(c.connected, { addr: shortAddr(state.account) });
    if (state.ids == null) {
      line.textContent = prefix;
      return;
    }
    if (state.lookupError && (!state.ids || state.ids.length === 0)) {
      line.textContent = prefix + " — " + c.unreadId;
      return;
    }
    if (state.ids.length === 0) line.textContent = prefix + " — " + c.noToken;
    else if (state.ids.length === 1)
      line.textContent = prefix + " — " + fmt(c.holdsOne, { n: pad(state.ids[0]) });
    else
      line.textContent =
        prefix + " — " + fmt(c.holdsTwo, { n: pad(state.ids[0]), m: pad(state.ids[1]) });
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
  function sel(sig) {
    // precomputed keccak selectors
    return {
      balanceOf: "0x70a08231",
      ownerOf: "0x6352211e",
    }[sig];
  }
  async function ethCall(data) {
    const result = await rpc("eth_call", [{ to: CONTRACT, data }, "latest"]);
    return BigInt(result);
  }
  async function balanceOf(owner) {
    const data = sel("balanceOf") + encodeAddr(owner).slice(2);
    return Number(await ethCall(data));
  }
  async function ownerOf(id) {
    const data = sel("ownerOf") + BigInt(id).toString(16).padStart(64, "0");
    try {
      const raw = await rpc("eth_call", [{ to: CONTRACT, data: "0x6352211e" + BigInt(id).toString(16).padStart(64, "0") }, "latest"]);
      if (!raw || raw === "0x") return null;
      return "0x" + raw.slice(-40);
    } catch (_) {
      return null;
    }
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
      // try smaller windows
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
    owned.sort((a, b) => a - b);
    if (owned.length === 0 && bal > 0) {
      const err = new Error("unread");
      err.unread = true;
      err.balance = bal;
      throw err;
    }
    return owned.slice(0, 2);
  }

  async function refreshTokens() {
    state.ids = null;
    state.lookupError = false;
    if (!state.account || !state.chainOk) {
      paintWalletLine();
      return;
    }
    try {
      state.ids = await tokensOf(state.account);
    } catch (err) {
      state.ids = [];
      state.lookupError = true;
    }
    paintWalletLine();
  }

  function getEthereum() {
    return window.ethereum;
  }

  async function connect() {
    const c = t();
    const eth = getEthereum();
    if (!eth) {
      els.walletLine.hidden = false;
      els.walletLine.textContent = c.connectFailed + " " + c.needWallet;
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
      await refreshTokens();
    } catch (_) {
      els.walletLine.hidden = false;
      els.walletLine.textContent = c.connectFailed;
    }
  }

  function randInt() {
    return 1 + Math.floor(Math.random() * MAX);
  }

  function nextOfficialTarget() {
    if (!state.ids || state.ids.length === 0) return null;
    const pending = state.ids.filter((id) => !state.revealed.has(id));
    return pending[0] || null;
  }

  // Background field of drifting numbers
  let fieldRaf = 0;
  let sprites = [];
  function setupField() {
    const canvas = els.field;
    const ctx = canvas.getContext("2d");
    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
    }
    resize();
    window.addEventListener("resize", resize);
    const rnd = Math.random;
    sprites = Array.from({ length: 36 }, () => ({
      x: rnd(),
      y: rnd(),
      v: 0.012 + rnd() * 0.03,
      n: randInt(),
      a: 0.06 + rnd() * 0.14,
      s: 0.7 + rnd() * 0.8,
    }));
    const loop = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '500 18px "Source Serif 4", Georgia, serif';
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(231, 200, 154, 0.16)";
      for (const s of sprites) {
        s.y -= s.v * 0.0035;
        if (s.y < -0.05) {
          s.y = 1.05;
          s.n = randInt();
        }
        ctx.globalAlpha = s.a;
        ctx.font = `500 ${Math.round(16 * s.s + 8)}px "Source Serif 4", Georgia, serif`;
        ctx.fillText(pad(s.n), s.x * w, s.y * h);
      }
      ctx.globalAlpha = 1;
      fieldRaf = requestAnimationFrame(loop);
    };
    fieldRaf = requestAnimationFrame(loop);
  }

  function setCounter(n, landed) {
    els.counter.textContent = n == null ? "#————" : pad(n);
    els.counter.classList.toggle("is-landed", !!landed);
    els.counter.classList.toggle("is-ticking", !landed && n != null);
  }

  function delay(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  async function runCeremony({ paid }) {
    if (state.running) return;
    const c = t();
    const target = nextOfficialTarget();
    state.running = true;
    state.paid = !!paid;
    els.result.hidden = true;
    els.refund.hidden = true;
    els.btnSecond.hidden = true;
    els.status.textContent = paid ? c.paidStatus : c.previewStatus;
    setCounter(null, false);
    await delay(900);
    els.status.textContent = c.revealing;

    // Random draw that eases to a halt. If we have a real ID, it must land there.
    const steps = 48;
    for (let i = 0; i < steps; i++) {
      const p = i / (steps - 1);
      const wait = 28 + Math.pow(p, 2.1) * 420;
      let n = randInt();
      if (target && i === steps - 1) n = target;
      else if (target && i > steps - 4 && Math.random() < 0.35) n = target; // near-miss tease, still ends on target
      if (i === steps - 1 && target) n = target;
      setCounter(n, false);
      await delay(wait);
    }

    if (target) {
      setCounter(target, true);
      els.status.textContent = "";
      els.result.hidden = false;
      els.result.innerHTML = c.yourNumber.replace(
        "{n}",
        '<span class="num">' + pad(target) + "</span>",
      );
      if (paid) {
        els.refund.hidden = false;
        els.refund.textContent = c.refund;
      }
      state.revealed.add(target);
      const more = nextOfficialTarget();
      if (more) {
        els.btnSecond.hidden = false;
        els.btnSecond.textContent = c.second;
      }
    } else {
      setCounter(null, false);
      els.counter.textContent = "#————";
      els.counter.classList.remove("is-ticking");
      els.status.textContent = "";
      els.result.hidden = false;
      els.result.classList.add("is-note");
      els.result.textContent = state.lookupError ? c.unreadId : c.noToken;
    }
    state.running = false;
  }

  function init() {
    els.walletLine = document.getElementById("wallet-line");
    els.btnConnect = document.getElementById("btn-connect");
    els.btnPay = document.getElementById("btn-pay");
    els.btnPreview = document.getElementById("btn-preview");
    els.btnSecond = document.getElementById("btn-second");
    els.status = document.getElementById("status");
    els.counter = document.getElementById("counter");
    els.result = document.getElementById("result");
    els.refund = document.getElementById("refund");
    els.field = document.getElementById("field");

    setLocale(detectLocale());
    setupField();

    document.querySelectorAll(".lang-switch-panel button").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLocale(btn.getAttribute("data-lang"));
        document.querySelector(".lang-switch")?.removeAttribute("open");
      });
    });
    els.btnConnect.addEventListener("click", connect);
    els.btnPreview.addEventListener("click", () => runCeremony({ paid: false }));
    els.btnSecond.addEventListener("click", () => runCeremony({ paid: state.paid }));
    // Pay is intentionally inert: no official payable path.
    els.btnPay.addEventListener("click", (e) => e.preventDefault());

    const eth = getEthereum();
    if (eth && eth.on) {
      eth.on("accountsChanged", (acc) => {
        state.account = acc && acc[0] ? acc[0] : null;
        state.revealed = new Set();
        if (state.account) connect();
        else {
          state.ids = null;
          els.btnConnect.textContent = t().connect;
          paintWalletLine();
        }
      });
      eth.on("chainChanged", () => connect());
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
