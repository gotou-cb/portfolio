const labels = [
  "クライアント名",
  "使用ツール",
  "製作時間",
  "担当業務",
  "担当期間",
  "ターゲット",
  "デザイン背景",
  "工夫したポイント",
  "成果",
  "製作工程",
];

// 仮原稿。各作品の行は labels と同じ順序で記載する。
const drafts = {
  chuo: [
    "中央大学",
    "Adobe Illustrator",
    "約90時間",
    "webデザイン、ディレクション",
    "約8週間",
    "進学先を検討する高校生",
    "ボン・ボヤージュをテーマに、大学生活への期待感や新しい一歩を踏み出すイメージを表現しました。イベントへの興味を引くデザインにしました。",
    "複数のキャンパスで開催される日程を整理し、開催場所と日付の関係が分かりやすい構成にしました。",
    "オープンキャンパスの楽しさと開催情報の分かりやすさを両立した特設サイトを制作しました。",
    "構成案 → ビジュアル検討 → TOPデザイン作成 → 下層デザイン作成",
  ],
  medistage: [
    "SBCメディカルグループ",
    "Adobe Illustrator",
    "約70時間",
    "webデザイン",
    "約2週間",
    "求人や働き方の選択肢を探している医師",
    "信頼感とキャリアについて気軽に相談できる導線を意識しました。落ち着いた色調と余白を活かし、安心感と清潔感のあるデザインにまとめました。",
    "求人検索とキャリア相談、それぞれの目的に合わせてボタンを配置しました。直感的に操作できるよう、導線と情報の優先順位を整理しました。",
    "信頼感を保ちながら、求人検索や相談予約へつながるWebサイトを制作しました。医師自身がキャリアを検討しやすい情報設計を目指しました。",
    "文言の整理 → TOPデザイン作成 → TOPスマホデザイン作成 → 下層デザイン作成",
  ],
  hataraku: [
    "SHiTEN株式会社",
    "Adobe Illustrator",
    "約90時間",
    "webデザイン",
    "約4週間",
    "住宅購入と資産運用をあわせて検討する人",
    "写真を大きく使用し、落ち着いた雰囲気を取り入れデザインしました。資産運用に関心を持てる構成を意識しています。",
    "サービスの仕組みを説明するコンテンツを整理しました。それぞれの情報を整理し、初めて知る人にも内容が伝わりやすい構成にしました。",
    "賃貸併用住宅の仕組みを視覚的に伝えるWebサイトを制作しました。暮らしと資産運用の視点から、サービスへの理解を促すデザインにしました。",
    "情報整理 → TOPデザイン作成 → 下層デザイン作成",
  ],
  "yu-dental": [
    "ゆう歯科口腔外科クリニック 登戸院",
    "Adobe Illustrator、Adobe Photoshop",
    "約160時間",
    "ディレクション、webデザイン、WordPress",
    "約12週間",
    "登戸周辺で歯科や口腔外科を探している人",
    "院内写真を活用し、医院の雰囲気や親しみやすさが伝わるデザインにしました。初診の方にも安心できるよう、診療内容や医院情報を整理しています。",
    "診療内容ごとにアイコンを取り入れ、視覚的に区別しやすい構成にしました。",
    "医院の情報を集約し、診療内容の確認から来院前の情報収集まで対応できるWebサイトを構築しました。",
    "既存情報の整理 → 構成案 → TOPデザイン作成 → 下層デザイン作成",
  ],
  toku: [
    "TOKUジャパン株式会社",
    "Adobe Illustrator、CLIP STUDIO PAINT",
    "約70時間",
    "webデザイン",
    "約3週間",
    "外部の支援を検討する経営者や事業責任者",
    "経営支援という抽象的になりやすいサービス内容を分かりやすく伝え、専門性を保ちながら、親しみやすさも感じられるデザインを制作しました。",
    "サービスごとにアイコンを組み合わせ、内容を視覚的に把握できるようにしました。各サービスの違いを直感的に理解できるよう工夫しています。",
    "企業の専門的なサービスをWebサイト上で展開し、事業内容を幅広く紹介できるサイトに仕上げました。",
    "イラスト案確認 → 構成案 → イラスト作成 → メインビジュアル作成 → TOPデザイン作成 → 下層デザイン作成",
  ],
  najico: [
    "株式会社ナジコ",
    "Adobe Illustrator",
    "約150時間",
    "webデザイン",
    "約15週間",
    "取引を検討する法人担当者、製品情報を探す利用者、求職者",
    "企業の事業規模や専門性が伝わるよう、製品写真やイラストを効果的に活用しました。企業としての信頼感を意識したデザインにしました。",
    "事業それぞれの情報を整理し、違いが分かりやすい構成にしました。製品イラストを取り入れることで、視覚的に把握できるようにしました。",
    "企業の幅広い事業領域をWeb上で紹介できる構成に整理し、コーポレートサイトとして形にしました。",
    "既存情報の整理 → 構成案 → TOPデザイン作成 → 下層デザイン作成",
  ],
  minaminaruse: [
    "南成瀬歯科医院",
    "Adobe Illustrator、Adobe Photoshop",
    "約80時間",
    "ディレクション、webデザイン",
    "約4週間",
    "町田市周辺で歯科医院を探している人と通院中の患者",
    "院内写真を活用して医院の雰囲気を伝えながら、落ち着きと高級感のあるデザインにしました。視認性を意識し、情報整理した構成にしています。",
    "初診の方向けの案内と通常の診療情報を整理し、必要な情報を見つけやすくしました。",
    "医院の基本情報から初診案内までを一つのサイトに集約し、来院を検討する方に必要な情報を提供できる形にしました。",
    "既存情報の整理 → 構成案 → TOPデザイン作成 → 下層デザイン作成",
  ],
  soranoie: [
    "株式会社空の家",
    "Adobe Illustrator、AI",
    "約40時間",
    "webデザイン",
    "約2週間",
    "空き家の片付けや管理・売却を検討する所有者とその家族",
    "空と家をモチーフにしたイラストを取り入れたデザインにしました。安心して相談できるよう柔らかく親しみやすい印象を意識しています。",
    "PCでもスマホ幅デザインにし、家財整理と不動産に関する情報を見やすく整理しました。",
    "複数のサービスをまとめ、空き家に関する相談窓口としての役割を持つサイトを制作しました。",
    "構成案 → メインビジュアルAI生成・確認 → TOPデザイン作成 → 下層デザイン作成 → イラストと色調の検討 → 画面構成 → スマートフォン展開 → 表示確認",
  ],
  "new-year": [
    "社内制作",
    "CLIP STUDIO PAINT、Adobe Photoshop",
    "約100時間",
    "イラスト全般",
    "約4週間",
    "取引先や関係者",
    "干支である蛇を主役に、人物と組み合わせた華やかなイラストを制作しました。色鮮やかな花を取り入れ、新年らしい華やかさを表現しました。",
    "人物と白蛇が主役として引き立つよう、花の配置や密度を調整しました。手前と奥で描写の細かさやぼかしに変化をつけ、画面に奥行きを持たせました。",
    "干支をテーマにしたオリジナルイラストを制作し、年賀状のメインビジュアルとして完成させました。",
    "モチーフの検討 → 構図ラフ → 人物・蛇・背景の描画 → 色調整 → 書き出し",
  ],
  nijigen: [
    "にじげん 就労継続支援B型事業所",
    "CLIP STUDIO PAINT、Adobe Photoshop",
    "約50時間",
    "ポーズと構図の検討、作画、修正",
    "約6週間",
    "クリエイティブな活動に関心のある利用希望者とそのご家族",
    "人物の動きと虹色の軌跡を組み合わせ、新しい可能性や選択肢が広がっていくイメージを表現し、クリエイティブさを連想させるビジュアルにしました。",
    "Webサイト上での使用を想定し、コピーや背景とのバランスを考慮して構図を設計しました。人物の顔や手が文字と重ならないよう配慮しています。",
    "Webサイトのメインビジュアルとして使用できるイラストを制作し、キャラクターの魅力を活かしたビジュアルに仕上げました。",
    "ポーズ・構図の確認 → ラフ → 作画・着彩 → サイト上での合成確認 → 納品",
  ],
};

