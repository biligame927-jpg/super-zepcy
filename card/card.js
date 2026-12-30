/* Super Zipcy utility card claim. Holder-only; claiming requires a verified 0.25 ETH payment.
   Eligibility uses the same contract balanceOf check as the artwork-reveal page.
   A claim counts only after the payment transaction is confirmed on Ethereum Mainnet and
   its receipt and transaction data match: success, sender = connected wallet,
   recipient = the receiving address, value >= 0.25 ETH. */
(() => {
  const STORAGE_KEY = "super-zepcy-lang";
  const PAY_STORE = "super-zipcy-utility-card-payments"; // verified payments, per wallet
  const PENDING_STORE = "super-zipcy-utility-card-pending"; // submitted, not yet verified, per wallet
  const PAY_TO = "0x95a573C8bb7388a3DE74Ba6e394c2eFFC02D8CA1";
  const PAY_WEI = 250000000000000000n; // 0.25 ETH
  const PAY_VALUE_HEX = "0x3782dace9d90000";
  const POLL_MS = 3000;
  const CONTRACT = "0x8614e3B270Dd28350Db02Db4821eD7F038eF51dD";
  const CHAIN_ID_HEX = "0x1";
  const RPCS = [
    "https://mainnet.gateway.tenderly.co",
    "https://ethereum.publicnode.com",
    "https://cloudflare-eth.com",
    "https://rpc.ankr.com/eth",
    "https://1rpc.io/eth",
  ];
  const CLAIM_MS = 10000; // full reveal sequence; the front is fully visible at 10s
  const REDUCED_MS = 500;
  // Utility-card claiming opens at 2026-12-26 23:00 Beijing time = 15:00 UTC. Fixed instant.
  const CLAIM_OPEN_AT = Date.UTC(2026, 11, 26, 15, 0, 0);
  // Claiming ends at 2027-01-02 24:00 Beijing time (midnight at the end of January 2) = 2027-01-02 16:00 UTC.
  const CLAIM_CLOSE_AT = Date.UTC(2027, 0, 2, 16, 0, 0);

  const COPY = {
    en: {
      htmlLang: "en",
      short: "EN",
      pageTitle: "Super Zipcy — Utility Card",
      navHome: "Official site",
      navUnrevealed: "Unrevealed",
      navNumber: "Reveal number",
      navOpen: "Open artwork",
      navGuide: "Trading guide",
      navCard: "Utility card",
      kicker: "Holder utility card",
      title: "Claim your utility card",
      lead1: "Connect your wallet to claim the utility card.",
      lead2: "Each wallet can claim one utility card. Claiming requires a payment of 0.25 ETH.",
      payKicker: "Payment",
      payTitle: "Pay 0.25 ETH to claim",
      payAmountLabel: "Amount",
      payNetworkLabel: "Network",
      payNetwork: "Ethereum Mainnet",
      payNote: "The utility card is revealed after the payment is confirmed on Ethereum Mainnet.",
      cdLabel: "Time until utility-card claiming ends",
      cdOpen: "Utility-card claiming has ended. Unclaimed utility cards have been destroyed.",
      cdNote: "Claiming ends at 11:00 AM ET on January 2, 2027. Utility cards not claimed by then will be destroyed.",
      cdDays: "Days",
      cdHours: "Hours",
      cdMinutes: "Minutes",
      cdSeconds: "Seconds",
      pay: "Pay 0.25 ETH",
      paySending: "Confirm in wallet…",
      payPendingBtn: "Payment pending…",
      payCheckingBtn: "Verifying payment…",
      payLocked: "Connect a wallet to pay.",
      paySendingStatus: "Please confirm the 0.25 ETH payment in your wallet.",
      payPendingStatus: "Payment submitted. Waiting for confirmation on Ethereum Mainnet. The card will be revealed once the payment is confirmed and verified.",
      payVerifyingStatus: "Payment confirmed. Verifying the transaction…",
      payRejected: "The payment was rejected in the wallet. No payment was made, and the utility card was not claimed.",
      paySendFailed: "The payment could not be sent. The utility card was not claimed.",
      payFailed: "The payment transaction failed on Ethereum Mainnet. The utility card was not claimed.",
      payMismatch: "The confirmed transaction does not match the required payment (0.25 ETH to the receiving address from this wallet), so it does not count as paid. The utility card was not claimed.",
      payVerifyUnavailable: "The payment could not be verified right now. It will be checked again automatically.",
      noticesKicker: "Please note",
      noticeTrading: "After utility-card distribution is complete, and after submitting to OpenSea for rarity assignment, we will open trading once that is done.",
      noticeRefund: "The 0.25 ETH paid to claim the utility card will be refunded in full when trading opens.",
      noticeDeadline: "Utility-card claiming ends at 11:00 AM ET on January 2, 2027. Utility cards not claimed by then will be destroyed.",
      noticeRarity: "#1–#188 are the haute-couture NFT artworks made by Zipcy for this series and will be the highest tier. The remaining 8700 will have rarity assigned by the OpenSea team.",
      connect: "Connect wallet",
      switchBtn: "Switch to Ethereum Mainnet",
      claimed: "Claimed",
      needWallet: "Connect an Ethereum wallet.",
      checking: "Checking this wallet…",
      connected: "Connected {addr}",
      eligible: "You can pay 0.25 ETH to claim the utility card.",
      notHolder: "",
      lostHolder: "This wallet no longer holds Super Zipcy, so its utility card is not shown.",
      wrongChain: "Please switch this wallet to Ethereum Mainnet.",
      noWallet: "No Ethereum wallet was found in this browser. Open this page in a browser with an Ethereum wallet.",
      connectFailed: "The wallet could not be connected.",
      lookupFailed: "Holder status could not be checked right now. Please try again.",
      claimingStatus: "Claiming your utility card…",
      claimedLine: "Claimed by {addr} with a verified payment of 0.25 ETH. This card is shown while this wallet holds Super Zipcy.",
      backLabel: "Utility Card",
      cardAlt: "Super Zipcy Utility Card, holder credential",
      benefitsKicker: "Utility card",
      benefitsTitle: "Card benefits",
      benefitsIntro: "The utility card is the credential for the official holder benefits below.",
      b1t: "Subsequent-round whitelist",
      b1d: "Whitelist credential for subsequent rounds, with priority whitelist access to future projects.",
      b2t: "Official merchandise priority",
      b2d: "Priority for official merchandise, including licensed merch and art prints.",
      b3t: "Official airdrops",
      b3d: "Credential for official airdrops, including the airdrop to holders on December 25.",
      b4t: "Official events",
      b4d: "Credential for official events, including online and in-person private events.",
      b5t: "Private community",
      b5d: "A space reserved for holders.",
      b6t: "Other official benefits",
      b6d: "Credential for other official benefits.",
      benefitsNote: "One utility card is issued per wallet.",
      back: "Back to the official site",
      flipToBack: "View the back",
      flipToFront: "View the front",
      cardBackAlt: "Super Zipcy Utility Card, back",
      cardImg: "img/utility-card-front-en.webp?v=1",
      cardBackImg: "img/utility-card-back-en.webp?v=1",
    },
    ko: {
      htmlLang: "ko",
      short: "한국어",
      pageTitle: "Super Zipcy — 유틸리티 카드",
      navHome: "공식 사이트",
      navUnrevealed: "미공개",
      navNumber: "번호 공개",
      navOpen: "작품 공개",
      navGuide: "거래 가이드",
      navCard: "유틸리티 카드",
      kicker: "보유자 유틸리티 카드",
      title: "유틸리티 카드 받기",
      lead1: "지갑을 연결하여 유틸리티 카드를 받으세요.",
      lead2: "지갑마다 유틸리티 카드 한 장을 받을 수 있습니다. 수령하려면 0.25 ETH를 지불해야 합니다.",
      payKicker: "결제",
      payTitle: "0.25 ETH를 지불하고 받기",
      payAmountLabel: "금액",
      payNetworkLabel: "네트워크",
      payNetwork: "이더리움 메인넷",
      payNote: "결제가 이더리움 메인넷에서 확인되면 유틸리티 카드가 공개됩니다.",
      cdLabel: "유틸리티 카드 수령 마감까지 남은 시간",
      cdOpen: "유틸리티 카드 수령이 마감되었습니다. 기한 내에 받지 않은 유틸리티 카드는 소각됩니다.",
      cdNote: "수령은 미국 동부 시간 2027년 1월 2일 오전 11시에 마감됩니다. 그때까지 받지 않은 유틸리티 카드는 소각됩니다.",
      cdDays: "일",
      cdHours: "시간",
      cdMinutes: "분",
      cdSeconds: "초",
      pay: "0.25 ETH 지불",
      paySending: "지갑에서 확인…",
      payPendingBtn: "결제 확인 대기 중…",
      payCheckingBtn: "결제 검증 중…",
      payLocked: "지갑을 연결하면 지불할 수 있습니다.",
      paySendingStatus: "지갑에서 0.25 ETH 결제를 확인해 주세요.",
      payPendingStatus: "결제가 전송되었습니다. 이더리움 메인넷에서 확인되기를 기다리는 중입니다. 결제가 확인되고 검증되면 카드가 공개됩니다.",
      payVerifyingStatus: "결제가 확인되었습니다. 거래를 검증하는 중…",
      payRejected: "지갑에서 결제가 거부되었습니다. 결제되지 않았으며, 유틸리티 카드도 수령되지 않았습니다.",
      paySendFailed: "결제를 보낼 수 없습니다. 유틸리티 카드는 수령되지 않았습니다.",
      payFailed: "결제 거래가 이더리움 메인넷에서 실패했습니다. 유틸리티 카드는 수령되지 않았습니다.",
      payMismatch: "확인된 거래가 필요한 결제(이 지갑에서 수신 주소로 0.25 ETH)와 일치하지 않아 결제로 인정되지 않습니다. 유틸리티 카드는 수령되지 않았습니다.",
      payVerifyUnavailable: "지금은 결제를 검증할 수 없습니다. 자동으로 다시 확인합니다.",
      noticesKicker: "안내",
      noticeTrading: "유틸리티 카드 지급이 완료되고 OpenSea에 희귀도 배정을 제출한 뒤, 이 작업이 완료되면 거래를 시작할 예정입니다.",
      noticeRefund: "유틸리티 카드 수령을 위해 지불하신 0.25 ETH는 거래가 시작될 때 전액 반환됩니다.",
      noticeDeadline: "유틸리티 카드 수령은 미국 동부 시간 2027년 1월 2일 오전 11시에 마감됩니다. 그때까지 받지 않은 유틸리티 카드는 소각됩니다.",
      noticeRarity: "#1–#188은 Zipcy가 이 시리즈를 위해 제작한 오트쿠튀르 NFT 아트 작품으로, 최고 등급이 됩니다. 나머지 8700장은 OpenSea 팀이 희귀도를 배정합니다.",
      connect: "지갑 연결",
      switchBtn: "이더리움 메인넷으로 전환",
      claimed: "수령 완료",
      needWallet: "이더리움 지갑을 연결하세요.",
      checking: "지갑을 확인하는 중…",
      connected: "연결됨 {addr}",
      eligible: "0.25 ETH를 지불하고 유틸리티 카드를 받을 수 있습니다.",
      notHolder: "",
      lostHolder: "이 지갑은 더 이상 Super Zipcy를 보유하고 있지 않아 유틸리티 카드가 표시되지 않습니다.",
      wrongChain: "지갑을 이더리움 메인넷으로 전환해 주세요.",
      noWallet: "이 브라우저에서 이더리움 지갑을 찾을 수 없습니다. 이더리움 지갑이 있는 브라우저에서 이 페이지를 열어 주세요.",
      connectFailed: "지갑을 연결할 수 없습니다.",
      lookupFailed: "지금은 보유 여부를 확인할 수 없습니다. 다시 시도해 주세요.",
      claimingStatus: "유틸리티 카드를 받는 중…",
      claimedLine: "{addr} 지갑이 0.25 ETH 결제를 검증받고 수령했습니다. 이 지갑이 Super Zipcy를 보유하는 동안 카드가 표시됩니다.",
      backLabel: "유틸리티 카드",
      cardAlt: "Super Zipcy 유틸리티 카드, 보유자 증빙",
      benefitsKicker: "유틸리티 카드",
      benefitsTitle: "카드 혜택",
      benefitsIntro: "유틸리티 카드는 아래 공식 보유자 혜택의 증빙입니다.",
      b1t: "이후 라운드 화이트리스트",
      b1d: "이후 라운드 화이트리스트 증빙이며, 향후 프로젝트의 화이트리스트 우선권을 포함합니다.",
      b2t: "공식 굿즈 우선권",
      b2d: "공식 굿즈 우선권이며, 라이선스 굿즈와 아트 프린트를 포함합니다.",
      b3t: "공식 에어드롭",
      b3d: "공식 에어드롭의 증빙이며, 12월 25일 보유자 에어드롭을 포함합니다.",
      b4t: "공식 이벤트",
      b4d: "공식 이벤트의 증빙이며, 온라인 및 오프라인 프라이빗 이벤트를 포함합니다.",
      b5t: "프라이빗 커뮤니티",
      b5d: "보유자를 위한 전용 공간입니다.",
      b6t: "기타 공식 혜택",
      b6d: "기타 공식 혜택의 증빙입니다.",
      benefitsNote: "유틸리티 카드는 지갑마다 한 장이 지급됩니다.",
      back: "공식 사이트로 돌아가기",
      flipToBack: "뒷면 보기",
      flipToFront: "앞면 보기",
      cardBackAlt: "Super Zipcy 유틸리티 카드 뒷면",
      cardImg: "img/utility-card-front-ko.webp?v=1",
      cardBackImg: "img/utility-card-back-ko.webp?v=1",
    },
    "zh-TW": {
      htmlLang: "zh-Hant",
      short: "繁體中文",
      pageTitle: "Super Zipcy — 權益卡",
      navHome: "官方網站",
      navUnrevealed: "尚未開圖",
      navNumber: "揭曉編號",
      navOpen: "開圖",
      navGuide: "交易教程",
      navCard: "權益卡",
      kicker: "持有者權益卡",
      title: "領取權益卡",
      lead1: "請連接錢包以領取權益卡。",
      lead2: "每個錢包可領取一張權益卡。領取需支付 0.25 ETH。",
      payKicker: "支付",
      payTitle: "支付 0.25 ETH 領取",
      payAmountLabel: "金額",
      payNetworkLabel: "網路",
      payNetwork: "以太坊主網",
      payNote: "支付在以太坊主網確認後，才會顯示權益卡。",
      cdLabel: "距離權益卡領取截止",
      cdOpen: "權益卡領取已截止。逾期未領取的權益卡將被銷毀。",
      cdNote: "領取將於美國東部時間 2027 年 1 月 2 日上午 11:00 截止。逾期未領取的權益卡將被銷毀。",
      cdDays: "天",
      cdHours: "時",
      cdMinutes: "分",
      cdSeconds: "秒",
      pay: "支付 0.25 ETH",
      paySending: "請在錢包中確認…",
      payPendingBtn: "等待支付確認…",
      payCheckingBtn: "正在驗證支付…",
      payLocked: "連接錢包後即可支付。",
      paySendingStatus: "請在錢包中確認 0.25 ETH 支付。",
      payPendingStatus: "支付已送出，正在等待以太坊主網確認。支付確認並驗證通過後，才會顯示權益卡。",
      payVerifyingStatus: "支付已確認，正在驗證交易…",
      payRejected: "支付已在錢包中被拒絕。未完成支付，權益卡也未領取。",
      paySendFailed: "支付無法送出，權益卡未領取。",
      payFailed: "支付交易在以太坊主網執行失敗，權益卡未領取。",
      payMismatch: "已確認的交易與所需支付不符（由此錢包向收款地址支付 0.25 ETH），因此不視為已支付，權益卡未領取。",
      payVerifyUnavailable: "目前無法驗證支付，系統會自動再次檢查。",
      noticesKicker: "說明",
      noticeTrading: "我們將在權益卡發放完成後，並提交 OpenSea 分配稀有度，完成後我們將開啟交易。",
      noticeRefund: "領取權益卡所支付的 0.25 ETH，將於交易正式開啟時全額退還。",
      noticeDeadline: "權益卡領取將於美國東部時間 2027 年 1 月 2 日上午 11:00 截止。逾期未領取的權益卡將被銷毀。",
      noticeRarity: "#1–#188 是 Zipcy 在此系列做的高定版 NFT 藝術，將為最高等級；其餘 8700 張將由 OpenSea 團隊進行分配稀有度。",
      connect: "連接錢包",
      switchBtn: "切換至以太坊主網",
      claimed: "已領取",
      needWallet: "請連接以太坊錢包。",
      checking: "正在確認此錢包…",
      connected: "已連接 {addr}",
      eligible: "可以支付 0.25 ETH 領取權益卡。",
      notHolder: "",
      lostHolder: "此錢包已不再持有 Super Zipcy，因此不顯示權益卡。",
      wrongChain: "請將錢包切換至以太坊主網。",
      noWallet: "此瀏覽器未找到以太坊錢包。請在裝有以太坊錢包的瀏覽器中開啟此頁面。",
      connectFailed: "錢包無法連接。",
      lookupFailed: "目前無法確認持有狀態，請稍後再試。",
      claimingStatus: "正在領取權益卡…",
      claimedLine: "由 {addr} 支付 0.25 ETH 並經驗證後領取。此錢包持有 Super Zipcy 期間會顯示此卡。",
      backLabel: "權益卡",
      cardAlt: "Super Zipcy 權益卡，持有者憑證",
      benefitsKicker: "權益卡說明",
      benefitsTitle: "權益卡權益",
      benefitsIntro: "權益卡是以下官方持有者權益的憑證。",
      b1t: "後續輪次白名單",
      b1d: "作為後續輪次白名單的憑證，並包含未來項目的白名單優先權。",
      b2t: "官方周邊優先權",
      b2d: "享有官方周邊優先權，包含授權周邊與藝術版畫。",
      b3t: "官方空投",
      b3d: "作為官方空投的憑證，包含 12 月 25 日的持有者空投。",
      b4t: "官方活動",
      b4d: "作為官方活動的憑證，包含線上與線下私人活動。",
      b5t: "私人社群",
      b5d: "為持有者保留的專屬空間。",
      b6t: "其他官方權益",
      b6d: "作為其他官方權益的憑證。",
      benefitsNote: "每個錢包發放一張權益卡。",
      back: "返回官方網站",
      flipToBack: "查看背面",
      flipToFront: "查看正面",
      cardBackAlt: "Super Zipcy 權益卡背面",
      cardImg: "img/utility-card-front-zh.webp?v=1",
      cardBackImg: "img/utility-card-back-zh.webp?v=1",
    },
  };

  const state = {
    locale: "en",
    account: null,
    chainOk: false,
    balance: null, // null = unknown, number = balanceOf result
    lookupError: false,
    checking: false,
    claiming: false,
    message: null, // transient message key
    pay: "idle", // idle | sending | pending | verifying
    payNote: null, // payment status message key
    payTone: "",
    seq: 0,
    watch: 0, // invalidates pending-payment watchers
  };
  const els = {};
  let claimTimer = 0;
  let countdownTimer = 0;
  let claimWasOpen = null;

  function claimEnded() {
    return Date.now() >= CLAIM_CLOSE_AT;
  }
  function claimOpen() {
    return Date.now() >= CLAIM_OPEN_AT && !claimEnded();
  }
  function pad2(n) {
    return (n < 10 ? "0" : "") + n;
  }
  function tickCountdown() {
    const box = els.countdown;
    if (!box) return;
    const now = Date.now();
    const beforeOpen = now < CLAIM_OPEN_AT;
    const ended = now >= CLAIM_CLOSE_AT;
    const counting = !ended;
    const target = beforeOpen ? CLAIM_OPEN_AT : CLAIM_CLOSE_AT;
    const left = target - now;
    box.setAttribute("data-state", ended ? "ended" : beforeOpen ? "waiting" : "closing");
    els.cdLabel.hidden = !counting;
    els.cdClock.hidden = !counting;
    if (els.cdNote) els.cdNote.hidden = beforeOpen || ended;
    els.cdOpen.hidden = !ended;
    if (counting) {
      const total = Math.max(0, Math.ceil(left / 1000));
      const days = Math.floor(total / 86400);
      els.cdD.textContent = pad2(days);
      els.cdH.textContent = pad2(Math.floor((total % 86400) / 3600));
      els.cdM.textContent = pad2(Math.floor((total % 3600) / 60));
      els.cdS.textContent = pad2(total % 60);
    }
    const open = claimOpen();
    if (claimWasOpen !== open) {
      claimWasOpen = open;
      // Unlock (or lock) the payment button without a reload when the state changes.
      if (els.btnPay) renderPay();
      if (typeof render === "function") render();
    }
    if (ended && countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = 0;
    }
  }

  function t() {
    return COPY[state.locale] || COPY.en;
  }
  function fmt(s, map) {
    return String(s).replace(/\{(\w+)\}/g, (_, k) => (map[k] != null ? map[k] : ""));
  }
  function shortAddr(a) {
    return a.slice(0, 6) + "…" + a.slice(-4);
  }
  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function detectLocale() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (COPY[saved]) return saved;
      if (saved === "zh-Hant") return "zh-TW";
    } catch (_) {}
    const langs = navigator.languages || [navigator.language || "en"];
    for (const lang of langs) {
      const l = String(lang).toLowerCase();
      if (l.startsWith("ko")) return "ko";
      if (l.startsWith("zh")) return "zh-TW";
    }
    return "en";
  }

  function readStore(key) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || "{}");
      return v && typeof v === "object" ? v : {};
    } catch (_) {
      return {};
    }
  }
  function writeStore(key, store) {
    try {
      localStorage.setItem(key, JSON.stringify(store));
    } catch (_) {}
  }
  // A wallet counts as claimed only if it has a payment that was verified on chain.
  function hasClaimed(addr) {
    if (!addr) return false;
    const rec = readStore(PAY_STORE)[addr.toLowerCase()];
    return !!(rec && typeof rec === "object" && typeof rec.tx === "string" && /^0x[0-9a-fA-F]{64}$/.test(rec.tx));
  }
  function rememberPayment(addr, tx) {
    const key = addr.toLowerCase();
    const store = readStore(PAY_STORE);
    store[key] = {
      tx: tx.hash,
      from: tx.from,
      to: tx.to,
      value: tx.value,
      block: tx.block,
      at: new Date().toISOString(),
    };
    writeStore(PAY_STORE, store);
    clearPending(addr);
  }
  function readPending(addr) {
    if (!addr) return null;
    const h = readStore(PENDING_STORE)[addr.toLowerCase()];
    return typeof h === "string" && /^0x[0-9a-fA-F]{64}$/.test(h) ? h : null;
  }
  function rememberPending(addr, hash) {
    const store = readStore(PENDING_STORE);
    store[addr.toLowerCase()] = hash;
    writeStore(PENDING_STORE, store);
  }
  function clearPending(addr) {
    const store = readStore(PENDING_STORE);
    delete store[addr.toLowerCase()];
    writeStore(PENDING_STORE, store);
  }

  function isHolder() {
    return !!(state.account && state.chainOk && typeof state.balance === "number" && state.balance > 0);
  }
  function showCard() {
    return isHolder() && hasClaimed(state.account) && !state.claiming;
  }
  function sameAddr(a, b) {
    return typeof a === "string" && typeof b === "string" && a.toLowerCase() === b.toLowerCase();
  }
  function busyPaying() {
    return state.pay !== "idle";
  }


  function syncFlipControl() {
    if (!els.btnFlip) return;
    const c = t();
    const flipped = els.stage.classList.contains("is-flipped");
    els.btnFlip.textContent = flipped ? c.flipToFront : c.flipToBack;
    els.btnFlip.setAttribute("aria-pressed", flipped ? "true" : "false");
  }

  function setFlipEnabled(on) {
    if (!els.flipActions) return;
    els.flipActions.hidden = !on;
    if (els.flip) {
      els.flip.classList.toggle("is-flippable", !!on);
      els.flip.tabIndex = on ? 0 : -1;
      els.flip.setAttribute("role", on ? "button" : "presentation");
      els.flip.setAttribute("aria-label", on ? (els.stage.classList.contains("is-flipped") ? t().flipToFront : t().flipToBack) : "");
    }
    if (!on && els.stage) els.stage.classList.remove("is-flipped");
    syncFlipControl();
  }

  function toggleFlip() {
    if (!els.flipActions || els.flipActions.hidden || state.claiming) return;
    els.stage.classList.toggle("is-flipped");
    setFlipEnabled(true);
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
    if (els.cardImg.getAttribute("src") !== c.cardImg) els.cardImg.setAttribute("src", c.cardImg);
    els.cardImg.alt = c.cardAlt;
    if (els.cardBackImg && els.cardBackImg.getAttribute("src") !== c.cardBackImg) els.cardBackImg.setAttribute("src", c.cardBackImg);
    if (els.cardBackImg) els.cardBackImg.alt = c.cardBackAlt;
    syncFlipControl();
    render();
  }

  function render() {
    const c = t();
    const line = els.walletLine;
    let text = "";
    let tone = "";

    if (state.message) {
      text = c[state.message] || "";
      tone = "is-warn";
    } else if (state.checking) {
      text = c.checking;
    } else if (!state.account) {
      text = c.needWallet;
    } else if (!state.chainOk) {
      text = fmt(c.connected, { addr: shortAddr(state.account) }) + " — " + c.wrongChain;
      tone = "is-warn";
    } else if (state.lookupError) {
      text = fmt(c.connected, { addr: shortAddr(state.account) }) + " — " + c.lookupFailed;
      tone = "is-warn";
    } else if (!isHolder()) {
      const why = hasClaimed(state.account) ? c.lostHolder : c.notHolder;
      text = fmt(c.connected, { addr: shortAddr(state.account) });
      if (why) text += " — " + why;
      tone = "is-warn";
    } else if (state.claiming) {
      text = fmt(c.connected, { addr: shortAddr(state.account) }) + " — " + c.claimingStatus;
    } else if (hasClaimed(state.account)) {
      text = fmt(c.connected, { addr: shortAddr(state.account) });
      tone = "is-ok";
    } else {
      text = fmt(c.connected, { addr: shortAddr(state.account) }) + (claimOpen() ? " — " + c.eligible : "");
      tone = "is-ok";
    }
    line.textContent = text;
    line.classList.toggle("is-warn", tone === "is-warn");
    line.classList.toggle("is-ok", tone === "is-ok");

    // Connect button
    els.btnConnect.textContent = state.account ? fmt(c.connected, { addr: shortAddr(state.account) }) : c.connect;

    // Switch chain button
    els.btnSwitch.hidden = !(state.account && !state.chainOk);

    renderPay();

    // Stage + benefits: only for a holder whose wallet has claimed.
    const visible = showCard();
    if (!visible && !state.claiming) {
      els.stage.hidden = true;
      els.benefits.hidden = true;
      els.stage.classList.remove("is-revealed", "is-settled", "is-instant", "is-flipped");
      setFlipEnabled(false);
    }
    if (visible && els.stage.hidden) {
      // Returning holder: show the card directly, without replaying the effect.
      els.stage.classList.remove("is-claiming");
      els.stage.classList.add("is-instant", "is-revealed", "is-settled");
      els.stage.hidden = false;
      els.benefits.hidden = false;
      els.benefits.classList.remove("is-entering");
      setFlipEnabled(true);
    }
    if (visible) {
      els.claimedLine.textContent = fmt(c.claimedLine, { addr: shortAddr(state.account) });
    }
    if (state.claiming) {
      els.stageStatus.textContent = c.claimingStatus;
    }
  }

  function renderPay() {
    const c = t();
    const claimed = !!(state.account && hasClaimed(state.account));
    // Hide the payment panel once this wallet has a verified payment (card shown, or hidden because it no longer holds).
    els.payPanel.hidden = claimed || state.claiming;
    const pendingHash = readPending(state.account);
    const beforeOpen = !claimOpen();
    const ended = claimEnded();
    const canPay =
      isHolder() && !claimed && !state.checking && !state.claiming && !busyPaying() && !pendingHash && !beforeOpen;
    let label = c.pay;
    if (state.pay === "sending") label = c.paySending;
    else if (state.pay === "pending" || pendingHash) label = c.payPendingBtn;
    else if (state.pay === "verifying") label = c.payCheckingBtn;
    els.btnPay.textContent = label;
    els.btnPay.disabled = !canPay;
    els.btnPay.classList.toggle("btn-gold", canPay);
    els.btnPay.classList.toggle("btn-disabled", !canPay);

    let text = "";
    let tone = state.payTone || "";
    if (state.payNote) text = c[state.payNote] || "";
    else if (pendingHash && state.pay === "idle") text = c.payPendingStatus;
    else if (ended && !claimed && !pendingHash) text = c.cdOpen;
    else if (!state.account && !claimed) text = c.payLocked;
    if (ended && !claimed && !pendingHash) tone = "is-warn";
    els.payStatus.textContent = text;
    els.payStatus.classList.toggle("is-warn", tone === "is-warn");
    els.payStatus.classList.toggle("is-ok", tone === "is-ok");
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
  async function balanceOf(owner) {
    const data = "0x70a08231" + encodeAddr(owner).slice(2);
    const result = await rpc("eth_call", [{ to: CONTRACT, data }, "latest"]);
    return Number(BigInt(result));
  }

  async function refreshHolder() {
    const seq = ++state.seq;
    state.balance = null;
    state.lookupError = false;
    if (!state.account || !state.chainOk) {
      state.checking = false;
      render();
      return;
    }
    state.checking = true;
    render();
    try {
      const bal = await balanceOf(state.account);
      if (seq !== state.seq) return;
      state.balance = bal;
    } catch (_) {
      if (seq !== state.seq) return;
      state.balance = null;
      state.lookupError = true;
    }
    state.checking = false;
    render();
    resumePending();
  }

  function getEthereum() {
    return window.ethereum;
  }

  async function readChain(eth) {
    const chain = await eth.request({ method: "eth_chainId" });
    return String(chain).toLowerCase() === CHAIN_ID_HEX;
  }

  async function connect() {
    state.message = null;
    const eth = getEthereum();
    if (!eth) {
      state.message = "noWallet";
      render();
      return;
    }
    try {
      const acc = await eth.request({ method: "eth_requestAccounts" });
      state.account = acc && acc[0] ? acc[0] : null;
      state.chainOk = await readChain(eth);
      if (state.account && !state.chainOk) {
        try {
          await eth.request({ method: "wallet_switchEthereumChain", params: [{ chainId: CHAIN_ID_HEX }] });
          state.chainOk = await readChain(eth);
        } catch (_) {}
      }
      await refreshHolder();
    } catch (_) {
      state.message = "connectFailed";
      render();
    }
  }

  async function switchChain() {
    const eth = getEthereum();
    if (!eth) return;
    try {
      await eth.request({ method: "wallet_switchEthereumChain", params: [{ chainId: CHAIN_ID_HEX }] });
    } catch (_) {}
    try {
      state.chainOk = await readChain(eth);
    } catch (_) {}
    await refreshHolder();
  }

  async function restoreSession() {
    const eth = getEthereum();
    if (!eth || !eth.request) return;
    try {
      const acc = await eth.request({ method: "eth_accounts" });
      if (!acc || !acc[0]) return;
      state.account = acc[0];
      state.chainOk = await readChain(eth);
      await refreshHolder();
    } catch (_) {}
  }

  function delay(ms) {
    return new Promise((resolve) => {
      claimTimer = setTimeout(resolve, ms);
    });
  }

  // ---------- Payment ----------

  function isUserRejection(err) {
    if (!err) return false;
    const code = err.code != null ? err.code : err.data && err.data.code;
    if (code === 4001 || code === "4001" || code === "ACTION_REJECTED") return true;
    const msg = String(err.message || "").toLowerCase();
    return msg.includes("user rejected") || msg.includes("user denied") || msg.includes("rejected the request");
  }

  function setPayNote(key, tone) {
    state.payNote = key;
    state.payTone = tone || "";
  }

  // Ask every RPC; prefer a non-null answer so one lagging node does not hide a mined transaction.
  async function rpcLookup(method, params) {
    let sawAnswer = false;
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
        sawAnswer = true;
        if (json.result != null) return { found: true, result: json.result };
      } catch (err) {
        last = err;
      }
    }
    if (sawAnswer) return { found: false, result: null };
    throw last || new Error("rpc failed");
  }

  let mainnetRpcChecked = false;
  async function rpcIsMainnet() {
    if (mainnetRpcChecked) return true;
    const id = await rpc("eth_chainId", []);
    if (String(id).toLowerCase() !== CHAIN_ID_HEX) return false;
    mainnetRpcChecked = true;
    return true;
  }

  // Returns { state: "pending" | "paid" | "failed" | "mismatch", tx? }
  async function verifyPayment(hash, account) {
    if (!(await rpcIsMainnet())) return { state: "mismatch" };
    const r = await rpcLookup("eth_getTransactionReceipt", [hash]);
    if (!r.found) return { state: "pending" };
    const receipt = r.result;
    if (!receipt || typeof receipt !== "object") return { state: "pending" };
    if (receipt.blockNumber == null) return { state: "pending" };
    const status = receipt.status == null ? null : String(receipt.status).toLowerCase();
    if (status !== "0x1" && status !== "0x01") return { state: "failed" };

    const t = await rpcLookup("eth_getTransactionByHash", [hash]);
    if (!t.found || !t.result) return { state: "pending" };
    const tx = t.result;
    if (tx.blockNumber == null) return { state: "pending" };
    if (tx.chainId != null && String(tx.chainId).toLowerCase() !== CHAIN_ID_HEX) return { state: "mismatch" };

    const from = tx.from || receipt.from;
    const to = tx.to || receipt.to;
    let value;
    try {
      value = BigInt(tx.value);
    } catch (_) {
      return { state: "mismatch" };
    }
    if (!sameAddr(from, account)) return { state: "mismatch" };
    if (!sameAddr(to, PAY_TO)) return { state: "mismatch" };
    if (value < PAY_WEI) return { state: "mismatch" };
    if (receipt.from && !sameAddr(receipt.from, account)) return { state: "mismatch" };
    if (receipt.to && !sameAddr(receipt.to, PAY_TO)) return { state: "mismatch" };
    return {
      state: "paid",
      tx: { hash, from, to, value: value.toString(), block: receipt.blockNumber },
    };
  }

  // Watch a submitted transaction until it is mined, then verify it.
  async function watchPayment(account, hash) {
    const watch = ++state.watch;
    state.pay = "pending";
    setPayNote("payPendingStatus", "");
    render();
    for (;;) {
      let outcome;
      try {
        outcome = await verifyPayment(hash, account);
      } catch (_) {
        outcome = { state: "unavailable" };
      }
      if (watch !== state.watch || !sameAddr(state.account, account)) return;
      if (outcome.state === "pending" || outcome.state === "unavailable") {
        state.pay = "pending";
        setPayNote(outcome.state === "unavailable" ? "payVerifyUnavailable" : "payPendingStatus", outcome.state === "unavailable" ? "is-warn" : "");
        render();
        await new Promise((resolve) => setTimeout(resolve, POLL_MS));
        if (watch !== state.watch || !sameAddr(state.account, account)) return;
        continue;
      }
      if (outcome.state === "paid") {
        state.pay = "verifying";
        setPayNote("payVerifyingStatus", "");
        render();
        // Re-check holder status before treating the payment as a claim.
        try {
          state.balance = await balanceOf(account);
          state.lookupError = false;
        } catch (_) {
          state.lookupError = true;
        }
        if (watch !== state.watch || !sameAddr(state.account, account)) return;
        rememberPayment(account, outcome.tx);
        state.pay = "idle";
        setPayNote(null, "");
        if (isHolder()) {
          await reveal(account);
        } else {
          render();
        }
        return;
      }
      // failed or mismatch: not paid, clear the pending record so the holder can try again.
      clearPending(account);
      state.pay = "idle";
      setPayNote(outcome.state === "failed" ? "payFailed" : "payMismatch", "is-warn");
      render();
      return;
    }
  }

  function resumePending() {
    if (!state.account || hasClaimed(state.account) || busyPaying()) return;
    const hash = readPending(state.account);
    if (hash) watchPayment(state.account, hash);
  }

  async function pay() {
    if (!claimOpen()) {
      tickCountdown();
      renderPay();
      return;
    }
    if (busyPaying() || state.claiming || !isHolder() || hasClaimed(state.account) || readPending(state.account)) return;
    const eth = getEthereum();
    if (!eth) {
      state.message = "noWallet";
      render();
      return;
    }
    const account = state.account;
    state.pay = "sending";
    setPayNote("paySendingStatus", "");
    state.message = null;
    render();

    // Confirm the wallet is still on mainnet and still a holder right before asking for payment.
    try {
      state.chainOk = await readChain(eth);
      if (state.chainOk) state.balance = await balanceOf(account);
    } catch (_) {}
    if (!sameAddr(state.account, account) || !isHolder()) {
      state.pay = "idle";
      setPayNote(null, "");
      render();
      return;
    }
    if (!claimOpen()) {
      state.pay = "idle";
      setPayNote(null, "");
      render();
      return;
    }

    let hash;
    try {
      hash = await eth.request({
        method: "eth_sendTransaction",
        params: [{ from: account, to: PAY_TO, value: PAY_VALUE_HEX, chainId: CHAIN_ID_HEX }],
      });
    } catch (err) {
      if (!sameAddr(state.account, account)) return;
      state.pay = "idle";
      setPayNote(isUserRejection(err) ? "payRejected" : "paySendFailed", "is-warn");
      render();
      return;
    }
    if (typeof hash !== "string" || !/^0x[0-9a-fA-F]{64}$/.test(hash)) {
      state.pay = "idle";
      setPayNote("paySendFailed", "is-warn");
      render();
      return;
    }
    // Wallet approval only means the transaction was submitted. Record it as pending and verify on chain.
    rememberPending(account, hash);
    if (!sameAddr(state.account, account)) {
      state.pay = "idle";
      render();
      return;
    }
    await watchPayment(account, hash);
  }

  async function reveal(account) {
    if (state.claiming || !isHolder() || !hasClaimed(account) || !sameAddr(state.account, account)) return;
    state.claiming = true;
    state.message = null;

    // Start the 10-second reveal right away, and re-check ownership while it plays.
    const reduced = reducedMotion();
    const startedAt = performance.now();
    const recheck = balanceOf(account).then(
      (bal) => ({ ok: true, bal }),
      () => ({ ok: false })
    );
    els.benefits.hidden = true;
    els.stage.hidden = false;
    els.stage.classList.remove("is-revealed", "is-settled", "is-instant", "is-claiming");
    void els.stage.offsetWidth;
    els.stage.classList.remove("is-flipped");
    els.stage.classList.add("is-claiming");
    setFlipEnabled(false);
    render();
    els.stage.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });

    const checked = await recheck;
    if (state.account !== account) {
      state.claiming = false;
      els.stage.classList.remove("is-claiming");
      render();
      return;
    }
    if (checked.ok) {
      state.balance = checked.bal;
    } else {
      state.lookupError = true;
      state.balance = null;
    }
    if (!isHolder() || !state.chainOk) {
      state.claiming = false;
      els.stage.classList.remove("is-claiming");
      render();
      return;
    }

    const total = reduced ? REDUCED_MS : CLAIM_MS;
    // Confirm ownership again near the end, so the reveal is not delayed by the network.
    const untilRecheck = Math.max(0, total - 1800 - (performance.now() - startedAt));
    await delay(untilRecheck);
    const finalCheck = balanceOf(account).then(
      (bal) => ({ ok: true, bal }),
      () => ({ ok: false })
    );
    const remaining = Math.max(0, total - (performance.now() - startedAt));
    await delay(remaining);
    const final = await finalCheck;
    if (final.ok) state.balance = final.bal;

    // If the wallet changed or left mainnet during the effect, do not complete.
    if (state.account !== account || !state.chainOk) {
      state.claiming = false;
      els.stage.classList.remove("is-claiming");
      render();
      return;
    }
    if (state.account !== account || !isHolder()) {
      state.claiming = false;
      els.stage.classList.remove("is-claiming");
      render();
      return;
    }

    els.stage.classList.remove("is-claiming");
    els.stage.classList.add("is-revealed");
    state.claiming = false;
    setFlipEnabled(true);
    els.benefits.hidden = false;
    els.benefits.classList.add("is-entering");
    render();
    setTimeout(() => els.stage.classList.add("is-settled"), 1300);
  }

  function resetAccount(next) {
    clearTimeout(claimTimer);
    state.account = next;
    state.balance = null;
    state.lookupError = false;
    state.claiming = false;
    state.message = null;
    state.pay = "idle";
    state.payNote = null;
    state.payTone = "";
    state.seq++;
    state.watch++;
    els.stage.classList.remove("is-claiming");
  }

  function init() {
    els.btnConnect = document.getElementById("btn-connect");
    els.btnSwitch = document.getElementById("btn-switch");
    els.btnPay = document.getElementById("btn-pay");
    els.countdown = document.getElementById("card-countdown");
    els.cdLabel = document.getElementById("card-cd-label");
    els.cdClock = document.getElementById("card-cd-clock");
    els.cdNote = document.getElementById("card-cd-note");
    els.cdD = document.getElementById("card-cd-d");
    els.cdOpen = document.getElementById("card-cd-open");
    els.cdH = document.getElementById("card-cd-h");
    els.cdM = document.getElementById("card-cd-m");
    els.cdS = document.getElementById("card-cd-s");
    els.payPanel = document.getElementById("pay-panel");
    els.payStatus = document.getElementById("pay-status");
    els.walletLine = document.getElementById("wallet-line");
    els.stage = document.getElementById("stage");
    els.stageStatus = document.getElementById("stage-status");
    els.cardImg = document.getElementById("card-img");
    els.cardBackImg = document.getElementById("card-back-img");
    els.flip = document.getElementById("flip");
    els.btnFlip = document.getElementById("btn-flip");
    els.flipActions = document.getElementById("flip-actions");
    els.benefits = document.getElementById("benefits");
    els.claimedLine = document.getElementById("claimed-line");

    ["en", "ko", "zh"].forEach((l) => {
      const im = new Image();
      im.src = "img/utility-card-front-" + l + ".webp?v=1";
      const back = new Image();
      back.src = "img/utility-card-back-" + l + ".webp?v=1";
    });

    setLocale(detectLocale());

    document.querySelectorAll(".lang-switch-panel button").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLocale(btn.getAttribute("data-lang"));
        document.querySelector(".lang-switch")?.removeAttribute("open");
      });
    });
    document.addEventListener("click", (e) => {
      const sw = document.querySelector(".lang-switch");
      if (sw && sw.open && !sw.contains(e.target)) sw.removeAttribute("open");
    });
    els.btnConnect.addEventListener("click", connect);
    els.btnSwitch.addEventListener("click", switchChain);
    els.btnPay.addEventListener("click", pay);
    els.btnFlip.addEventListener("click", toggleFlip);
    els.flip.addEventListener("click", toggleFlip);
    els.flip.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    });

    const eth = getEthereum();
    if (eth && eth.on) {
      eth.on("accountsChanged", (acc) => {
        const next = acc && acc[0] ? acc[0] : null;
        if (state.pay === "sending" && next && sameAddr(next, state.account)) return;
        resetAccount(next);
        render();
        if (next) {
          readChain(eth)
            .then((ok) => {
              state.chainOk = ok;
              return refreshHolder();
            })
            .catch(() => render());
        }
      });
      eth.on("chainChanged", () => {
        if (state.claiming) resetAccount(state.account);
        if (!state.account) return;
        readChain(eth)
          .then((ok) => {
            state.chainOk = ok;
            return refreshHolder();
          })
          .catch(() => render());
      });
    }
    tickCountdown();
    if (!claimEnded() && !countdownTimer) countdownTimer = setInterval(tickCountdown, 1000);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) tickCountdown();
    });
    restoreSession();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
