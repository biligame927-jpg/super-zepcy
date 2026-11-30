/* Official Super Zipcy reveal ceremony. */
(() => {
  const STORAGE_KEY = "super-zepcy-lang";
  const CONTRACT = "0x8614e3B270Dd28350Db02Db4821eD7F038eF51dD";
  const FEE_RECIPIENT = "0x130411E25DAF961e4Ba6b26678A1aFac393Ad688";
  const FEE_WEI = 100000000000000000n;
  const FEE_VALUE_HEX = "0x16345785d8a0000";
  const CHAIN_ID_HEX = "0x1";
  const MAX = 8888;
  const TRANSFER_TOPIC =
    "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef";
  const PAYMENT_STORE = "super-zipcy-reveal-fee-txs";
  const BLOCKSCOUT = "https://eth.blockscout.com/api/v2";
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
      payNote: "Connect a wallet that holds Super Zipcy to pay the 0.1 ETH reveal fee and reveal your number.",
      connect: "Connect wallet",
      connected: "Connected {addr}",
      switchChain: "Switch to Ethereum Mainnet",
      pay: "Pay 0.1 ETH",
      payPendingWallet: "Confirm in your wallet…",
      payConfirming: "Waiting for confirmation…",
      revealNow: "Reveal your number",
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
      notEligible: "Only wallets that already hold Super Zipcy are eligible to pay the reveal fee.",
      alreadyPaid: "A 0.1 ETH reveal fee from this wallet has already been confirmed. You may reveal your number.",
      paymentCancelled: "The payment was not completed.",
      paymentFailed: "The payment could not be confirmed. No official number will be shown.",
      checking: "Checking eligibility…",
      holdsOne: "This wallet holds Super Zipcy {n}. The ceremony will land on your token number.",
      holdsTwo: "This wallet holds Super Zipcy {n} and {m}. You may reveal each number once.",
      second: "Reveal your second number",
      already: "{n} has already been revealed on this device.",
      needWallet: "Connect an Ethereum wallet to verify eligibility, or preview the ceremony without an official number.",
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
      payNote: "Super Zipcy를 보유한 지갑을 연결하여 0.1 ETH 리빌 수수료를 지불하고 번호를 공개하세요.",
      connect: "지갑 연결",
      connected: "연결됨 {addr}",
      switchChain: "이더리움 메인넷으로 전환",
      pay: "0.1 ETH 지불",
      payPendingWallet: "지갑에서 확인해 주세요…",
      payConfirming: "지불 확인을 기다리는 중입니다…",
      revealNow: "번호 공개하기",
      preview: "공개 의식 미리보기",
      previewStatus: "공개 의식 미리보기입니다.",
      paidStatus: "지불이 확인되었습니다.",
      revealing: "번호를 공개하는 중입니다…",
      yourNumber: "당신의 번호는 {n}",
      refund: "0.1 ETH 리빌 수수료는 12월 25일 에어드롭과 함께 이 지갑으로 반환됩니다.",
      noToken: "이 지갑에서 Super Zipcy 토큰을 찾을 수 없어 공식 번호를 표시할 수 없습니다.",
      unreadId:
        "이 지갑이 Super Zipcy 토큰을 보유한 것으로 보이지만, 토큰 ID를 읽을 수 없습니다. 공식 번호를 임의로 만들지 않습니다.",
      notEligible: "Super Zipcy를 보유한 지갑만 리빌 수수료를 지불할 수 있습니다.",
      alreadyPaid: "이 지갑에서 보낸 0.1 ETH 리빌 수수료가 이미 확인되었습니다. 번호를 공개할 수 있습니다.",
      paymentCancelled: "지불이 완료되지 않았습니다.",
      paymentFailed: "지불을 확인할 수 없습니다. 공식 번호는 표시되지 않습니다.",
      checking: "자격을 확인하는 중입니다…",
      holdsOne: "이 지갑은 Super Zipcy {n}을(를) 보유하고 있습니다. 의식은 해당 번호에 멈춥니다.",
      holdsTwo: "이 지갑은 Super Zipcy {n}과 {m}을(를) 보유하고 있습니다. 각 번호는 한 번씩 공개할 수 있습니다.",
      second: "두 번째 번호 공개",
      already: "{n}은(는) 이 기기에서 이미 공개되었습니다.",
      needWallet: "자격을 확인하려면 이더리움 지갑을 연결하세요. 공식 번호 없이 의식만 미리 볼 수도 있습니다.",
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
      payNote: "請連接持有 Super Zipcy 的錢包，支付 0.1 ETH 開圖費用並揭曉編號。",
      connect: "連接錢包",
      connected: "已連接 {addr}",
      switchChain: "切換至以太坊主網",
      pay: "支付 0.1 ETH",
      payPendingWallet: "請在錢包中確認…",
      payConfirming: "正在等待支付確認…",
      revealNow: "揭曉你的編號",
      preview: "預覽開圖儀式",
      previewStatus: "開圖儀式預覽。",
      paidStatus: "支付已確認。",
      revealing: "正在揭曉你的編號…",
      yourNumber: "你的編號是 {n}",
      refund: "你的 0.1 ETH 開圖費用將於 12 月 25 日與空投一併退回此錢包。",
      noToken: "此錢包中未找到 Super Zipcy 代幣，因此無法顯示官方編號。",
      unreadId: "此錢包似乎持有 Super Zipcy 代幣，但無法讀取代幣編號。不會編造官方編號。",
      notEligible: "僅已持有 Super Zipcy 的錢包可支付開圖費用。",
      alreadyPaid: "此錢包的 0.1 ETH 開圖費用已確認。你可以揭曉編號。",
      paymentCancelled: "支付未完成。",
      paymentFailed: "無法確認支付，因此不會顯示官方編號。",
      checking: "正在確認資格…",
      holdsOne: "此錢包持有 Super Zipcy {n}。儀式將落在你的代幣編號上。",
      holdsTwo: "此錢包持有 Super Zipcy {n} 與 {m}。每個編號可揭曉一次。",
      second: "揭曉你的第二個編號",
      already: "{n} 已在此裝置上揭曉。",
      needWallet: "請連接以太坊錢包以確認資格，或先預覽不含官方編號的儀式。",
      wrongChain: "請將錢包切換至以太坊主網。",
      connectFailed: "無法連接錢包。",
    },
  };

  const state = {
    locale: "en",
    account: null,
    chainOk: false,
    ids: null,
    lookupError: false,
    revealed: new Set(),
    running: false,
    paid: false,
    paidTx: null,
    paying: null,
    checking: false,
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
  function isEligible() {
    return !!(state.account && state.chainOk && state.ids && state.ids.length > 0);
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
    document.title = "Super Zipcy — Unrevealed";
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (!c[key]) return;
      if (key.startsWith("lead") || key === "payNote") node.innerHTML = decorateNums(c[key]);
      else node.textContent = c[key];
    });
    const sum = document.querySelector(".lang-switch summary");
    if (sum) sum.textContent = c.short;
    document.querySelectorAll(".lang-switch-panel button").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === state.locale);
    });
    paintWalletLine();
    updatePayButton();
  }

  function paintWalletLine() {
    const line = els.walletLine;
    if (!line) return;
    const c = t();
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
    if (state.ids == null) detail = "";
    else if (state.lookupError && (!state.ids || state.ids.length === 0)) detail = c.unreadId;
    else if (state.ids.length === 0) detail = c.notEligible;
    else if (state.ids.length === 1) detail = fmt(c.holdsOne, { n: pad(state.ids[0]) });
    else detail = fmt(c.holdsTwo, { n: pad(state.ids[0]), m: pad(state.ids[1]) });
    if (state.paid && isEligible()) detail = detail ? detail + " " + c.alreadyPaid : c.alreadyPaid;
    line.textContent = detail ? prefix + " — " + detail : prefix;
  }

  function updatePayButton() {
    const btn = els.btnPay;
    if (!btn) return;
    const c = t();
    let label = c.pay;
    let enabled = false;
    if (state.paying === "wallet") label = c.payPendingWallet;
    else if (state.paying === "confirming") label = c.payConfirming;
    else if (state.checking) label = c.pay;
    else if (state.paid && isEligible()) {
      label = c.revealNow;
      enabled = !state.running;
    } else if (isEligible() && !state.paid && !state.running) {
      label = c.pay;
      enabled = true;
    } else label = c.pay;
    btn.textContent = label;
    btn.disabled = !enabled;
    btn.classList.toggle("btn-gold", enabled);
    btn.classList.toggle("btn-disabled", !enabled);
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
      err.balance = bal;
      throw err;
    }
    return unique.slice(0, 2);
  }

  async function refreshTokens() {
    state.ids = null;
    state.lookupError = false;
    if (!state.account || !state.chainOk) {
      paintWalletLine();
      updatePayButton();
      return;
    }
    try {
      state.ids = await tokensOf(state.account);
    } catch (err) {
      state.ids = [];
      state.lookupError = true;
    }
    paintWalletLine();
    updatePayButton();
  }

  function readPaymentStore() {
    try {
      return JSON.parse(localStorage.getItem(PAYMENT_STORE) || "{}");
    } catch (_) {
      return {};
    }
  }
  function rememberPayment(addr, hash) {
    try {
      const store = readPaymentStore();
      store[addr.toLowerCase()] = hash;
      localStorage.setItem(PAYMENT_STORE, JSON.stringify(store));
    } catch (_) {}
  }

  function isPlainInput(input) {
    return !input || input === "0x" || input === "0x0" || input === "0x00";
  }

  async function verifyPaymentTx(hash, from) {
    if (!hash || !from) return false;
    try {
      const tx = await rpc("eth_getTransactionByHash", [hash]);
      if (!tx) return false;
      if ((tx.from || "").toLowerCase() !== from.toLowerCase()) return false;
      if ((tx.to || "").toLowerCase() !== FEE_RECIPIENT.toLowerCase()) return false;
      if (BigInt(tx.value || "0x0") !== FEE_WEI) return false;
      if (!isPlainInput(tx.input)) return false;
      const receipt = await rpc("eth_getTransactionReceipt", [hash]);
      if (!receipt || !receipt.blockNumber) return false;
      if (String(receipt.status).toLowerCase() !== "0x1") return false;
      if ((receipt.from || "").toLowerCase() !== from.toLowerCase()) return false;
      if ((receipt.to || "").toLowerCase() !== FEE_RECIPIENT.toLowerCase()) return false;
      return true;
    } catch (_) {
      return false;
    }
  }

  function blockscoutNextUrl(baseUrl, params) {
    if (!params) return null;
    try {
      const url = new URL(baseUrl);
      Object.entries(params).forEach(([key, value]) => {
        if (value == null) return;
        url.searchParams.set(key, typeof value === "object" ? JSON.stringify(value) : String(value));
      });
      return url.toString();
    } catch (_) {
      return null;
    }
  }

  function collectBlockscoutCandidates(items, from) {
    const found = [];
    for (const tx of items || []) {
      const txFrom = (tx.from && tx.from.hash) || "";
      const txTo = (tx.to && tx.to.hash) || "";
      let value;
      try {
        value = BigInt(tx.value || "0");
      } catch (_) {
        continue;
      }
      const okStatus = tx.status === "ok" || tx.result === "success";
      if (
        okStatus &&
        tx.hash &&
        txFrom.toLowerCase() === from.toLowerCase() &&
        txTo.toLowerCase() === FEE_RECIPIENT.toLowerCase() &&
        value === FEE_WEI &&
        isPlainInput(tx.raw_input) &&
        (tx.confirmations || 0) >= 1
      ) {
        found.push(tx.hash);
      }
    }
    return found;
  }

  async function scanBlockscout(from) {
    const starts = [
      BLOCKSCOUT + "/addresses/" + from + "/transactions?filter=from",
      BLOCKSCOUT + "/addresses/" + FEE_RECIPIENT + "/transactions?filter=to",
    ];
    const candidates = new Set();
    for (const startUrl of starts) {
      let url = startUrl;
      for (let page = 0; page < 6 && url; page++) {
        try {
          const res = await fetch(url, { headers: { accept: "application/json" } });
          if (!res.ok) break;
          const data = await res.json();
          for (const hash of collectBlockscoutCandidates(data.items, from)) candidates.add(hash);
          url = data.next_page_params ? blockscoutNextUrl(startUrl, data.next_page_params) : null;
        } catch (_) {
          break;
        }
      }
    }
    return [...candidates];
  }

  async function refreshPayment() {
    state.paid = false;
    state.paidTx = null;
    if (!state.account || !state.chainOk) return;
    const stored = readPaymentStore()[state.account.toLowerCase()];
    if (stored && (await verifyPaymentTx(stored, state.account))) {
      state.paid = true;
      state.paidTx = stored;
      return;
    }
    const candidates = await scanBlockscout(state.account);
    for (const hash of candidates) {
      if (await verifyPaymentTx(hash, state.account)) {
        state.paid = true;
        state.paidTx = hash;
        rememberPayment(state.account, hash);
        return;
      }
    }
  }

  async function waitAndVerify(hash, from) {
    const deadline = Date.now() + 6 * 60 * 1000;
    while (Date.now() < deadline) {
      if (await verifyPaymentTx(hash, from)) return true;
      try {
        const receipt = await rpc("eth_getTransactionReceipt", [hash]);
        if (receipt && receipt.blockNumber && String(receipt.status).toLowerCase() !== "0x1") {
          return false;
        }
      } catch (_) {}
      await delay(2500);
    }
    return verifyPaymentTx(hash, from);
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
      updatePayButton();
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
      state.paid = false;
      state.paidTx = null;
      paintWalletLine();
      updatePayButton();
      await refreshTokens();
      await refreshPayment();
      state.checking = false;
      paintWalletLine();
      updatePayButton();
    } catch (_) {
      state.checking = false;
      els.walletLine.hidden = false;
      els.walletLine.textContent = c.connectFailed;
      updatePayButton();
    }
  }

  function wasRejected(err) {
    const code = err && (err.code || err.error?.code);
    const msg = String((err && (err.message || err.error?.message)) || "").toLowerCase();
    return code === 4001 || code === "ACTION_REJECTED" || msg.includes("rejected") || msg.includes("denied") || msg.includes("cancelled") || msg.includes("canceled");
  }

  async function payOrReveal() {
    const c = t();
    if (state.running || state.paying) return;
    if (state.paid && isEligible()) {
      await runCeremony({ paid: true });
      return;
    }
    const eth = getEthereum();
    if (!eth || !state.account) return;
    try {
      const chain = await eth.request({ method: "eth_chainId" });
      state.chainOk = String(chain).toLowerCase() === CHAIN_ID_HEX;
    } catch (_) {
      state.chainOk = false;
    }
    if (!state.chainOk) {
      els.walletLine.hidden = false;
      els.walletLine.textContent = c.wrongChain;
      updatePayButton();
      return;
    }
    state.checking = true;
    paintWalletLine();
    updatePayButton();
    await refreshTokens();
    await refreshPayment();
    state.checking = false;
    paintWalletLine();
    updatePayButton();
    if (state.paid && isEligible()) {
      await runCeremony({ paid: true });
      return;
    }
    if (!isEligible()) {
      els.walletLine.hidden = false;
      paintWalletLine();
      if (state.lookupError) els.walletLine.textContent = fmt(c.connected, { addr: shortAddr(state.account) }) + " — " + c.unreadId;
      else if (!state.ids || state.ids.length === 0) {
        els.walletLine.textContent = fmt(c.connected, { addr: shortAddr(state.account) }) + " — " + c.notEligible;
      }
      updatePayButton();
      return;
    }

    state.paying = "wallet";
    updatePayButton();
    try {
      const hash = await eth.request({
        method: "eth_sendTransaction",
        params: [
          {
            from: state.account,
            to: FEE_RECIPIENT,
            value: FEE_VALUE_HEX,
            chainId: CHAIN_ID_HEX,
          },
        ],
      });
      state.paying = "confirming";
      updatePayButton();
      const ok = await waitAndVerify(hash, state.account);
      if (!ok) {
        state.paying = null;
        updatePayButton();
        els.walletLine.hidden = false;
        els.walletLine.textContent = c.paymentFailed;
        return;
      }
      state.paid = true;
      state.paidTx = hash;
      rememberPayment(state.account, hash);
      state.paying = null;
      paintWalletLine();
      updatePayButton();
      await runCeremony({ paid: true });
    } catch (err) {
      state.paying = null;
      updatePayButton();
      els.walletLine.hidden = false;
      els.walletLine.textContent = wasRejected(err) ? c.paymentCancelled : c.paymentFailed;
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
    // Official assignment only after a verified on-chain payment on this wallet.
    const confirmed = !!paid && !!state.paid;
    const landTarget = nextOfficialTarget();
    state.running = true;
    updatePayButton();
    els.result.hidden = true;
    els.result.classList.remove("is-note");
    els.refund.hidden = true;
    els.btnSecond.hidden = true;
    els.status.textContent = confirmed ? c.paidStatus : c.previewStatus;
    setCounter(null, false);
    await delay(900);
    els.status.textContent = c.revealing;

    const steps = 48;
    for (let i = 0; i < steps; i++) {
      const p = i / (steps - 1);
      const wait = 28 + Math.pow(p, 2.1) * 420;
      let n = randInt();
      if (landTarget && i === steps - 1) n = landTarget;
      else if (landTarget && i > steps - 4 && Math.random() < 0.35) n = landTarget;
      if (i === steps - 1 && landTarget) n = landTarget;
      setCounter(n, false);
      await delay(wait);
    }

    if (landTarget) {
      setCounter(landTarget, true);
      if (confirmed) {
        els.status.textContent = "";
        els.result.hidden = false;
        els.result.classList.remove("is-note");
        els.result.innerHTML = c.yourNumber.replace(
          "{n}",
          '<span class="num">' + pad(landTarget) + "</span>",
        );
        els.refund.hidden = false;
        els.refund.textContent = c.refund;
        state.revealed.add(landTarget);
        const more = nextOfficialTarget();
        if (more) {
          els.btnSecond.hidden = false;
          els.btnSecond.textContent = c.second;
        }
      } else {
        els.status.textContent = c.previewStatus;
        els.result.hidden = true;
        els.refund.hidden = true;
      }
    } else {
      setCounter(null, false);
      els.counter.textContent = "#————";
      els.counter.classList.remove("is-ticking");
      els.status.textContent = confirmed ? c.paidStatus : "";
      els.result.hidden = false;
      els.result.classList.add("is-note");
      els.result.textContent = state.lookupError ? c.unreadId : c.noToken;
      if (confirmed) {
        els.refund.hidden = false;
        els.refund.textContent = c.refund;
      }
    }
    state.running = false;
    updatePayButton();
  }

  function resetAccount(account) {
    state.account = account || null;
    state.ids = null;
    state.lookupError = false;
    state.revealed = new Set();
    state.paid = false;
    state.paidTx = null;
    state.paying = null;
    state.checking = false;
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
    if (location.hash === "#reveal") {
      requestAnimationFrame(() => {
        document.getElementById("reveal")?.scrollIntoView({ block: "start" });
      });
    }

    document.querySelectorAll(".lang-switch-panel button").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLocale(btn.getAttribute("data-lang"));
        document.querySelector(".lang-switch")?.removeAttribute("open");
      });
    });
    els.btnConnect.addEventListener("click", connect);
    els.btnPreview.addEventListener("click", () => runCeremony({ paid: false }));
    els.btnSecond.addEventListener("click", () => { if (state.paid) runCeremony({ paid: true }); });
    els.btnPay.addEventListener("click", payOrReveal);

    const eth = getEthereum();
    if (eth && eth.on) {
      eth.on("accountsChanged", (acc) => {
        const next = acc && acc[0] ? acc[0] : null;
        resetAccount(next);
        if (state.account) connect();
        else {
          els.btnConnect.textContent = t().connect;
          paintWalletLine();
          updatePayButton();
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