export function initWorkDetails(works, getDisplayedWork) {
  const dialog = document.querySelector(".work-detail");
  const title = dialog.querySelector("#work-detail-title");
  const category = dialog.querySelector("[data-detail-category]");
  const image = dialog.querySelector("[data-detail-image]");
  const siteLink = dialog.querySelector("[data-detail-site]");
  const siteUrl = siteLink.querySelector("[data-detail-url]");
  const facts = dialog.querySelector("[data-detail-facts]");
  const navigation = [...dialog.querySelectorAll("[data-detail-step]")];
  const webTrigger = document.querySelector("[data-web-detail]");
  const illustrationTriggers = [...document.querySelectorAll("[data-illustration-detail]")];
  const customVisuals = new Set(["najico", "minaminaruse", "soranoie"]);
  const detailOnlyUrls = {
    toku: "https://toku-japan.co.jp/",
    nijigen: "https://nijigen-works.jp/",
  };
  const projects = works.map(work => ({
    key: work.key,
    title: work.title,
    category: "Web Site",
    url: work.url ?? detailOnlyUrls[work.key],
    visual: `assets/works/${work.key}-${customVisuals.has(work.key) ? "mv" : "pc"}.webp`,
    alt: `${work.title}のメインビジュアル`,
  }));
  illustrationTriggers.forEach(button => {
    const article = button.closest("article");
    const visual = article.querySelector(".illustration-image img");
    projects.push({
      key: button.dataset.illustrationDetail,
      title: article.querySelector("h4").textContent,
      category: "Illustration",
      url: detailOnlyUrls[button.dataset.illustrationDetail],
      visual: visual.getAttribute("src"),
      alt: visual.alt,
    });
  });

  let index = 0;
  let opener;
  const closeForm = dialog.querySelector(".work-detail-close").form;
  const neighbor = step => (index + step + projects.length) % projects.length;

  function render() {
    const item = projects[index];
    title.textContent = item.title;
    category.textContent = item.category;
    image.alt = item.alt;
    image.src = item.visual;
    if (item.url) siteLink.href = item.url;
    else siteLink.removeAttribute("href");
    siteUrl.textContent = item.url ?? "";
    siteLink.hidden = !item.url;
    dialog.dataset.category = item.category;
    facts.replaceChildren(...labels.map((label, position) => {
      const row = document.createElement("div");
      row.className = "work-detail-fact";
      const term = document.createElement("dt");
      term.className = "work-detail-fact-term";
      const definition = document.createElement("dd");
      definition.className = "work-detail-fact-definition";
      term.textContent = label;
      definition.textContent = drafts[item.key][position];
      row.append(term, definition);
      return row;
    }));
    navigation.forEach(button => {
      button.querySelector("strong").textContent = projects[neighbor(Number(button.dataset.detailStep))].title;
    });
  }

  function show(projectIndex, trigger) {
    index = projectIndex;
    opener = trigger;
    render();
    dialog.showModal();
    dialog.scrollTop = 0;
    title.focus({ preventScroll: true });
  }

  navigation.forEach(button => button.addEventListener("click", () => {
    index = neighbor(Number(button.dataset.detailStep));
    render();
    dialog.scrollTop = 0;
    title.focus({ preventScroll: true });
  }));
  dialog.addEventListener("close", () => opener?.focus({ preventScroll: true }));

  async function close(event) {
    event.preventDefault();
    if (!dialog.open || dialog.classList.contains("is-closing")) return;

    const current = getComputedStyle(dialog);
    const opacity = current.opacity;
    const transform = current.transform;
    const backdropOpacity = getComputedStyle(dialog, "::backdrop").opacity;
    dialog.style.setProperty("--work-detail-exit-opacity", opacity);
    dialog.style.setProperty("--work-detail-exit-transform", transform);
    dialog.style.setProperty("--work-detail-exit-backdrop-opacity", backdropOpacity);
    dialog.classList.add("is-closing");

    const exit = dialog.getAnimations().find(animation => animation.animationName === "work-detail-exit");
    if (exit) await exit.finished.catch(() => {});

    dialog.close();
    dialog.classList.remove("is-closing");
    dialog.style.removeProperty("--work-detail-exit-opacity");
    dialog.style.removeProperty("--work-detail-exit-transform");
    dialog.style.removeProperty("--work-detail-exit-backdrop-opacity");
  }

  closeForm.addEventListener("submit", close);
  dialog.addEventListener("cancel", close);

  function isBackdrop(event) {
    if (event.target !== dialog) return false;
    const bounds = dialog.getBoundingClientRect();
    return event.clientX < bounds.left || event.clientX >= bounds.right
      || event.clientY < bounds.top || event.clientY >= bounds.bottom;
  }

  let pressedBackdrop = false;
  dialog.addEventListener("pointerdown", event => {
    pressedBackdrop = event.button === 0 && isBackdrop(event);
  });
  dialog.addEventListener("pointercancel", () => { pressedBackdrop = false; });
  dialog.addEventListener("click", event => {
    const closeRequested = pressedBackdrop && isBackdrop(event);
    pressedBackdrop = false;
    if (closeRequested) close(event);
  });
  webTrigger.addEventListener("click", () => show(getDisplayedWork(), webTrigger));
  webTrigger.hidden = false;
  illustrationTriggers.forEach((button, position) => {
    button.setAttribute("aria-label", `${projects[works.length + position].title}の作品詳細を見る`);
    button.addEventListener("click", () => show(works.length + position, button));
    button.hidden = false;

    const preview = button.closest(".illustration-project").querySelector("[data-illustration-preview]");
    preview.addEventListener("click", () => show(works.length + position, preview));
    preview.hidden = false;
  });
}
