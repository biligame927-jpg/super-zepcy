/* Official Super Zipcy artwork reveal. Separate from the number ceremony. */
(() => {
  const STORAGE_KEY = "super-zepcy-lang";
  const CONTRACT = "0x8614e3B270Dd28350Db02Db4821eD7F038eF51dD";
  const NUMBER_FEE_RECIPIENT = "0x130411E25DAF961e4Ba6b26678A1aFac393Ad688";
  const OPEN_FEE_RECIPIENT = "0xAA8E2755BF21848700901408Bcf9F177c68aC5c4";
  const REVEAL_FEE_WEI = 100000000000000000n;
  const OPEN_FEE_WEI = 275000000000000000n;
  const FEE_VALUE_HEX = "0x" + OPEN_FEE_WEI.toString(16);
  const CHAIN_ID_HEX = "0x1";
  const MAX = 8888;
  const REVEAL_PAYMENT_STORE = "super-zipcy-reveal-fee-txs";
  const OPEN_PAYMENT_STORE = "super-zipcy-open-fee-txs";
  const BLOCKSCOUT = "https://eth.blockscout.com/api/v2";
  const ART_MAX = 10;
  const REVEAL_AT = new Date("2026-12-01T16:00:00Z").getTime();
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
      navGuide: "Trading guide",
      lead1: "Connect the wallet that holds your Super Zipcy. The artwork that opens is the one that matches your own token number — for example, #1 opens work #1.",
      lead2: "This page opens the artwork itself. The number ceremony is on a separate page.",
      waitLead1: "The official artwork reveal is today at 11:00 AM ET.",
      waitLead2: "When the countdown ends, connect the wallet that holds your Super Zipcy. Your artwork opens according to your own token number.",
      countLabel: "Reveals today",
      countNote: "Opens at 11:00 AM ET on 1 December 2026.",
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
      pay: "Pay 0.275 ETH",
      payPendingWallet: "Confirm in your wallet…",
      payConfirming: "Waiting for confirmation…",
      paidStatus: "Payment confirmed.",
      alreadyPaid: "A 0.275 ETH artwork-reveal fee from this wallet has already been confirmed. You may open the artwork.",
      paymentCancelled: "The payment was not completed.",
      paymentFailed: "The payment could not be confirmed.",
      needRevealed: "Only holders who have already revealed their number can open the artwork.",
      traitsTitle: "Attributes",
      pageTitle: "Super Zipcy — Open Artwork",
      feesKicker: "Official fees",
      feesTitle: "Official fees",
      feeP1: "0.6 ETH is the public mint price, paid to receive the Super Zipcy artwork itself. This amount is not refundable.",
      feeP2: "0.1 ETH is the number-reveal fee, used to verify holder eligibility and reveal the token number. This is not a second mint and not an additional purchase. It will be returned to the same wallet on December 25.",
      feeP3: "0.275 ETH is the official artwork-reveal fee, used to complete the official reveal of the artwork matching your token number. This is not a second mint and not a purchase of the work. It will be returned to the same wallet on December 25, when trading opens. This is the final official fee; no further fees will be charged thereafter.",
      cardKicker: "Utility card",
      cardTitle: "Utility card",
      cardP: "The utility card is issued separately and is not included in the mint or artwork-reveal fees above. It can be claimed on the utility-card claim page for a payment of 0.25 ETH. The 0.25 ETH paid to claim the utility card will be refunded in full when trading opens. The card serves as the credential for subsequent-round whitelist access, official merchandise priority, and official airdrops, events, and other official benefits.",
      noticeP: "A global livestream will be held on December 26. The team will allocate 2000 ETH for a buyback, to provide greater support for the project's ongoing development.",
    },
    ko: {
      htmlLang: "ko",
      short: "한국어",
      title: "작품 공개",
      kicker: "작품",
      navUnrevealed: "미공개",
      navNumber: "번호 공개",
      navOpen: "작품 공개",
      navGuide: "거래 가이드",
      lead1: "Super Zipcy를 보유한 지갑을 연결하세요. 공개되는 작품은 당신의 토큰 번호와 같습니다. 예를 들어 #1은 1번 작품을 엽니다.",
      lead2: "이 페이지는 작품 자체를 공개합니다. 번호 공개 의식은 별도의 페이지에 있습니다.",
      waitLead1: "공식 작품 공개는 오늘 미국 동부 시간 오전 11시입니다.",
      waitLead2: "카운트다운이 끝나면 Super Zipcy를 보유한 지갑을 연결하세요. 작품은 당신의 토큰 번호에 따라 열립니다.",
      countLabel: "오늘 공개",
      countNote: "2026년 12월 1일 미국 동부 시간 오전 11시에 공개됩니다.",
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
      pay: "0.275 ETH 지불",
      payPendingWallet: "지갑에서 확인해 주세요…",
      payConfirming: "지불 확인을 기다리는 중입니다…",
      paidStatus: "지불이 확인되었습니다.",
      alreadyPaid: "이 지갑에서 보낸 0.275 ETH 작품 공개 수수료가 이미 확인되었습니다. 작품을 열 수 있습니다.",
      paymentCancelled: "지불이 완료되지 않았습니다.",
      paymentFailed: "지불을 확인할 수 없습니다.",
      needRevealed: "이미 번호를 공개한 보유자만 작품을 열 수 있습니다.",
      traitsTitle: "속성",
      pageTitle: "Super Zipcy — 작품 공개",
      feesKicker: "공식 수수료",
      feesTitle: "공식 수수료",
      feeP1: "0.6 ETH는 Super Zipcy 작품 자체를 받기 위한 공개 민팅 가격이며, 이 금액은 반환되지 않습니다.",
      feeP2: "0.1 ETH는 보유 자격을 확인하고 토큰 번호를 공개하기 위한 번호 공개 수수료입니다. 재민팅이 아니며 추가 구매도 아닙니다. 이 금액은 12월 25일 원래 지갑으로 반환됩니다.",
      feeP3: "0.275 ETH는 토큰 번호에 해당하는 작품의 공식 공개를 완료하기 위한 공식 작품 공개 수수료입니다. 재민팅이 아니며 작품을 구매하는 금액도 아닙니다. 이 금액은 거래 개시일인 12월 25일에 원래 지갑으로 반환됩니다. 이는 마지막 공식 수수료이며, 이후 추가 수수료는 받지 않습니다.",
      cardKicker: "유틸리티 카드",
      cardTitle: "유틸리티 카드",
      cardP: "유틸리티 카드는 별도로 지급되며, 위의 민팅 또는 작품 공개 수수료에 포함되지 않습니다. 유틸리티 카드 수령 페이지에서 0.25 ETH를 지불하고 받을 수 있습니다. 유틸리티 카드 수령을 위해 지불하신 0.25 ETH는 거래가 시작될 때 전액 반환됩니다. 이 카드는 이후 라운드 화이트리스트, 공식 굿즈 우선권, 그리고 공식 에어드롭·이벤트 및 기타 공식 혜택의 증빙입니다.",
      noticeP: "프로젝트는 12월 26일 글로벌 라이브 방송을 진행합니다. 팀은 프로젝트의 지속적인 건설을 더욱 지원하기 위해 2000 ETH를 매수(바이백)에 투입합니다.",
    },
    "zh-TW": {
      htmlLang: "zh-Hant",
      short: "繁體中文",
      title: "開圖",
      kicker: "作品",
      navUnrevealed: "尚未開圖",
      navNumber: "揭曉編號",
      navOpen: "開圖",
      navGuide: "交易教程",
      lead1: "請連接持有 Super Zipcy 的錢包。開啟的作品對應你自己的編號，例如 1 號就開啟 1 號作品。",
      lead2: "此頁用於開啟作品本身。揭曉編號的儀式在另一頁。",
      waitLead1: "官方開圖將於今日美國東部時間上午 11:00 揭曉。",
      waitLead2: "倒計時結束後，請連接持有 Super Zipcy 的錢包。作品將依你自己的編號開啟。",
      countLabel: "今日揭曉",
      countNote: "2026年12月1日美國東部時間上午 11:00 開放開圖。",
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
      pay: "支付 0.275 ETH",
      payPendingWallet: "請在錢包中確認…",
      payConfirming: "正在等待支付確認…",
      paidStatus: "支付已確認。",
      alreadyPaid: "此錢包的 0.275 ETH 開圖費用已確認。你可以開圖。",
      paymentCancelled: "支付未完成。",
      paymentFailed: "無法確認支付。",
      needRevealed: "僅限已揭曉編號的持有者開圖。",
      traitsTitle: "屬性",
      pageTitle: "Super Zipcy — 開圖",
      feesKicker: "費用說明",
      feesTitle: "官方費用",
      feeP1: "0.6 ETH 為公開鑄造價格，用於獲得 Super Zipcy 作品本身，此金額不予退還。",
      feeP2: "0.1 ETH 為揭曉編號費用，用於確認持有資格並揭曉作品編號。此費用不是再次鑄造，也不是額外購買，將於 12 月 25 日退回至同一錢包。",
      feeP3: "0.275 ETH 為官方開圖費用，用於完成對應編號作品的官方開圖。此費用不是再次鑄造，也不是購買作品，將於 12 月 25 日開交易當日退回至同一錢包。此為最後一項官方費用，此後不再另行收取。",
      cardKicker: "權益卡說明",
      cardTitle: "權益卡",
      cardP: "權益卡為另行發放的權益憑證，不計入上述鑄造或開圖費用。可於權益卡領取頁支付 0.25 ETH 領取。領取權益卡所支付的 0.25 ETH，將於交易正式開啟時全額退還。權益卡作為後續輪次白名單、官方周邊優先權，以及官方空投、活動及其他官方權益的憑證。",
      noticeP: "官方將於 12 月 26 日舉行全球直播。團隊將投入 2000 ETH 用於回購，為項目後續建設提供更大支持。",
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
    numberRevealed: false,
    numberRevealTx: null,
    paid: false,
    paidTx: null,
    paying: null,
    connectAttempted: false,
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
  function paintOfficialNotes() {
    const c = t();
    document.querySelectorAll("[data-i18n-html]").forEach((node) => {
      const key = node.getAttribute("data-i18n-html");
      if (!c[key]) return;
      const html = decorate(c[key]);
      if (node.innerHTML !== html) node.innerHTML = html;
    });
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
    paintOfficialNotes();
    const sum = document.querySelector(".lang-switch summary");
    if (sum) sum.textContent = c.short;
    document.querySelectorAll(".lang-switch-panel button").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === state.locale);
    });
    paintLeads();
    paintWalletLine();
    updatePayButton();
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
    updatePayButton();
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
    if (!isRevealOpen() && !state.account && !state.checking && !state.connectAttempted) {
      line.hidden = true;
      return;
    }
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
    else if (!state.ids || state.ids.length === 0) detail = c.needRevealed;
    else {
      if (state.ids.length === 1) detail = fmt(c.holdsOne, { n: pad(state.ids[0]) });
      else detail = fmt(c.holdsTwo, { n: pad(state.ids[0]), m: pad(state.ids[1]) });
      if (!state.numberRevealed) detail = detail + " " + c.needRevealed;
      else if (state.paid) detail = detail + " " + c.alreadyPaid;
    }
    line.textContent = detail ? prefix + " — " + detail : prefix;
  }

  function isHolder() {
    return !!(state.account && state.chainOk && state.ids && state.ids.length > 0);
  }
  function hasRevealedNumber() {
    return !!state.numberRevealed;
  }
  function hasPaidOpenFee() {
    return !!state.paid;
  }
  function canOpenArtwork() {
    return !!(isRevealOpen() && state.live && isHolder() && hasRevealedNumber() && hasPaidOpenFee() && nextTarget());
  }

  function updatePayButton() {
    const btn = els.btnPay;
    if (!btn) return;
    const c = t();
    let label = c.pay;
    let enabled = false;
    if (state.paying === "wallet") label = c.payPendingWallet;
    else if (state.paying === "confirming") label = c.payConfirming;
    else if (
      isRevealOpen() &&
      state.live &&
      isHolder() &&
      hasRevealedNumber() &&
      !state.paid &&
      !state.checking &&
      !state.opening &&
      !state.paying
    ) {
      enabled = true;
    }
    btn.textContent = label;
    btn.disabled = !enabled;
    btn.classList.toggle("btn-gold", enabled);
    btn.classList.toggle("btn-disabled", !enabled);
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
    } else if (canOpenArtwork() && target) {
      enabled = true;
      if (state.opened.size) label = c.openSecond;
    }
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
    updatePayButton();
    updateOpenButton();
  }

  function readStore(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "{}");
    } catch (_) {
      return {};
    }
  }
  function rememberStore(key, addr, hash) {
    try {
      const store = readStore(key);
      store[addr.toLowerCase()] = hash;
      localStorage.setItem(key, JSON.stringify(store));
    } catch (_) {}
  }

  function isPlainInput(input) {
    return !input || input === "0x" || input === "0x0" || input === "0x00";
  }

  async function verifyPaymentTx(hash, from, wei, recipient) {
    if (!hash || !from) return false;
    try {
      const tx = await rpc("eth_getTransactionByHash", [hash]);
      if (!tx) return false;
      if ((tx.from || "").toLowerCase() !== from.toLowerCase()) return false;
      if ((tx.to || "").toLowerCase() !== recipient.toLowerCase()) return false;
      if (BigInt(tx.value || "0x0") !== wei) return false;
      if (!isPlainInput(tx.input)) return false;
      const receipt = await rpc("eth_getTransactionReceipt", [hash]);
      if (!receipt || !receipt.blockNumber) return false;
      if (String(receipt.status).toLowerCase() !== "0x1") return false;
      if ((receipt.from || "").toLowerCase() !== from.toLowerCase()) return false;
      if ((receipt.to || "").toLowerCase() !== recipient.toLowerCase()) return false;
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

  function collectBlockscoutCandidates(items, from, wei, recipient) {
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
        txTo.toLowerCase() === recipient.toLowerCase() &&
        value === wei &&
        isPlainInput(tx.raw_input) &&
        (tx.confirmations || 0) >= 1
      ) {
        found.push(tx.hash);
      }
    }
    return found;
  }

  async function scanBlockscout(from, wei, recipient) {
    const starts = [
      BLOCKSCOUT + "/addresses/" + from + "/transactions?filter=from",
      BLOCKSCOUT + "/addresses/" + recipient + "/transactions?filter=to",
    ];
    const candidates = new Set();
    for (const startUrl of starts) {
      let url = startUrl;
      for (let page = 0; page < 6 && url; page++) {
        try {
          const res = await fetch(url, { headers: { accept: "application/json" } });
          if (!res.ok) break;
          const data = await res.json();
          for (const hash of collectBlockscoutCandidates(data.items, from, wei, recipient)) candidates.add(hash);
          url = data.next_page_params ? blockscoutNextUrl(startUrl, data.next_page_params) : null;
        } catch (_) {
          break;
        }
      }
    }
    return [...candidates];
  }

  async function findConfirmedPayment(from, wei, storeKey, recipient) {
    const stored = readStore(storeKey)[from.toLowerCase()];
    if (stored && (await verifyPaymentTx(stored, from, wei, recipient))) return stored;
    const candidates = await scanBlockscout(from, wei, recipient);
    for (const hash of candidates) {
      if (await verifyPaymentTx(hash, from, wei, recipient)) {
        rememberStore(storeKey, from, hash);
        return hash;
      }
    }
    return null;
  }

  async function refreshPayments() {
    state.paid = false;
    state.paidTx = null;
    state.numberRevealed = false;
    state.numberRevealTx = null;
    if (!state.account || !state.chainOk) return;
    const revealHash = await findConfirmedPayment(state.account, REVEAL_FEE_WEI, REVEAL_PAYMENT_STORE, NUMBER_FEE_RECIPIENT);
    if (revealHash) {
      state.numberRevealed = true;
      state.numberRevealTx = revealHash;
    }
    const openHash = await findConfirmedPayment(state.account, OPEN_FEE_WEI, OPEN_PAYMENT_STORE, OPEN_FEE_RECIPIENT);
    if (openHash) {
      state.paid = true;
      state.paidTx = openHash;
    }
  }

  async function waitAndVerify(hash, from, wei, recipient) {
    const deadline = Date.now() + 6 * 60 * 1000;
    while (Date.now() < deadline) {
      if (await verifyPaymentTx(hash, from, wei, recipient)) return true;
      try {
        const receipt = await rpc("eth_getTransactionReceipt", [hash]);
        if (receipt && receipt.blockNumber && String(receipt.status).toLowerCase() !== "0x1") {
          return false;
        }
      } catch (_) {}
      await delay(2500);
    }
    return verifyPaymentTx(hash, from, wei, recipient);
  }

  function wasRejected(err) {
    const code = err && (err.code || err.error?.code);
    const msg = String((err && (err.message || err.error?.message)) || "").toLowerCase();
    return code === 4001 || code === "ACTION_REJECTED" || msg.includes("rejected") || msg.includes("denied") || msg.includes("cancelled") || msg.includes("canceled");
  }

  function getEthereum() {
    return window.ethereum;
  }

  async function connect() {
    const c = t();
    state.connectAttempted = true;
    const eth = getEthereum();
    if (!eth) {
      els.walletLine.hidden = false;
      els.walletLine.textContent = c.connectFailed + " " + c.needWallet;
      updatePayButton();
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
      state.paid = false;
      state.paidTx = null;
      state.numberRevealed = false;
      state.numberRevealTx = null;
      paintWalletLine();
      updatePayButton();
      updateOpenButton();
      await refreshTokens();
      await refreshPayments();
      state.checking = false;
      paintWalletLine();
      updatePayButton();
      updateOpenButton();
    } catch (_) {
      state.checking = false;
      els.walletLine.hidden = false;
      els.walletLine.textContent = c.connectFailed;
      updatePayButton();
      updateOpenButton();
    }
  }

  async function payOpenFee() {
    if (!isRevealOpen()) return;
    const c = t();
    if (state.opening || state.paying || state.checking) return;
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
      updateOpenButton();
      return;
    }
    state.checking = true;
    paintWalletLine();
    updatePayButton();
    updateOpenButton();
    await refreshTokens();
    await refreshPayments();
    state.checking = false;
    paintWalletLine();
    updatePayButton();
    updateOpenButton();
    if (state.paid && isHolder() && hasRevealedNumber()) {
      if (nextTarget()) await openArtwork();
      return;
    }
    if (!isHolder() || !hasRevealedNumber()) {
      els.walletLine.hidden = false;
      if (state.lookupError) {
        els.walletLine.textContent = fmt(c.connected, { addr: shortAddr(state.account) }) + " — " + c.unreadId;
      } else {
        els.walletLine.textContent = fmt(c.connected, { addr: shortAddr(state.account) }) + " — " + c.needRevealed;
      }
      updatePayButton();
      updateOpenButton();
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
            to: OPEN_FEE_RECIPIENT,
            value: FEE_VALUE_HEX,
            chainId: CHAIN_ID_HEX,
          },
        ],
      });
      state.paying = "confirming";
      updatePayButton();
      const ok = await waitAndVerify(hash, state.account, OPEN_FEE_WEI, OPEN_FEE_RECIPIENT);
      if (!ok) {
        state.paying = null;
        updatePayButton();
        els.walletLine.hidden = false;
        els.walletLine.textContent = c.paymentFailed;
        return;
      }
      state.paid = true;
      state.paidTx = hash;
      rememberStore(OPEN_PAYMENT_STORE, state.account, hash);
      state.paying = null;
      paintWalletLine();
      updatePayButton();
      updateOpenButton();
      if (nextTarget()) await openArtwork();
    } catch (err) {
      state.paying = null;
      updatePayButton();
      els.walletLine.hidden = false;
      els.walletLine.textContent = wasRejected(err) ? c.paymentCancelled : c.paymentFailed;
    }
  }

  function resetAccount(account) {
    state.account = account || null;
    state.ids = null;
    state.lookupError = false;
    state.opening = false;
    state.opened = new Set();
    state.numberRevealed = false;
    state.numberRevealTx = null;
    state.paid = false;
    state.paidTx = null;
    state.paying = null;
    state.connectAttempted = !!account;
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
    if (!isHolder() || !hasRevealedNumber() || !hasPaidOpenFee()) {
      els.walletLine.hidden = false;
      if (state.account) {
        const prefix = fmt(c.connected, { addr: shortAddr(state.account) });
        const msg = state.lookupError ? c.unreadId : c.needRevealed;
        els.walletLine.textContent = prefix + " — " + msg;
      } else {
        els.walletLine.textContent = c.needRevealed;
      }
      updatePayButton();
      updateOpenButton();
      return;
    }
    const target = nextTarget();
    if (!target) return;
    if (!artworkUrl(target)) {
      els.status.textContent = fmt(c.notReady, { n: pad(target) });
      return;
    }
    state.opening = true;
    updatePayButton();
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
    updatePayButton();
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
    els.btnPay = document.getElementById("btn-pay");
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
    if (els.btnPay) els.btnPay.addEventListener("click", payOpenFee);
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
          updatePayButton();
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
