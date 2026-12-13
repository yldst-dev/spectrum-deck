import type { Dictionary } from "../types.ts"

export const jaDictionary: Dictionary = {
  locale: "ja",
  localeName: "日本語",
  meta: {
    title: "スペクトラムデッキ | 10枚で見つける惹かれ方",
    description: "10枚のカードで13種類の指向性をブラウザ内で気軽に探れます。",
  },
  brand: {
    name: "スペクトラムデッキ",
    subtitle: "13種カード",
  },
  header: {
    glossaryButton: "13種図鑑",
    menuLabel: "言語とテーマ設定",
    languageLabel: "言語",
    themeLight: "ライト",
    themeDark: "ダーク",
    themeToggleLabel: "テーマ",
  },
  setup: {
    headline: "10枚で見つける惹かれ方",
    lead: "10枚のカードで13種類の中から合うカードを探します。",
    privacyNotice: "この端末だけで計算され、サーバーには残りません",
    genderLabel: "あなたの性別",
    genderHelper: "異性愛や同性愛の基準を合わせるためだけに使います。",
    genders: {
      male: { label: "男性", hint: "男性基準" },
      female: { label: "女性", hint: "女性基準" },
      nonbinary: { label: "ノンバイナリー", hint: "表現中心" },
      unspecified: { label: "選ばない", hint: "基準なし" },
    },
    startButton: "カードを開く",
    deckCountLabel: "カード 10枚",
    estimatedTime: "約1分",
  },
  deck: {
    undoLabel: "戻る",
    undoHint: "前のカードに戻る (Backspace)",
    keyboardHint: "数字キー 1から4 で選択できます",
    swipeHint: "左に引くと前のカードに戻ります",
    swipeBackCue: "前のカード",
    swipeKeepCue: "前回の選択",
    previousAnswerTag: "前回の選択",
    cardCounterSuffix: "カード",
    progressLabel: "進行状況",
  },
  reveal: {
    sealedTitle: "カードが揃いました",
    sealedLead: "めくって結果を見てみましょう。",
    openCardButton: "結果カードをめくる",
    sharedBanner: "共有された結果カードです。",
    takeOwnTestButton: "自分も試す",
    primaryBadge: "結果",
    runnerUpLabel: "次に近いタイプ",
    tabs: {
      overview: "まとめ",
      spectrum: "7角形",
      comparison: "相性比較",
    },
    deepDiveHeading: "惹かれ方の特徴",
    keywordsHeading: "特徴",
    differentialHeading: "この結果の決め手",
    differentialCardBadge: "決め手",
    neighborNoteHeading: "近いタイプとの違い",
    compatibilityHeading: "相性のよい傾向",
    rhythmHeading: "心地よい関係のペース",
    spectrumHeading: "7軸グラフ",
    spectrumLead: "軸を選ぶと詳しい意味が見られます。",
    shareButton: "リンクをコピー",
    shareCopiedToast: "要約リンクをコピーしました。",
    shareFailedToast: "コピーに失敗しました。アドレスバーからコピーしてください。",
    sharePrivacyHint: "個別の回答はリンクに含まれません",
    restartButton: "やり直す",
    glossaryAction: "13種図鑑",
  },
  vectors: {
    attrFem: {
      label: "女性的魅力",
      shortLabel: "女性的",
      description: "女性や女性的な雰囲気への惹かれ",
    },
    attrMasc: {
      label: "男性的魅力",
      shortLabel: "男性的",
      description: "男性や男性的な雰囲気への惹かれ",
    },
    attrNb: {
      label: "中性的魅力",
      shortLabel: "中性的",
      description: "男女の枠を超えた魅力への開かれ具合",
    },
    genderBlindness: {
      label: "性別不問",
      shortLabel: "性別不問",
      description: "性別より人そのものに惹かれる度合い",
    },
    sexualDrive: {
      label: "性的惹かれ",
      shortLabel: "性的惹かれ",
      description: "身体的に惹かれる頻度と強さ",
    },
    bondPrerequisite: {
      label: "絆の前提",
      shortLabel: "絆が前提",
      description: "深い信頼ができてから惹かれる度合い",
    },
    fluidity: {
      label: "流動性",
      shortLabel: "流動性",
      description: "例外への開かれ方や時期による変化",
    },
  },
  sublabels: {
    panromantic: { label: "パンロマンティック", detail: "性別にかかわらず恋愛感情が開かれます。" },
    omniromantic: { label: "オムニロマンティック", detail: "全性別の違う魅力を楽しんで恋をします。" },
    biromantic: { label: "バイロマンティック", detail: "2つ以上の性別に恋心を感じます。" },
    heteroromantic: { label: "ヘテロロマンティック", detail: "恋愛感情は主に異なる性別へ向かいます。" },
    homoromantic: { label: "ホモロマンティック", detail: "恋愛感情は主に同じ性別へ向かいます。" },
    gyneromantic: { label: "ガイネロマンティック", detail: "恋愛のときめきは女性的な雰囲気に向かいます。" },
    androromantic: { label: "アンドロロマンティック", detail: "恋愛のときめきは男性的な雰囲気に向かいます。" },
    aromantic_leaning: { label: "アロマンティック傾向", detail: "恋愛より自立した絆や友情が心地よいです。" },
    pan_leaning: { label: "パンセクシュアル寄り", detail: "親しくなると性別に関係なく惹かれます。" },
    omni_leaning: { label: "オムニセクシュアル寄り", detail: "親しくなると全性別の魅力を味わえます。" },
    bi_leaning: { label: "バイセクシュアル寄り", detail: "親しくなると複数の性別に惹かれが開きます。" },
    hetero_leaning: { label: "異性中心", detail: "親しくなると主に異なる性別に惹かれます。" },
    homo_leaning: { label: "同性中心", detail: "親しくなると主に同じ性別に惹かれます。" },
    gyne_leaning: { label: "女性的表現中心", detail: "親しくなると女性的な雰囲気に惹かれます。" },
    andro_leaning: { label: "男性的表現中心", detail: "親しくなると男性的な雰囲気に惹かれます。" },
    fluid_leaning: { label: "流動的方向", detail: "時期や相手で方向がしなやかに変わります。" },
    romantic_wider: { label: "恋愛の幅が広め", detail: "性的惹かれより恋に落ちる性別の幅が広いです。" },
    aligned_spectrum: { label: "恋と惹かれが一致", detail: "恋したい方向と性的惹かれが重なります。" },
  },
  rhythms: {
    slow_deep_trust: {
      label: "じっくり深まるペース",
      detail: "急がず対話を重ねて信頼を育ててくれる相手と安心できます。",
    },
    gentle_low_pressure: {
      label: "無理なく優しいペース",
      detail: "身体的な距離より心の安心感と境界を尊重する相手が合います。",
    },
    open_beyond_labels: {
      label: "枠にとらわれないペース",
      detail: "固定された役割より人そのものの魅力を楽しめる相手と響き合います。",
    },
    expressive_chemistry: {
      label: "個性を味わい合うペース",
      detail: "お互いの雰囲気や魅力の違いを繊細に認めてくれる相手に惹かれます。",
    },
    flexible_evolving: {
      label: "しなやかに歩むペース",
      detail: "時期ごとの気持ちの変化を自然に受け止め合える相手と長く心地よいです。",
    },
    clear_steady_bond: {
      label: "ぶれずに安定したペース",
      detail: "気持ちがまっすぐで一貫した愛情を返してくれる相手と落ち着けます。",
    },
  },
  differentialTemplates: {
    gender_filter_off:
      "カード{card}で性別より人そのものを見ると答えたため、{runnerUp}ではなく{primary}になりました。",
    gender_nuance_active:
      "カード{card}で性別ごとの違いを楽しむと答えたため、{runnerUp}ではなく{primary}になりました。",
    multi_axis_balance:
      "カード{card}で複数性別のバランスに特徴が出たため、{runnerUp}より{primary}が合います。",
    nonbinary_openness:
      "カード{card}で中性的な魅力にも開かれていたため、{runnerUp}より{primary}になりました。",
    bond_prerequisite:
      "カード{card}で深い信頼が先と答えたため、{runnerUp}ではなく{primary}になりました。",
    sexual_drive_low:
      "カード{card}で性的惹かれがほぼないと答えたため、{runnerUp}ではなく{primary}になりました。",
    sexual_drive_rare:
      "カード{card}でごくまれに惹かれると答えたため、{runnerUp}ではなく{primary}になりました。",
    exception_openness:
      "カード{card}で特別な一人なら越えられると答えたため、{runnerUp}ではなく{primary}になりました。",
    single_axis_steady:
      "カード{card}でも軸が揺るがなかったため、{runnerUp}より{primary}が正確です。",
    expression_centered:
      "カード{card}で性別名より雰囲気に反応したため、{runnerUp}ではなく{primary}になりました。",
    fluid_shift:
      "カード{card}で時期や気分で変わると答えたため、{runnerUp}より{primary}が近いです。",
    romantic_sexual_split:
      "カード{card}で恋心と性的惹かれの範囲が違ったため、{runnerUp}より{primary}が合います。",
  },
  glossary: {
    title: "13種の指向性図鑑",
    description: "13種類をひと目で比べられます。",
    closeLabel: "デッキに戻る",
    yourResultTag: "結果",
    categories: {
      all: "全13種",
      multisexual: "複数",
      ace_spectrum: "エース",
      monosexual_flexible: "単一",
      expression_fluid: "流動",
    },
    searchPlaceholder: "名前やキーワード検索",
    emptyText: "合うカードがありません。",
    neighborsLabel: "近いタイプ",
  },
  questions: {
    1: {
      scene: "近づく視線",
      situation: "魅力的な女性と目が合いました。",
      question: "距離が縮まるとどう感じますか。",
      options: {
        A: "強くドキッとしてすぐ惹かれます",
        B: "心地よくときめいて好意がわきます",
        C: "流れ次第でたまに揺らぎます",
        D: "素敵ですがときめきません",
      },
    },
    2: {
      scene: "息づかいの距離",
      situation: "魅力的な男性とぐっと近づきました。",
      question: "その瞬間どう反応しますか。",
      options: {
        A: "強い緊張感と惹かれを感じます",
        B: "やさしく胸が高鳴ります",
        C: "ごくたまに例外で揺れます",
        D: "かっこいいだけでときめきません",
      },
    },
    3: {
      scene: "枠を超えた魅力",
      situation: "中性的で自由な魅力の人に出会いました。",
      question: "どれくらい惹かれますか。",
      options: {
        A: "その雰囲気ごと強く惹かれます",
        B: "とても魅力的で恋愛も自然です",
        C: "目は引かれますが恋愛は迷います",
        D: "スタイルは素敵ですが惹かれません",
      },
    },
    4: {
      scene: "心惹かれる理由",
      situation: "誰かに強く惹かれたときを思い出してください。",
      question: "相手の性別は魅力に関わりますか。",
      options: {
        A: "性別はまったく頭に入りません",
        B: "人柄が先で性別はほぼ気にしません",
        C: "性別ごとの違う魅力を全部楽しみます",
        D: "特定の性別であることが大切です",
      },
    },
    5: {
      scene: "声だけで恋をした相手",
      situation: "声だけで好きになった相手が想像と違う性別でした。",
      question: "ときめきはどう変わりますか。",
      options: {
        A: "まったく冷めずそのまま好きです",
        B: "少し驚きますがすぐ受け入れます",
        C: "迷いますが、とても合えばあり得ます",
        D: "ときめきは引いて良い友人になります",
      },
    },
    6: {
      scene: "初対面の理想タイプ",
      situation: "見た目も雰囲気も理想そのままの人に出会いました。",
      question: "初対面でも性的なドキドキは灯りますか。",
      options: {
        A: "深く心を通わせるまでゼロです",
        B: "最初はほぼなく時間が必要です",
        C: "少し感じ、親しくなるほど強まります",
        D: "初対面でもすぐ強く惹かれます",
      },
    },
    7: {
      scene: "日常の惹かれ方",
      situation: "優しい愛情とは分けて考えてみてください。",
      question: "身体的に近づきたい感覚はどれくらいありますか。",
      options: {
        A: "ほとんどない、または全くありません",
        B: "ごくまれに一瞬だけよぎります",
        C: "相性の良い人と出会えば自然にあります",
        D: "日常の中でよく鮮明に感じます",
      },
    },
    8: {
      scene: "恋心と身体的惹かれ",
      situation: "付き合いたい性別と性的に惹かれる性別を比べてください。",
      question: "2つの範囲は重なりますか。",
      options: {
        A: "ほぼ完全に重なります",
        B: "恋に落ちる範囲の方が広いです",
        C: "温かい恋愛は好きですが性行為は不要です",
        D: "恋愛も性的惹かれもあまり強くありません",
      },
    },
    9: {
      scene: "たった一人の例外",
      situation: "普段の好みとは違っても完璧に合う一人に出会いました。",
      question: "その一人なら境界を越えられますか。",
      options: {
        A: "迷わず越えられます",
        B: "本当に特別な一人ならあり得ます",
        C: "心は通じても恋愛までは難しいです",
        D: "どれだけ気が合っても友人のままです",
      },
    },
    10: {
      scene: "これまでの自分",
      situation: "これまで誰かに惹かれた経験を振り返ってください。",
      question: "一番近いのはどれですか。",
      options: {
        A: "時期や気分によって動き続けます",
        B: "性別より女性的、男性的な雰囲気に惹かれます",
        C: "広く開かれていて人ごとに少し違います",
        D: "ずっと変わらず一貫しています",
      },
    },
  },
  orientations: {
    pansexual: {
      name: "パンセクシュアル",
      shortTag: "性別を問わず人そのものに惹かれる",
      summary: "相手の性別にかかわらず人柄や雰囲気にそのまま惹かれます。",
      deepDive:
        "好きになるとき性別が条件になりません。どの性別でも心が響けば自然にときめきと惹かれが開きます。",
      keywords: ["性別不問", "人柄中心", "開かれた視野"],
      comparisonTip:
        "オムニセクシュアルは性別の違いを味わいますが、パンセクシュアルでは性別が条件になりません。",
    },
    bisexual: {
      name: "バイセクシュアル",
      shortTag: "2つ以上の性別に惹かれる",
      summary: "同じ性別と異なる性別を含め複数の性別に惹かれます。",
      deepDive:
        "均等な比率である必要はありません。好みや比重が違っても複数の性別に安定して惹かれます。",
      keywords: ["複数性別", "自由な比率", "多様性"],
      comparisonTip:
        "まれな例外に限られるフレキシブル型と違い、複数性別への惹かれが中心にあります。",
    },
    omnisexual: {
      name: "オムニセクシュアル",
      shortTag: "全性別の違う魅力を楽しむ",
      summary: "すべての性別に開かれ、それぞれの魅力の違いも感じます。",
      deepDive:
        "女性的、男性的、中性的な魅力をそれぞれ別の色として味わいながら全性別に開かれています。",
      keywords: ["全性別", "魅力の違い", "繊細な感性"],
      comparisonTip:
        "パンセクシュアルは性別を意識せず、オムニセクシュアルは性別ごとの魅力を感じ取ります。",
    },
    demisexual: {
      name: "デミセクシュアル",
      shortTag: "深い信頼の先で惹かれが開く",
      summary: "深い心の結びつきと信頼が育ってから性的惹かれが生まれます。",
      deepDive:
        "見知らぬ人に即座の惹かれは起きにくい一方、心から安心できる相手には強い親密さが生まれます。",
      keywords: ["絆が前提", "深い信頼", "ゆっくり開く"],
      comparisonTip:
        "単に慎重なだけでなく、絆ができる前は性的惹かれそのものが起きにくいです。",
    },
    asexual: {
      name: "アセクシュアル",
      shortTag: "性的惹かれによらない豊かな絆",
      summary: "性的惹かれをほとんど感じず、愛情や恋愛は別個に存在します。",
      deepDive:
        "性的惹かれがないことは愛の乏しさではありません。自分らしい形で豊かな関係を築けます。",
      keywords: ["非性的", "恋と性の分離", "自由な親密さ"],
      comparisonTip:
        "まれに惹かれるグレイセクシュアルと比べ、日常で性的惹かれ自体がほぼありません。",
    },
    graysexual: {
      name: "グレイセクシュアル",
      shortTag: "ごくまれな瞬間にだけ灯る",
      summary: "性的惹かれが非常にまれ、または特別な条件でのみ現れます。",
      deepDive:
        "普段は静かでも特別な出会いでかすかに灯ることがあります。自分のペースを大切にすると心地よいです。",
      keywords: ["まれな惹かれ", "中間領域", "特別な瞬間"],
      comparisonTip:
        "絆が鍵のデミセクシュアルに対し、絆の有無にかかわらず頻度そのものが非常に低いです。",
    },
    heterosexual: {
      name: "ヘテロセクシュアル",
      shortTag: "異なる性別に一貫して惹かれる",
      summary: "異なる性別に対して恋愛と性的惹かれが一貫して向かいます。",
      deepDive:
        "ときめきや惹かれが異なる性別との関係で最もはっきり表れ、同性とは心地よい友情を育みます。",
      keywords: ["異性中心", "一貫性", "明快な方向"],
      comparisonTip:
        "ヘテロフレキシブルと異なり、同性に恋愛感情が向くことはほぼありません。",
    },
    homosexual: {
      name: "ホモセクシュアル",
      shortTag: "同じ性別に一貫して惹かれる",
      summary: "同じ性別に対して恋愛と性的惹かれが一貫して向かいます。",
      deepDive:
        "同じ性別との共鳴の中で最も深いときめきと惹かれを感じ、ぶれない軸を持ちます。",
      keywords: ["同性中心", "深い共鳴", "一貫性"],
      comparisonTip:
        "ホモフレキシブルと異なり、異なる性別への性的惹かれはほぼ起きません。",
    },
    heteroflexible: {
      name: "ヘテロフレキシブル",
      shortTag: "異性中心ながら例外にも開かれる",
      summary: "主に異なる性別に惹かれつつ、特別な例外には開かれています。",
      deepDive:
        "日常の中心は異なる性別にありながら、稀有な出会いがあれば自然に受け入れられます。",
      keywords: ["異性ベース", "まれな例外", "柔らかな境界"],
      comparisonTip:
        "バイセクシュアルより一方の比重が大きく、ヘテロセクシュアルより例外に開かれています。",
    },
    homoflexible: {
      name: "ホモフレキシブル",
      shortTag: "同性中心ながら例外にも開かれる",
      summary: "主に同じ性別に惹かれつつ、特別な例外には開かれています。",
      deepDive:
        "恋愛の中心は同じ性別に根ざしながら、想定外の縁にも心を閉じきらない余白があります。",
      keywords: ["同性ベース", "まれな例外", "柔らかな境界"],
      comparisonTip:
        "バイセクシュアルより同性軸が強く、ホモセクシュアルより例外に開かれています。",
    },
    gynesexual: {
      name: "ガイネセクシュアル",
      shortTag: "女性的な雰囲気に惹かれる",
      summary: "相手の性別名より女性的な表現そのものに強く惹かれます。",
      deepDive:
        "男女の枠に当てはめにくいときや、女性的な佇まいそのものに惹かれる感覚をまっすぐ示せます。",
      keywords: ["女性的魅力", "雰囲気重視", "表現に反応"],
      comparisonTip:
        "自分の性別で名前が変わる分類と違い、惹かれる女性的魅力自体を指します。",
    },
    androsexual: {
      name: "アンドロセクシュアル",
      shortTag: "男性的な雰囲気に惹かれる",
      summary: "相手の性別名より男性的な表現そのものに強く惹かれます。",
      deepDive:
        "自身の性別を二択で区切らない人や、男性的な佇まいに惹かれる感覚を素直に表せます。",
      keywords: ["男性的魅力", "雰囲気重視", "表現に反応"],
      comparisonTip:
        "自分の性別に左右されず、惹かれる男性的な表現そのものに焦点を当てています。",
    },
    fluid_questioning: {
      name: "フルイドおよび探索",
      shortTag: "時期や気分とともに自由に動く",
      summary: "方向が時期で変わったり、ひとつの名前に急がず探っています。",
      deepDive:
        "惹かれ方は季節のように動くこともあります。いまの余白をそのまま大切にする選択です。",
      keywords: ["動く惹かれ", "開かれた探索", "自由な余白"],
      comparisonTip:
        "ひとつの型に無理に当てはめず、変化と発見そのものを尊重します。",
    },
  },
}
