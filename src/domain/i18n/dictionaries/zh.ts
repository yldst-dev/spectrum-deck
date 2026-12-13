import type { Dictionary } from "../types.ts"

export const zhDictionary: Dictionary = {
  locale: "zh",
  localeName: "中文",
  meta: {
    title: "光谱卡牌 | 10张卡看清你的吸引方向",
    description: "翻阅10张情景卡牌，在浏览器本地安全探索13种性与浪漫取向光谱。",
  },
  brand: {
    name: "光谱卡牌",
    subtitle: "13种取向卡牌",
  },
  header: {
    glossaryButton: "13种图鉴",
    menuLabel: "语言与主题设置",
    languageLabel: "语言",
    themeLight: "浅色",
    themeDark: "深色",
    themeToggleLabel: "主题",
  },
  setup: {
    headline: "10张卡看清你的吸引方向",
    lead: "翻阅10张卡片，从13种取向中找到最像你的那一张。",
    privacyNotice: "所有结果仅在本设备计算，不会上传到服务器",
    genderLabel: "你的性别",
    genderHelper: "仅用于准确对应异性恋或同性恋等相对方向。",
    genders: {
      male: { label: "男性", hint: "按男性基准" },
      female: { label: "女性", hint: "按女性基准" },
      nonbinary: { label: "非二元", hint: "偏重气质表达" },
      unspecified: { label: "暂不选择", hint: "不设基准" },
    },
    startButton: "展开牌组",
    deckCountLabel: "10张卡片",
    estimatedTime: "约1分钟",
  },
  deck: {
    undoLabel: "上一张",
    undoHint: "返回上一张卡片 (Backspace)",
    keyboardHint: "按数字键 1 到 4 可快速选择",
    swipeHint: "向左滑动可回到上一张",
    swipeBackCue: "上一张",
    swipeKeepCue: "保留原选",
    previousAnswerTag: "上次选择",
    cardCounterSuffix: "卡片",
    progressLabel: "进度",
  },
  reveal: {
    sealedTitle: "你的卡片已生成",
    sealedLead: "翻开查看你的结果。",
    openCardButton: "翻开结果卡",
    sharedBanner: "这是一张分享结果卡。",
    takeOwnTestButton: "我也来测",
    primaryBadge: "你的结果",
    runnerUpLabel: "最接近的第二候选",
    tabs: {
      overview: "概览",
      spectrum: "七边形",
      comparison: "契合对比",
    },
    deepDiveHeading: "吸引特点",
    keywordsHeading: "关键词",
    differentialHeading: "为什么是这张卡",
    differentialCardBadge: "关键卡片",
    neighborNoteHeading: "与相近类型的区别",
    compatibilityHeading: "合拍取向",
    rhythmHeading: "契合的相处节奏",
    spectrumHeading: "七维分布图",
    spectrumLead: "点击或悬停任意维度查看说明。",
    shareButton: "复制结果链接",
    shareCopiedToast: "已复制结果摘要链接。",
    shareFailedToast: "复制失败，请直接从地址栏复制链接。",
    sharePrivacyHint: "分享链接不包含单题原始答案",
    restartButton: "重新测试",
    glossaryAction: "13种图鉴",
  },
  vectors: {
    attrFem: {
      label: "女性吸引",
      shortLabel: "女性",
      description: "对女性或女性化气质产生心动与吸引的程度",
    },
    attrMasc: {
      label: "男性吸引",
      shortLabel: "男性",
      description: "对男性或男性化气质产生心动与吸引的程度",
    },
    attrNb: {
      label: "中性与非二元吸引",
      shortLabel: "非二元",
      description: "对不受男女框架限制的中性魅力的开放程度",
    },
    genderBlindness: {
      label: "性别无关度",
      shortLabel: "不限性别",
      description: "更看重个人本身而非性别特质的程度",
    },
    sexualDrive: {
      label: "性吸引频率",
      shortLabel: "性吸引",
      description: "日常产生身体与性吸引的清晰度与频率",
    },
    bondPrerequisite: {
      label: "情感联结前提",
      shortLabel: "先有信任",
      description: "需要深厚情感信任才会产生性吸引的程度",
    },
    fluidity: {
      label: "灵活与流动性",
      shortLabel: "流动性",
      description: "接纳少数例外或随阶段变化的空间大小",
    },
  },
  sublabels: {
    panromantic: { label: "泛浪漫倾向", detail: "不论性别，恋爱情感都会向人本身敞开。" },
    omniromantic: { label: "全浪漫倾向", detail: "对所有性别都能产生恋情，并感受各自独特魅力。" },
    biromantic: { label: "双浪漫倾向", detail: "对两种或以上性别都会产生浪漫心动。" },
    heteroromantic: { label: "异性浪漫倾向", detail: "恋爱情感主要流向不同性别。" },
    homoromantic: { label: "同性浪漫倾向", detail: "恋爱情感主要流向相同性别。" },
    gyneromantic: { label: "偏女性气质浪漫", detail: "浪漫心动主要响应女性化气质与表达。" },
    androromantic: { label: "偏男性气质浪漫", detail: "浪漫心动主要响应男性化气质与表达。" },
    aromantic_leaning: { label: "无浪漫光谱倾向", detail: "相比传统恋爱，更享受独立或深厚的陪伴关系。" },
    pan_leaning: { label: "泛性恋方向", detail: "建立深厚信任后，吸引不受性别限制。" },
    omni_leaning: { label: "全性恋方向", detail: "亲密之后，会欣赏不同性别各自的魅力。" },
    bi_leaning: { label: "双性恋方向", detail: "建立信任后，会对多种性别产生明显吸引。" },
    hetero_leaning: { label: "偏异性方向", detail: "亲密之后，吸引主要集中在另一性别。" },
    homo_leaning: { label: "偏同性方向", detail: "亲密之后，吸引主要集中在相同性别。" },
    gyne_leaning: { label: "偏女性表达", detail: "亲密之后，会被女性化风格与氛围强烈吸引。" },
    andro_leaning: { label: "偏男性表达", detail: "亲密之后，会被男性化风格与氛围强烈吸引。" },
    fluid_leaning: { label: "流动方向", detail: "吸引方向会随阶段和遇到的人自然变化。" },
    romantic_wider: { label: "恋爱范围更广", detail: "能相爱的性别范围比身体吸引更宽广。" },
    aligned_spectrum: { label: "爱与吸引一致", detail: "想恋爱的对象与身体吸引的方向自然一致。" },
  },
  rhythms: {
    slow_deep_trust: {
      label: "慢热深交型节奏",
      detail: "和不急着推进、愿意花时间建立信任的人相处最舒服。",
    },
    gentle_low_pressure: {
      label: "轻松温柔型节奏",
      detail: "尊重边界、重情感陪伴而不给亲密压力的伴侣最合拍。",
    },
    open_beyond_labels: {
      label: "自由无框型节奏",
      detail: "和不在意刻板角色、看重灵魂默契的人最容易一拍即合。",
    },
    expressive_chemistry: {
      label: "欣赏气质型节奏",
      detail: "能细腻感知彼此独特氛围与风格的对象最能点亮火花。",
    },
    flexible_evolving: {
      label: "弹性舒展型节奏",
      detail: "包容阶段变化、愿意一起探索关系边界的人能走得更久。",
    },
    clear_steady_bond: {
      label: "清晰稳定型节奏",
      detail: "表达坦率明确、步调稳定真诚的伴侣最能带来安心感。",
    },
  },
  differentialTemplates: {
    gender_filter_off:
      "你在第{card}张卡中更看重人本身而非性别，因此落在了{primary}而不是{runnerUp}。",
    gender_nuance_active:
      "你在第{card}张卡中会清晰感受不同性别各自的魅力，因此区分成了{primary}而不是{runnerUp}。",
    multi_axis_balance:
      "你在第{card}张卡中呈现出多性别吸引与独特的比重分布，比{runnerUp}更贴合{primary}。",
    nonbinary_openness:
      "你在第{card}张卡中对非二元中性魅力保持敞开，因此比{runnerUp}更偏向{primary}。",
    bond_prerequisite:
      "你在第{card}张卡中需要深厚情感信任才会产生性吸引，因此判定为{primary}而非{runnerUp}。",
    sexual_drive_low:
      "你在第{card}张卡中几乎不产生日常性吸引，从而与{runnerUp}区分开，归为{primary}。",
    sexual_drive_rare:
      "你在第{card}张卡中仅在极少数特别情境下才有微弱吸引，因此落在{primary}而非{runnerUp}。",
    exception_openness:
      "你在第{card}张卡中愿为极少数特别契合的人跨越边界，因此区分出{primary}而非{runnerUp}。",
    single_axis_steady:
      "你在第{card}张卡中依然保持稳定明确的方向，因此比{runnerUp}更符合{primary}。",
    expression_centered:
      "你在第{card}张卡中更回应外在气质与表达而非性别标签，因此对应{primary}而非{runnerUp}。",
    fluid_shift:
      "你在第{card}张卡中表示吸引会随阶段与心境流动，因此{primary}比{runnerUp}更贴近现在。",
    romantic_sexual_split:
      "你在第{card}张卡中展现了恋爱范围与性吸引的差异，因此{primary}比{runnerUp}更准确。",
  },
  glossary: {
    title: "13种取向卡牌图鉴",
    description: "一览牌组中的全部13种取向与彼此区别。",
    closeLabel: "返回牌组",
    yourResultTag: "你的结果",
    categories: {
      all: "全部 13种",
      multisexual: "多性别",
      ace_spectrum: "无性光谱",
      monosexual_flexible: "单一与弹性",
      expression_fluid: "表达与流动",
    },
    searchPlaceholder: "搜索取向名称或关键词",
    emptyText: "没有找到符合条件的卡片。",
    neighborsLabel: "相近类型",
  },
  questions: {
    1: {
      scene: "目光相接",
      situation: "你与一位很有魅力的女性四目相对。",
      question: "距离拉近时，你有什么感觉？",
      options: {
        A: "心跳加快，立刻强烈被吸引",
        B: "有愉悦的心动和亲近好感",
        C: "看氛围，偶尔会有一点波动",
        D: "欣赏她的好看，但不会心动",
      },
    },
    2: {
      scene: "近在咫尺",
      situation: "你与一位很有魅力的男性靠得很近。",
      question: "那一刻你会有什么反应？",
      options: {
        A: "立刻产生明显的紧张与吸引",
        B: "心里柔和地泛起一阵悸动",
        C: "极少数情况下才会有一点心动",
        D: "觉得很帅，但没有恋爱冲动",
      },
    },
    3: {
      scene: "跳出框架",
      situation: "你遇到一位充满中性与非二元魅力的人。",
      question: "这种气质多吸引你？",
      options: {
        A: "被这种不被定义的气质深深吸引",
        B: "很有魅力，也自然愿意交往",
        C: "觉得很亮眼，但不确定会不会心动",
        D: "欣赏这份风格，但不会动情",
      },
    },
    4: {
      scene: "心动的来源",
      situation: "回想一次让你彻底着迷的心动。",
      question: "对方的性别会影响这份魅力吗？",
      options: {
        A: "性别完全不在我的考虑里",
        B: "主要看人本身，性别几乎没影响",
        C: "不同性别各有魅力，我都很喜欢",
        D: "特定性别的气质对我最关键",
      },
    },
    5: {
      scene: "听声心动",
      situation: "你只凭声音和聊天爱上对方，后来发现真实性别与想象不同。",
      question: "你的心动会怎么变化？",
      options: {
        A: "丝毫不减，依然一样喜欢",
        B: "惊讶一下，很快就能继续恋爱",
        C: "会在意，但如果极其契合也可以",
        D: "心动慢慢褪去，变成很好的朋友",
      },
    },
    6: {
      scene: "初遇理想型",
      situation: "一位外貌气质完全符合理想型的陌生人走进来。",
      question: "初次见面就能燃起性吸引吗？",
      options: {
        A: "没有深厚情感信任前完全为零",
        B: "前期几乎没有，需要时间熟悉",
        C: "会有一点火花，越亲近越强烈",
        D: "会的，第一眼就能立刻被点燃",
      },
    },
    7: {
      scene: "日常的吸引",
      situation: "把温柔的喜欢与亲密感情先放到一边。",
      question: "你多久会对他人产生身体上的性吸引？",
      options: {
        A: "几乎没有，或者完全没有",
        B: "非常少见，只在特殊瞬间掠过",
        C: "遇到合拍的人时就会自然出现",
        D: "在日常里经常且清晰地感受到",
      },
    },
    8: {
      scene: "心动与身体",
      situation: "对比你想谈恋爱的对象和让你产生性吸引的对象。",
      question: "这两个范围一致吗？",
      options: {
        A: "几乎完全一致",
        B: "能相爱的性别范围更广",
        C: "向往温暖恋爱，但不需要性关系",
        D: "恋爱和性吸引对我都不算强烈",
      },
    },
    9: {
      scene: "唯一的例外",
      situation: "哪怕平时方向很明确，你遇到了一位契合度满分的特别之人。",
      question: "为了这一个人，你能跨过平时界限吗？",
      options: {
        A: "毫不犹豫，本来就不设性别界限",
        B: "如果是极罕见的特别缘分，有可能",
        C: "可以灵魂亲近，但难进入恋爱",
        D: "再合拍也只会停留在挚友关系",
      },
    },
    10: {
      scene: "回看自己",
      situation: "回顾一路走来曾让你心动的那些人。",
      question: "哪句话最贴近你的真实状态？",
      options: {
        A: "会随阶段和心境不断流动变化",
        B: "比起性别身份，更被女性或男性气质吸引",
        C: "整体很开放，因不同人而略有差别",
        D: "一直都很清晰稳定，几乎没变过",
      },
    },
  },
  orientations: {
    pansexual: {
      name: "泛性恋",
      shortTag: "不分性别，只看人本身",
      summary: "不受性别限制，直接被对方的性格、默契与独特个人魅力吸引。",
      deepDive:
        "当你爱上一个人时，性别不会成为筛选条件。无论对方是男性、女性还是非二元，只要灵魂合拍就能自然开启心动与亲密。",
      keywords: ["不限性别", "看重本人", "开放光谱"],
      comparisonTip:
        "全性恋会明显感受并欣赏不同性别的差异，而泛性恋在吸引时几乎不考虑性别。",
    },
    bisexual: {
      name: "双性恋",
      shortTag: "对两种及以上性别产生吸引",
      summary: "能够对同性与异性在内的多种性别产生浪漫或性吸引。",
      deepDive:
        "并不需要对每个性别完全五五平分。哪怕比重和节奏各不相同，对多性别的吸引都是稳定而自然的核心。",
      keywords: ["多性别吸引", "自在比重", "多元魅力"],
      comparisonTip:
        "相比只在罕见时刻动心的弹性取向，双性恋对多种性别的吸引更为持续稳定。",
    },
    omnisexual: {
      name: "全性恋",
      shortTag: "接纳全性别并欣赏各自韵味",
      summary: "对所有性别都敞开，同时鲜明地感受并喜爱每种性别的独特魅力。",
      deepDive:
        "你不会抹去性别特征，而是细腻地体会女性化、男性化与中性气质带来的不同心动色彩。",
      keywords: ["全性别", "辨识魅力", "丰富偏好"],
      comparisonTip:
        "泛性恋倾向忽略性别因素，而全性恋会清晰感知并享受性别本身的魅力。",
    },
    demisexual: {
      name: "半性恋",
      shortTag: "深厚信任后才会开启吸引",
      summary: "不会因第一眼外貌产生性吸引，必须先建立真实的情感联结与信任。",
      deepDive:
        "陌生人再好看也难以激发身体冲动，但一旦建立起深层安全感与默契，亲密与吸引便会鲜明苏醒。",
      keywords: ["信任为先", "情感联结", "慢热开启"],
      comparisonTip:
        "这不只是主动选择等待，而是在产生深厚感情前，本能的性吸引根本不会启动。",
    },
    asexual: {
      name: "无性恋",
      shortTag: "不靠性吸引也能拥有丰盈关系",
      summary: "对他人几乎不产生本能的性吸引，但浪漫情感与深厚爱意完全独立存在。",
      deepDive:
        "没有性吸引绝不意味着缺少爱与温度。你依然可以用自己的节奏建立真挚恋情或温暖伴侣关系。",
      keywords: ["无性吸引", "爱性分离", "自在亲密"],
      comparisonTip:
        "灰性恋偶尔会出现微弱火花，而无性恋在日常中持续几乎不产生性吸引。",
    },
    graysexual: {
      name: "灰性恋",
      shortTag: "只在极少数瞬间闪现的吸引",
      summary: "处在无性恋与常见性吸引之间，仅极罕见或在特定条件下才会感受到性吸引。",
      deepDive:
        "多数时候欲望都安静休眠，但难得的契机仍可能点亮微光。顺应自己的节奏会让关系最轻松。",
      keywords: ["极少闪现", "中间光谱", "特定契机"],
      comparisonTip:
        "半性恋以深厚情感为明确开关，灰性恋则是无论亲近与否，出现频率本身极低。",
    },
    heterosexual: {
      name: "异性恋",
      shortTag: "稳定清晰地被另一性别吸引",
      summary: "浪漫心动与身体吸引始终清晰且稳定地指向不同性别。",
      deepDive:
        "你的情感悸动与亲密火花稳定落在另一性别身上，同时也能与同性建立轻松深厚的友谊。",
      keywords: ["异性方向", "清晰稳定", "方向明确"],
      comparisonTip:
        "与异性弹性不同，即使与同性极其合拍，也始终停留在真挚友情之中。",
    },
    homosexual: {
      name: "同性恋",
      shortTag: "稳定清晰地被相同性别吸引",
      summary: "浪漫心动与身体吸引始终清晰且稳定地指向相同性别。",
      deepDive:
        "与同性之间的共鸣最能点亮你的心动与亲密感，这份方向清晰且历久弥坚。",
      keywords: ["同性方向", "清晰共鸣", "方向明确"],
      comparisonTip:
        "与同性弹性不同，即便在特殊情境下也很少向另一性别产生性吸引。",
    },
    heteroflexible: {
      name: "异性弹性",
      shortTag: "以异性为主，接纳极少数例外",
      summary: "日常主要被另一性别吸引，但面对极特别的契合也愿为同性留出例外空间。",
      deepDive:
        "你的日常情感重心明确落在异性一边，同时不把边界锁死，对罕见的特别缘分保持从容弹性。",
      keywords: ["异性为主", "少数例外", "柔和边界"],
      comparisonTip:
        "比双性恋更明显偏向一侧，又比严格异性恋多了一份接纳例外的开放。",
    },
    homoflexible: {
      name: "同性弹性",
      shortTag: "以同性为主，接纳极少数例外",
      summary: "日常主要被相同性别吸引，但也对极个别跨越边界的特别缘分保持开放。",
      deepDive:
        "同性关系是你的情感核心，同时在遇到罕见契合的对象时也不会强行压抑真实感受。",
      keywords: ["同性为主", "少数例外", "柔和边界"],
      comparisonTip:
        "比双性恋更聚焦同性轴线，又比严格同性恋更从容面对极少数例外。",
    },
    gynesexual: {
      name: "女性特质吸引",
      shortTag: "被女性化气质与表达吸引",
      summary: "核心被女性气质与女性化表达本身吸引，而不局限于二元性别标签。",
      deepDive:
        "直接点明让你心动的正是女性化的优雅与气场，无需用自身或对方的二元身份去框定。",
      keywords: ["女性气质", "偏重表达", "不拘标签"],
      comparisonTip:
        "不同于依赖自身性别命名的分类，它直接指向让你心动的女性化表达本身。",
    },
    androsexual: {
      name: "男性特质吸引",
      shortTag: "被男性化气质与表达吸引",
      summary: "核心被男性气质与男性化表达本身吸引，而不局限于二元性别标签。",
      deepDive:
        "直接说出吸引你的是男性化的沉稳风度与气场，不必勉强套用二元相对称呼。",
      keywords: ["男性气质", "偏重表达", "不拘标签"],
      comparisonTip:
        "不同于依据自身性别变化的分类，它直接描述你对男性化表达的吸引。",
    },
    fluid_questioning: {
      name: "流动与探索光谱",
      shortTag: "随阶段与心境自然流动",
      summary: "吸引的方向或强弱会随时间变化，或暂时不想被单一标签固定。",
      deepDive:
        "吸引不必一成不变才算真实。给自己的变化与探索留出空间，本身就是最诚实的答案。",
      keywords: ["自然流动", "开放探索", "不被框定"],
      comparisonTip:
        "比起过早套进某个固定格子，更尊重当下正在流动与自我发现的过程。",
    },
  },
}
