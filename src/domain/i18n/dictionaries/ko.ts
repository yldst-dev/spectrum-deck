import type { Dictionary } from "../types.ts"

export const koDictionary: Dictionary = {
  locale: "ko",
  localeName: "한국어",
  meta: {
    title: "스펙트럼 덱 | 10장으로 보는 나의 끌림",
    description: "10장의 카드로 13가지 지향성 스펙트럼을 브라우저에서 안전하게 알아보세요.",
  },
  brand: {
    name: "스펙트럼 덱",
    subtitle: "13종 카드",
  },
  header: {
    glossaryButton: "13종 도감",
    menuLabel: "언어 및 화면 설정",
    languageLabel: "언어",
    themeLight: "라이트",
    themeDark: "다크",
    themeToggleLabel: "화면 테마",
  },
  setup: {
    headline: "10장으로 보는 나의 끌림",
    lead: "10장의 카드로 13가지 지향성 중 나와 닮은 카드를 찾아요.",
    privacyNotice: "이 기기에서만 계산되고 서버에 남지 않아요",
    genderLabel: "내 성별",
    genderHelper: "이성애나 동성애 기준을 맞추는 데만 써요.",
    genders: {
      male: {
        label: "남성",
        hint: "남성 기준",
      },
      female: {
        label: "여성",
        hint: "여성 기준",
      },
      nonbinary: {
        label: "논바이너리",
        hint: "표현 중심",
      },
      unspecified: {
        label: "선택 안 함",
        hint: "기준 없음",
      },
    },
    startButton: "카드 덱 펼치기",
    deckCountLabel: "카드 10장",
    estimatedTime: "약 1분",
  },
  deck: {
    undoLabel: "이전",
    undoHint: "이전 카드로 돌아가기 (Backspace)",
    keyboardHint: "숫자 1에서 4로 바로 고를 수 있어요",
    swipeHint: "왼쪽으로 밀면 이전 카드로 돌아가요",
    swipeBackCue: "이전 카드",
    swipeKeepCue: "이전 선택",
    previousAnswerTag: "이전 선택",
    cardCounterSuffix: "카드",
    progressLabel: "진행률",
  },
  reveal: {
    sealedTitle: "카드가 완성됐어요",
    sealedLead: "뒤집어서 결과를 확인해 보세요.",
    openCardButton: "결과 카드 뒤집기",
    sharedBanner: "공유된 결과 카드예요.",
    takeOwnTestButton: "나도 해보기",
    primaryBadge: "내 결과",
    runnerUpLabel: "가까운 다른 유형",
    tabs: {
      overview: "요약",
      spectrum: "7각형",
      comparison: "궁합 비교",
    },
    deepDiveHeading: "끌림 특징",
    keywordsHeading: "키워드",
    differentialHeading: "왜 이 카드일까요",
    differentialCardBadge: "핵심 카드",
    neighborNoteHeading: "비슷한 유형과 차이",
    compatibilityHeading: "잘 맞는 성향",
    rhythmHeading: "어울리는 연애 호흡",
    spectrumHeading: "7개 축 분포",
    spectrumLead: "축을 눌러 자세한 뜻을 볼 수 있어요.",
    shareButton: "결과 링크 복사",
    shareCopiedToast: "요약 링크를 복사했어요.",
    shareFailedToast: "복사에 실패했어요. 주소창에서 직접 복사해 주세요.",
    sharePrivacyHint: "개별 답변은 링크에 들어가지 않아요",
    restartButton: "다시 하기",
    glossaryAction: "13종 도감",
  },
  vectors: {
    attrFem: {
      label: "여성적 끌림",
      shortLabel: "여성",
      description: "여성이나 여성스러운 분위기에 느끼는 설렘",
    },
    attrMasc: {
      label: "남성적 끌림",
      shortLabel: "남성",
      description: "남성이나 남성스러운 분위기에 느끼는 설렘",
    },
    attrNb: {
      label: "중성 및 논바이너리",
      shortLabel: "논바이너리",
      description: "남녀 틀을 벗어난 중성적 매력에 열리는 정도",
    },
    genderBlindness: {
      label: "성별 무관성",
      shortLabel: "성별 무관",
      description: "성별보다 사람 자체에 끌리는 정도",
    },
    sexualDrive: {
      label: "성적 끌림",
      shortLabel: "성적 끌림",
      description: "육체적 끌림이 생기는 빈도와 세기",
    },
    bondPrerequisite: {
      label: "친밀감 조건",
      shortLabel: "친밀감",
      description: "깊이 친해져야 성적 끌림이 켜지는 정도",
    },
    fluidity: {
      label: "유연함과 변화",
      shortLabel: "유동성",
      description: "예외를 열거나 시기에 따라 달라지는 폭",
    },
  },
  sublabels: {
    panromantic: {
      label: "판로맨틱 성향",
      detail: "성별과 상관없이 연애 감정이 열려 있어요.",
    },
    omniromantic: {
      label: "옴니로맨틱 성향",
      detail: "모든 성별의 다른 매력을 느끼며 연애해요.",
    },
    biromantic: {
      label: "바이로맨틱 성향",
      detail: "두 가지 이상 성별에게 연애 설렘을 느껴요.",
    },
    heteroromantic: {
      label: "헤테로로맨틱 성향",
      detail: "연애 감정은 주로 다른 성별을 향해요.",
    },
    homoromantic: {
      label: "호모로맨틱 성향",
      detail: "연애 감정은 주로 같은 성별을 향해요.",
    },
    gyneromantic: {
      label: "기네로맨틱 성향",
      detail: "연애 설렘이 주로 여성적 분위기에 반응해요.",
    },
    androromantic: {
      label: "안드로로맨틱 성향",
      detail: "연애 설렘이 주로 남성적 분위기에 반응해요.",
    },
    aromantic_leaning: {
      label: "에이로맨틱 성향",
      detail: "연애보다 편하고 독립적인 관계가 좋아요.",
    },
    pan_leaning: {
      label: "판섹슈얼 방향",
      detail: "친해지면 성별과 상관없이 끌려요.",
    },
    omni_leaning: {
      label: "옴니섹슈얼 방향",
      detail: "친해지면 모든 성별의 매력을 느껴요.",
    },
    bi_leaning: {
      label: "바이섹슈얼 방향",
      detail: "친해지면 여러 성별에게 끌림이 열려요.",
    },
    hetero_leaning: {
      label: "이성 중심 방향",
      detail: "가까워지면 주로 다른 성별에게 끌려요.",
    },
    homo_leaning: {
      label: "동성 중심 방향",
      detail: "가까워지면 주로 같은 성별에게 끌려요.",
    },
    gyne_leaning: {
      label: "여성적 표현 중심",
      detail: "가까워지면 여성스러운 분위기에 끌려요.",
    },
    andro_leaning: {
      label: "남성적 표현 중심",
      detail: "가까워지면 남성스러운 분위기에 끌려요.",
    },
    fluid_leaning: {
      label: "유동적인 방향",
      detail: "시기나 사람에 따라 방향이 달라져요.",
    },
    romantic_wider: {
      label: "연애 폭이 더 넓음",
      detail: "성적 끌림보다 사랑할 수 있는 성별이 더 넓어요.",
    },
    aligned_spectrum: {
      label: "연애와 끌림 일치",
      detail: "연애하고 싶은 방향과 성적 끌림이 같아요.",
    },
  },
  rhythms: {
    slow_deep_trust: {
      label: "천천히 깊어지는 호흡",
      detail: "서두르지 않고 대화를 나누며 신뢰를 쌓아 가는 상대와 편안해요.",
    },
    gentle_low_pressure: {
      label: "부담 없이 다정한 호흡",
      detail: "스킨십 속도보다 정서적 친밀감과 경계를 존중하는 상대가 잘 맞아요.",
    },
    open_beyond_labels: {
      label: "틀 없이 자유로운 호흡",
      detail: "정해진 성역할보다 사람 자체의 솔직한 매력을 즐기는 상대와 잘 통해요.",
    },
    expressive_chemistry: {
      label: "개성을 아끼는 호흡",
      detail: "서로의 분위기와 취향을 섬세하게 알아봐 주는 상대에게 크게 끌려요.",
    },
    flexible_evolving: {
      label: "유연하게 맞춰 가는 호흡",
      detail: "시기에 따른 감정 변화를 자연스럽게 열어 두는 상대와 오래 편안해요.",
    },
    clear_steady_bond: {
      label: "뚜렷하고 안정적인 호흡",
      detail: "감정 표현이 분명하고 한결같은 애정을 주는 상대와 안정감이 커요.",
    },
  },
  differentialTemplates: {
    gender_filter_off:
      "{card}번 카드에서 성별보다 사람 자체를 본다고 답해 {runnerUp} 대신 {primary}로 갈렸어요.",
    gender_nuance_active:
      "{card}번 카드에서 성별마다 다른 매력을 느낀다고 답해 {runnerUp} 대신 {primary}로 나왔어요.",
    multi_axis_balance:
      "{card}번 카드에서 여러 성별의 비중 차이가 드러나 {runnerUp}보다 {primary}에 가까워요.",
    nonbinary_openness:
      "{card}번 카드에서 중성적 매력에도 활짝 열려 있어 {runnerUp}보다 {primary}가 잘 맞아요.",
    bond_prerequisite:
      "{card}번 카드에서 깊이 친해져야 끌림이 켜진다고 답해 {runnerUp} 대신 {primary}로 나왔어요.",
    sexual_drive_low:
      "{card}번 카드에서 성적 끌림이 거의 없다고 답해 {runnerUp}과 나뉘어 {primary}로 나왔어요.",
    sexual_drive_rare:
      "{card}번 카드에서 아주 드문 순간에만 끌린다고 답해 {runnerUp} 대신 {primary}로 나왔어요.",
    exception_openness:
      "{card}번 카드에서 특별한 한 사람에겐 열려 있다고 답해 {runnerUp} 대신 {primary}로 나뉘었어요.",
    single_axis_steady:
      "{card}번 카드에서도 끌리는 방향이 변함없어 {runnerUp}보다 {primary}가 정확해요.",
    expression_centered:
      "{card}번 카드에서 성별보다 겉으로 풍기는 분위기에 끌려 {runnerUp} 대신 {primary}로 나왔어요.",
    fluid_shift:
      "{card}번 카드에서 시기와 기분에 따라 달라진다고 답해 {runnerUp}보다 {primary}가 맞아요.",
    romantic_sexual_split:
      "{card}번 카드에서 연애와 성적 끌림의 범위가 달라 {runnerUp}보다 {primary}가 가까워요.",
  },
  glossary: {
    title: "13종 지향성 도감",
    description: "13가지 지향성을 한눈에 비교해 보세요.",
    closeLabel: "돌아가기",
    yourResultTag: "내 결과",
    categories: {
      all: "전체 13",
      multisexual: "여러 성별",
      ace_spectrum: "에이스",
      monosexual_flexible: "한 방향",
      expression_fluid: "표현과 유동",
    },
    searchPlaceholder: "이름이나 키워드 검색",
    emptyText: "맞는 카드가 없어요.",
    neighborsLabel: "비슷한 유형",
  },
  questions: {
    1: {
      scene: "가까워진 시선",
      situation: "매력적인 여성과 눈이 마주쳤어요.",
      question: "거리가 가까워지면 어떤 느낌인가요?",
      options: {
        A: "강하게 심장이 뛰고 바로 끌려요",
        B: "기분 좋게 두근거리고 호감이 가요",
        C: "분위기에 따라 가끔만 떨려요",
        D: "멋지지만 설레지는 않아요",
      },
    },
    2: {
      scene: "숨결의 거리",
      situation: "매력적인 남성과 단둘이 가까워졌어요.",
      question: "그 순간 어떤 반응이 드나요?",
      options: {
        A: "강한 긴장감과 끌림이 바로 와요",
        B: "부드럽게 마음이 두근거려요",
        C: "아주 드물게 가끔만 떨려요",
        D: "멋질 뿐 설레지는 않아요",
      },
    },
    3: {
      scene: "틀을 벗어난 매력",
      situation: "남녀 어느 쪽에도 묶이지 않는 중성적인 사람을 만났어요.",
      question: "얼마나 끌리나요?",
      options: {
        A: "그 분위기 자체에 강하게 끌려요",
        B: "충분히 매력적이고 연애도 좋아요",
        C: "눈길은 가지만 설렘은 애매해요",
        D: "스타일은 좋지만 끌리진 않아요",
      },
    },
    4: {
      scene: "반하는 이유",
      situation: "누군가에게 푹 빠졌을 때를 떠올려 보세요.",
      question: "상대의 성별이 매력에 영향을 주나요?",
      options: {
        A: "성별은 아예 생각나지 않아요",
        B: "사람이 먼저고 성별은 거의 안 봐요",
        C: "성별마다 다른 매력을 각각 즐겨요",
        D: "특정 성별일 때 확실히 끌려요",
      },
    },
    5: {
      scene: "목소리로 반한 사람",
      situation: "목소리만으로 반했는데 생각했던 성별과 달랐어요.",
      question: "설렘은 어떻게 변할까요?",
      options: {
        A: "조금도 식지 않고 그대로 좋아요",
        B: "잠깐 놀라지만 금방 받아들여요",
        C: "고민되지만 정말 잘 맞으면 가능해요",
        D: "설렘은 줄고 좋은 친구로 남아요",
      },
    },
    6: {
      scene: "처음 만난 이상형",
      situation: "완벽한 이상형인 낯선 사람을 처음 만났어요.",
      question: "초면에도 성적 설렘이 켜지나요?",
      options: {
        A: "깊이 친해지기 전엔 전혀 없어요",
        B: "초반엔 거의 없고 시간이 필요해요",
        C: "약간 설레고 친해질수록 커져요",
        D: "첫눈에도 바로 강하게 끌려요",
      },
    },
    7: {
      scene: "성적 끌림 빈도",
      situation: "다정한 애정과 따로 떼어 생각해 보세요.",
      question: "육체적 끌림이 얼마나 자주 드나요?",
      options: {
        A: "거의 없거나 아예 없어요",
        B: "아주 특별한 순간에만 가끔 스쳐요",
        C: "마음 맞는 사람을 만나면 자연스러워요",
        D: "일상에서 자주 선명하게 느껴요",
      },
    },
    8: {
      scene: "연애와 끌림",
      situation: "사귀고 싶은 성별과 성적으로 끌리는 성별을 비교해 보세요.",
      question: "두 범위가 서로 같은가요?",
      options: {
        A: "거의 똑같아요",
        B: "연애할 수 있는 폭이 더 넓어요",
        C: "연애는 좋지만 성적 관계는 없어도 돼요",
        D: "연애도 성적 끌림도 크게 안 와닿아요",
      },
    },
    9: {
      scene: "단 한 사람의 예외",
      situation: "평소 취향과 다르지만 모든 게 통하는 한 사람을 만났어요.",
      question: "평소 기준을 넘을 수 있나요?",
      options: {
        A: "망설임 없이 가능해요",
        B: "정말 특별한 한 사람이라면 가능해요",
        C: "마음은 통해도 연애까지는 어려워요",
        D: "아무리 잘 맞아도 친구로 남아요",
      },
    },
    10: {
      scene: "돌아본 나",
      situation: "지금까지 누군가에게 끌렸던 순간들을 떠올려 보세요.",
      question: "나와 가장 비슷한 문장은 무엇인가요?",
      options: {
        A: "시기와 기분에 따라 계속 바뀌어요",
        B: "성별보다 여성적, 남성적 분위기에 끌려요",
        C: "대체로 열려 있고 사람마다 달라요",
        D: "시간이 지나도 한결같이 뚜렷해요",
      },
    },
  },
  orientations: {
    pansexual: {
      name: "판섹슈얼",
      shortTag: "성별 상관없이 사람 자체에 끌리는 편",
      summary: "상대의 성별을 따지지 않고 그 사람만의 매력에 그대로 끌려요.",
      deepDive:
        "누군가에게 반할 때 성별이 기준이 되지 않아요. 어떤 성별이든 대화가 통하고 마음이 움직이면 자연스럽게 설렘과 끌림이 열립니다.",
      keywords: ["성별 무관", "사람 중심", "열린 끌림"],
      comparisonTip:
        "옴니섹슈얼은 성별마다 다른 매력을 또렷이 느끼는 반면, 판섹슈얼은 성별 자체가 조건이 되지 않아요.",
    },
    bisexual: {
      name: "바이섹슈얼",
      shortTag: "두 가지 이상 성별에 끌리는 편",
      summary: "같은 성별과 다른 성별을 포함해 여러 성별에게 끌려요.",
      deepDive:
        "모든 성별에 꼭 반반 똑같이 끌릴 필요는 없어요. 성별마다 비중이 달라도 여러 성별에게 꾸준히 마음을 열 수 있어요.",
      keywords: ["여러 성별", "자유로운 비중", "다양한 매력"],
      comparisonTip:
        "플렉서블은 드문 예외에 가깝지만, 바이섹슈얼은 여러 성별에 대한 끌림이 중심에 있어요.",
    },
    omnisexual: {
      name: "옴니섹슈얼",
      shortTag: "모든 성별의 다른 매력을 즐기는 편",
      summary: "모든 성별에 열려 있으며 각 성별의 매력을 다르게 느껴요.",
      deepDive:
        "성별을 지우기보다 여성적, 남성적, 중성적 매력을 각각 다른 색으로 또렷이 느껴요. 시기에 따라 비중이 달라져도 전체에 열려 있어요.",
      keywords: ["모든 성별", "매력 구분", "섬세한 취향"],
      comparisonTip:
        "판섹슈얼은 성별을 거의 의식하지 않고, 옴니섹슈얼은 성별마다 다른 매력을 분명히 즐겨요.",
    },
    demisexual: {
      name: "데미섹슈얼",
      shortTag: "깊이 친해진 뒤에 끌림이 켜지는 편",
      summary: "첫인상보다 깊은 신뢰와 친밀감이 쌓여야 성적 끌림이 생겨요.",
      deepDive:
        "낯선 사람에게는 설렘이 잘 켜지지 않지만, 마음을 깊이 열고 믿게 된 상대에게는 강한 친밀감과 끌림이 열려요.",
      keywords: ["친밀감 우선", "깊은 신뢰", "천천히 열림"],
      comparisonTip:
        "단순히 신중한 태도와 달리, 친밀해지기 전에는 성적 끌림 자체가 거의 생기지 않아요.",
    },
    asexual: {
      name: "에이섹슈얼",
      shortTag: "성적 끌림 없이도 풍요로운 관계",
      summary: "성적 끌림을 거의 느끼지 않으며 연애나 애정은 별개로 존재해요.",
      deepDive:
        "성적 끌림이 없다고 사랑이 적은 건 아니에요. 따뜻한 연애나 깊은 동반자 관계 등 나만의 방식으로 풍요로운 관계를 맺어요.",
      keywords: ["비성적 끌림", "연애와 분리", "나만의 친밀감"],
      comparisonTip:
        "그레이섹슈얼은 드물게 끌림이 스치지만, 에이섹슈얼은 일상에서 성적 끌림이 거의 없어요.",
    },
    graysexual: {
      name: "그레이섹슈얼",
      shortTag: "아주 드문 순간에만 끌리는 편",
      summary: "성적 끌림이 매우 드물거나 특별한 순간에만 약하게 나타나요.",
      deepDive:
        "평소에는 성적 끌림이 조용하지만 드문 인연이나 분위기에서 스치듯 나타나요. 내 속도에 맞춰 관계를 조율할 때 가장 편해요.",
      keywords: ["드문 끌림", "중간 영역", "특별한 순간"],
      comparisonTip:
        "데미섹슈얼은 친밀감이 조건이지만, 그레이섹슈얼은 친밀감과 무관하게 빈도 자체가 드물어요.",
    },
    heterosexual: {
      name: "헤테로섹슈얼",
      shortTag: "다른 성별에게 뚜렷하게 끌리는 편",
      summary: "다른 성별에게 연애 감정과 성적 끌림이 한결같이 향해요.",
      deepDive:
        "설렘과 연애 감정이 다른 성별과 함께할 때 가장 선명하게 켜져요. 같은 성별과는 편한 우정을 나누고 연애는 이성 방향에 집중돼요.",
      keywords: ["이성 중심", "한결같음", "분명한 취향"],
      comparisonTip:
        "헤테로플렉서블과 달리 예외 상황에서도 같은 성별에게 연애 감정이 잘 열리지 않아요.",
    },
    homosexual: {
      name: "호모섹슈얼",
      shortTag: "같은 성별에게 뚜렷하게 끌리는 편",
      summary: "같은 성별에게 연애 감정과 성적 끌림이 한결같이 향해요.",
      deepDive:
        "같은 성별과의 호흡 속에서 가장 깊은 설렘과 끌림을 느껴요. 연애와 친밀한 사랑이 일관되게 같은 성별을 향해 흐릅니다.",
      keywords: ["동성 중심", "뚜렷한 공명", "한결같음"],
      comparisonTip:
        "호모플렉서블과 달리 예외 상황에서도 다른 성별에게 성적 끌림이 거의 열리지 않아요.",
    },
    heteroflexible: {
      name: "헤테로플렉서블",
      shortTag: "이성 중심이지만 예외엔 열린 편",
      summary: "주로 다른 성별에게 끌리지만 아주 특별한 예외는 열려 있어요.",
      deepDive:
        "일상적인 이상형은 다른 성별에 놓여 있지만, 벽을 완전히 닫지 않아 드문 인연 앞에서 유연하게 마음을 열 수 있어요.",
      keywords: ["이성 중심", "드문 예외", "유연한 경계"],
      comparisonTip:
        "바이섹슈얼보다 한쪽 비중이 훨씬 크고, 헤테로섹슈얼보다 예외에 열려 있어요.",
    },
    homoflexible: {
      name: "호모플렉서블",
      shortTag: "동성 중심이지만 예외엔 열린 편",
      summary: "주로 같은 성별에게 끌리지만 아주 특별한 예외는 열려 있어요.",
      deepDive:
        "마음이 향하는 중심은 같은 성별에 깊이 놓여 있어요. 동시에 아주 드문 인연 앞에서도 감정을 억지로 막지 않는 여유가 있어요.",
      keywords: ["동성 중심", "드문 예외", "유연한 경계"],
      comparisonTip:
        "바이섹슈얼보다 동성 방향이 뚜렷하고, 호모섹슈얼보다 예외에 열려 있어요.",
    },
    gynesexual: {
      name: "기네섹슈얼",
      shortTag: "여성스러운 분위기와 표현에 끌리는 편",
      summary: "상대의 성별 이름보다 여성스러운 분위기와 표현에 강하게 끌려요.",
      deepDive:
        "내 성별을 남녀로 한정하지 않거나, 상대의 정체성과 상관없이 여성적인 분위기에 꾸준히 설렘을 느낄 때 딱 맞는 표현이에요.",
      keywords: ["여성적 매력", "분위기 중심", "표현 반응"],
      comparisonTip:
        "내 성별에 따라 이름이 바뀌는 분류와 달리 끌리는 여성적 매력 자체를 가리켜요.",
    },
    androsexual: {
      name: "안드로섹슈얼",
      shortTag: "남성스러운 분위기와 표현에 끌리는 편",
      summary: "상대의 성별 이름보다 남성스러운 분위기와 표현에 강하게 끌려요.",
      deepDive:
        "내 성별을 남녀로 한정하지 않거나, 상대의 라벨과 상관없이 남성적인 스타일과 분위기에 꾸준히 설렘을 느낄 때 잘 어울려요.",
      keywords: ["남성적 매력", "분위기 중심", "표현 반응"],
      comparisonTip:
        "내 성별 기준으로 부르는 분류와 달리 남성적 표현에 끌리는 마음 자체를 설명해요.",
    },
    fluid_questioning: {
      name: "플루이드 및 탐색 스펙트럼",
      shortTag: "시기와 마음에 따라 흐르는 편",
      summary: "끌리는 방향이 시기에 따라 바뀌거나 하나의 이름에 묶지 않고 열어 둔 상태예요.",
      deepDive:
        "끌림은 평생 고정된 표가 아니라 살아 움직일 수 있어요. 아직 한 단어로 묶지 않은 여백 자체가 지금 나를 가장 솔직하게 보여 줘요.",
      keywords: ["흐르는 끌림", "열린 탐색", "자유로운 여백"],
      comparisonTip:
        "한 이름에 억지로 맞추기보다 변화하고 알아가는 과정 자체를 존중하는 자리예요.",
    },
  },
}
