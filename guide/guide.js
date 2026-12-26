/* Super Zipcy trading guide: English, 한국어, 繁體中文.
   Uses the same language storage key as the rest of the site. */
(() => {
  const STORAGE_KEY = "super-zepcy-lang";

  const COPY = {
    en: {
      htmlLang: "en",
      locale: "en",
      short: "EN",
      docTitle: "Super Zipcy — Trading Guide",
      skip: "Skip to the guide",
      navHome: "Official site",
      navUnrevealed: "Unrevealed",
      navOpen: "Open artwork",
      navGuide: "Trading guide",
      kicker: "Trading guide",
      title: "How to trade Super Zipcy on OpenSea",
      lead: "Trading is about to open. This guide explains how to buy and sell Super Zipcy on OpenSea, and how to protect your wallet while you do it.",
      tocBefore: "Before you start",
      tocOpen: "Open OpenSea",
      tocVerify: "Verify the collection",
      tocBuy: "Buy",
      tocSell: "Sell",
      tocWallet: "Protect your wallet",
      beforeTitle: "Before you start",
      before1: "Super Zipcy is on Ethereum mainnet. Make sure your wallet is set to Ethereum Mainnet.",
      before2: "Use the wallet that holds your Super Zipcy when you sell. When you buy, the NFT goes to the wallet you connect.",
      before3: "Keep a little ETH in the wallet for gas, the network fee paid on each transaction.",
      openTitle: "Open OpenSea",
      open1: "Go to OpenSea from the link on this page, or type opensea.io yourself in the address bar. Check that the address is opensea.io.",
      open2: "Do not open OpenSea from a link sent in a private message, email, or comment.",
      open3: "Connect the wallet that holds your Super Zipcy, or the wallet you want to buy with. Connecting only lets OpenSea see your address. It should never ask for your seed phrase or private key.",
      open4: "Check that the wallet is on Ethereum Mainnet.",
      openSeaCta: "Open opensea.io",
      verifyTitle: "Verify the official collection",
      verify1: "Start from this official website, then open OpenSea and find the Super Zipcy collection.",
      verify2: "Open the collection details and check that it is the official Super Zipcy collection. On OpenSea this collection is shown as “Super Zepcy”.",
      verify3: "If you search instead, search OpenSea for “Super Zipcy”, then check the collection details before you buy or sell.",
      verify4: "Be careful of collections with a similar name. If a page does not look like it came from the official Super Zipcy links, leave it and start again from this website.",
      collectionCta: "Super Zipcy collection on OpenSea",
      verifyNote: "Links sent in private messages can be faked. Use the links on this official website.",
      buyTitle: "How to buy",
      buy1: "Open the item you want to buy.",
      buy2: "Check the price, the fees shown, and that the item belongs to the official Super Zipcy collection.",
      buy3: "Choose Buy now, or make an offer if you prefer.",
      buy4: "Review the request in your wallet: the amount, the network (Ethereum Mainnet), and what the transaction does. Then confirm.",
      buy5: "Wait for the transaction to be confirmed. The NFT will then appear in the wallet you connected.",
      sellTitle: "How to sell",
      sell1: "Connect the wallet that holds your Super Zipcy and open the item, from the collection or from your OpenSea profile.",
      sell2: "Choose List for sale, or accept an offer you are happy with.",
      sell3: "Set your price and how long the listing lasts.",
      sell4: "Review the signature request in your wallet before you sign.",
      sellNote1: "A listing signature is not the same as giving away your NFT. It publishes your offer to sell at the price you set. The NFT stays in your wallet until a buyer purchases it.",
      sellNote2: "The first time you list from a collection, OpenSea may ask you to approve the marketplace to transfer items from that collection when they sell. Approve only if you started the listing yourself. If a request asks you to approve all of your NFTs or to transfer an asset, and you did not start that action, reject it.",
      walletTitle: "Protect your wallet",
      wallet1: "Never share your seed phrase or private key with anyone. The Super Zipcy team will never ask for them.",
      wallet2: "Check the website address before you connect your wallet. Start from superzipcy.fun or type opensea.io yourself. Do not use links from private messages.",
      wallet3: "Read every wallet prompt before you sign or confirm. Check what it does, the amount, and the address involved.",
      wallet4: "Reject requests to approve all NFTs, or to transfer assets, if you did not start that action.",
      wallet5: "Beware of fake support accounts and fake collection pages. Official support will not message you first and ask you to sign.",
      wallet6: "Keep a little ETH in your wallet for gas.",
      back: "Back to the official site",
    },
    ko: {
      htmlLang: "ko",
      locale: "ko",
      short: "한국어",
      docTitle: "Super Zipcy — 거래 가이드",
      skip: "가이드로 건너뛰기",
      navHome: "공식 사이트",
      navUnrevealed: "미공개",
      navOpen: "작품 공개",
      navGuide: "거래 가이드",
      kicker: "거래 가이드",
      title: "OpenSea에서 Super Zipcy 거래하는 방법",
      lead: "거래 오픈이 곧 시작됩니다. 이 가이드는 OpenSea에서 Super Zipcy를 사고파는 방법과, 거래하는 동안 지갑을 보호하는 방법을 안내합니다.",
      tocBefore: "시작하기 전에",
      tocOpen: "OpenSea 열기",
      tocVerify: "컬렉션 확인",
      tocBuy: "구매",
      tocSell: "판매",
      tocWallet: "지갑 보호",
      beforeTitle: "시작하기 전에",
      before1: "Super Zipcy는 이더리움 메인넷에 있습니다. 지갑의 네트워크가 Ethereum Mainnet으로 설정되어 있는지 확인하세요.",
      before2: "판매할 때는 Super Zipcy를 보유한 지갑을 사용하세요. 구매할 때는 연결한 지갑으로 NFT가 들어옵니다.",
      before3: "가스비(거래마다 내는 네트워크 수수료)를 위해 지갑에 ETH를 조금 남겨 두세요.",
      openTitle: "OpenSea 열기",
      open1: "이 페이지의 링크로 OpenSea에 들어가거나, 주소창에 opensea.io를 직접 입력하세요. 주소가 opensea.io인지 확인하세요.",
      open2: "개인 메시지, 이메일, 댓글로 받은 링크로 OpenSea를 열지 마세요.",
      open3: "Super Zipcy를 보유한 지갑, 또는 구매에 사용할 지갑을 연결하세요. 연결은 OpenSea가 지갑 주소를 볼 수 있게 할 뿐입니다. 시드 문구나 개인 키를 요구해서는 안 됩니다.",
      open4: "지갑이 Ethereum Mainnet에 연결되어 있는지 확인하세요.",
      openSeaCta: "opensea.io 열기",
      verifyTitle: "공식 컬렉션인지 확인하기",
      verify1: "이 공식 웹사이트에서 시작한 뒤, OpenSea를 열고 Super Zipcy 컬렉션을 찾으세요.",
      verify2: "컬렉션 상세 정보를 열고 공식 Super Zipcy 컬렉션인지 확인하세요. OpenSea에서는 이 컬렉션이 “Super Zepcy”로 표시됩니다.",
      verify3: "직접 검색하려면 OpenSea에서 “Super Zipcy”를 검색한 뒤, 사고팔기 전에 컬렉션 상세 정보를 확인하세요.",
      verify4: "비슷한 이름을 쓰는 컬렉션을 조심하세요. 공식 Super Zipcy 링크에서 들어온 페이지처럼 보이지 않으면, 그 페이지에서 나가 이 웹사이트에서 다시 시작하세요.",
      collectionCta: "OpenSea의 Super Zipcy 컬렉션",
      verifyNote: "개인 메시지로 받은 링크는 위조될 수 있습니다. 이 공식 웹사이트의 링크를 사용하세요.",
      buyTitle: "구매 방법",
      buy1: "구매하려는 작품을 여세요.",
      buy2: "가격과 표시된 수수료를 확인하고, 그 작품이 공식 Super Zipcy 컬렉션에 속하는지 확인하세요.",
      buy3: "Buy now(바로 구매)를 선택하거나, 원하면 오퍼를 넣으세요.",
      buy4: "지갑에 표시된 요청을 확인하세요. 금액, 네트워크(Ethereum Mainnet), 거래가 하는 일을 살펴본 뒤 확인하세요.",
      buy5: "거래가 확인될 때까지 기다리세요. 그러면 연결한 지갑에 NFT가 들어옵니다.",
      sellTitle: "판매 방법",
      sell1: "Super Zipcy를 보유한 지갑을 연결하고, 컬렉션이나 OpenSea 프로필에서 작품을 여세요.",
      sell2: "List for sale(판매 등록)를 선택하거나, 마음에 드는 오퍼를 수락하세요.",
      sell3: "가격과 판매 등록 기간을 설정하세요.",
      sell4: "서명하기 전에 지갑의 서명 요청을 확인하세요.",
      sellNote1: "판매 등록 서명은 NFT를 넘겨주는 것과 다릅니다. 설정한 가격에 팔겠다는 제안을 게시하는 것입니다. 구매자가 사기 전까지 NFT는 지갑에 그대로 있습니다.",
      sellNote2: "컬렉션의 작품을 처음 판매 등록할 때, OpenSea가 판매 시 해당 컬렉션의 작품을 이전할 수 있도록 마켓플레이스를 승인해 달라고 요청할 수 있습니다. 직접 판매 등록을 시작한 경우에만 승인하세요. 요청이 모든 NFT 승인을 요구하거나 자산을 이전하라고 하는데, 직접 시작한 작업이 아니라면 거절하세요.",
      walletTitle: "지갑 보호하기",
      wallet1: "시드 문구나 개인 키를 누구와도 공유하지 마세요. Super Zipcy 팀은 절대 이를 요구하지 않습니다.",
      wallet2: "지갑을 연결하기 전에 웹사이트 주소를 확인하세요. superzipcy.fun에서 시작하거나 opensea.io를 직접 입력하세요. 개인 메시지로 받은 링크는 사용하지 마세요.",
      wallet3: "서명하거나 확인하기 전에 지갑의 모든 요청을 읽으세요. 무엇을 하는지, 금액, 관련 주소를 확인하세요.",
      wallet4: "직접 시작하지 않은 작업인데 모든 NFT 승인이나 자산 이전을 요구하면 거절하세요.",
      wallet5: "가짜 고객지원 계정과 가짜 컬렉션 페이지를 조심하세요. 공식 지원팀은 먼저 메시지를 보내 서명을 요구하지 않습니다.",
      wallet6: "가스비를 위해 지갑에 ETH를 조금 남겨 두세요.",
      back: "공식 사이트로 돌아가기",
    },
    "zh-TW": {
      htmlLang: "zh-Hant",
      locale: "zh-TW",
      short: "繁體",
      docTitle: "Super Zipcy — 交易教程",
      skip: "跳至教程",
      navHome: "官方網站",
      navUnrevealed: "尚未開圖",
      navOpen: "開圖",
      navGuide: "交易教程",
      kicker: "交易教程",
      title: "如何在 OpenSea 交易 Super Zipcy",
      lead: "交易即將開放。本教程說明如何在 OpenSea 買賣 Super Zipcy，以及交易時如何保護你的錢包。",
      tocBefore: "開始之前",
      tocOpen: "開啟 OpenSea",
      tocVerify: "核對系列",
      tocBuy: "購買",
      tocSell: "出售",
      tocWallet: "保護錢包",
      beforeTitle: "開始之前",
      before1: "Super Zipcy 在以太坊主網上。請確認錢包的網路已設為 Ethereum Mainnet。",
      before2: "出售時，請使用持有 Super Zipcy 的錢包。購買時，NFT 會進入你所連接的錢包。",
      before3: "請在錢包中保留少量 ETH，用來支付 Gas（每筆交易的網路手續費）。",
      openTitle: "開啟 OpenSea",
      open1: "請從本頁連結進入 OpenSea，或在網址列自行輸入 opensea.io。請確認網址是 opensea.io。",
      open2: "不要透過私人訊息、電子郵件或留言中的連結開啟 OpenSea。",
      open3: "連接持有 Super Zipcy 的錢包，或你要用來購買的錢包。連接只會讓 OpenSea 看到你的錢包地址，不應要求你提供助記詞或私鑰。",
      open4: "請確認錢包位於 Ethereum Mainnet。",
      openSeaCta: "開啟 opensea.io",
      verifyTitle: "核對是否為官方系列",
      verify1: "請從本官方網站開始，再開啟 OpenSea 並找到 Super Zipcy 系列。",
      verify2: "打開系列詳情，核對它是否為官方 Super Zipcy 系列。在 OpenSea 上，這個系列顯示為「Super Zepcy」。",
      verify3: "如果要自行搜尋，請在 OpenSea 搜尋「Super Zipcy」，並在買賣前核對系列詳情。",
      verify4: "請小心名稱相似的系列。如果某個頁面看起來不是從 Super Zipcy 官方連結進入的，請離開該頁面，並從本網站重新開始。",
      collectionCta: "OpenSea 上的 Super Zipcy 系列",
      verifyNote: "私人訊息中的連結可能是偽造的。請使用本官方網站上的連結。",
      buyTitle: "如何購買",
      buy1: "打開你想購買的作品。",
      buy2: "查看價格與顯示的手續費，並確認該作品屬於官方 Super Zipcy 系列。",
      buy3: "選擇 Buy now（立即購買），或依你的意願出價。",
      buy4: "查看錢包中的請求：金額、網路（Ethereum Mainnet），以及這筆交易會做什麼。確認無誤後再確認。",
      buy5: "等待交易確認。之後 NFT 會出現在你連接的錢包中。",
      sellTitle: "如何出售",
      sell1: "連接持有 Super Zipcy 的錢包，從系列頁面或你的 OpenSea 個人頁面打開作品。",
      sell2: "選擇 List for sale（上架出售），或接受你滿意的出價。",
      sell3: "設定價格與上架期限。",
      sell4: "簽名之前，請查看錢包中的簽名請求。",
      sellNote1: "上架簽名不等於把 NFT 送出。它只是發布你願意以所設價格出售的掛單。在買家購入之前，NFT 仍留在你的錢包中。",
      sellNote2: "第一次上架某個系列的作品時，OpenSea 可能會要求你授權該市場在成交時轉移這個系列的作品。只有在你自己開始上架時才授權。如果請求要你授權全部 NFT，或要轉移資產，而這不是你主動開始的操作，請拒絕。",
      walletTitle: "保護你的錢包",
      wallet1: "絕對不要與任何人分享助記詞或私鑰。Super Zipcy 團隊絕不會向你索取。",
      wallet2: "連接錢包前請檢查網站網址。請從 superzipcy.fun 進入，或自行輸入 opensea.io。不要使用私人訊息中的連結。",
      wallet3: "簽名或確認之前，請閱讀錢包的每一個提示。確認它會做什麼、金額，以及涉及的地址。",
      wallet4: "如果請求要你授權全部 NFT 或轉移資產，而這不是你主動開始的操作，請拒絕。",
      wallet5: "小心假冒的客服帳號與假冒的系列頁面。官方客服不會主動私訊你並要求簽名。",
      wallet6: "請在錢包中保留少量 ETH 以支付 Gas。",
      back: "返回官方網站",
    },
  };

  let locale = "en";

  function detectLocale() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "zh-Hant" || saved === "zh-TW") return "zh-TW";
      if (saved && COPY[saved]) return saved;
    } catch (_) {}
    const langs = navigator.languages || [navigator.language || "en"];
    for (const lang of langs) {
      const l = String(lang).toLowerCase();
      if (l.startsWith("ko")) return "ko";
      if (l.startsWith("zh")) return "zh-TW";
    }
    return "en";
  }

  function setLocale(next, persist) {
    locale = COPY[next] ? next : "en";
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, locale);
      } catch (_) {}
    }
    const c = COPY[locale];
    document.documentElement.lang = c.htmlLang;
    document.documentElement.setAttribute("data-locale", c.locale);
    document.title = c.docTitle;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (c[key]) node.textContent = c[key];
    });
    const sum = document.querySelector(".lang-switch summary");
    if (sum) sum.textContent = c.short;
    document.querySelectorAll(".lang-switch-panel button").forEach((btn) => {
      const on = btn.getAttribute("data-lang") === locale;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  document.querySelectorAll(".lang-switch-panel button").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLocale(btn.getAttribute("data-lang"), true);
      const d = btn.closest("details");
      if (d) d.removeAttribute("open");
    });
  });

  document.addEventListener("click", (e) => {
    const d = document.querySelector(".lang-switch[open]");
    if (d && !d.contains(e.target)) d.removeAttribute("open");
  });

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) setLocale(detectLocale(), false);
  });

  setLocale(detectLocale(), false);
})();
