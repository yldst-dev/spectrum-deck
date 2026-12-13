import type { Dictionary } from "../types.ts"

export const enDictionary: Dictionary = {
  locale: "en",
  localeName: "English",
  meta: {
    title: "Spectrum Deck | 10-Card Orientation Deck",
    description: "Flip 10 quick cards to explore 13 sexual and romantic orientations privately.",
  },
  brand: {
    name: "Spectrum Deck",
    subtitle: "13-Card Deck",
  },
  header: {
    glossaryButton: "13-Card Atlas",
    menuLabel: "Language and theme",
    languageLabel: "Language",
    themeLight: "Light",
    themeDark: "Dark",
    themeToggleLabel: "Theme",
  },
  setup: {
    headline: "Your attraction in 10 cards",
    lead: "Flip 10 quick moments to find your match among 13 orientations.",
    privacyNotice: "Calculated on your device only, never stored on a server",
    genderLabel: "Your gender",
    genderHelper: "Only used to map relative terms like straight or gay.",
    genders: {
      male: { label: "Male", hint: "Male baseline" },
      female: { label: "Female", hint: "Female baseline" },
      nonbinary: { label: "Nonbinary", hint: "Expression focus" },
      unspecified: { label: "Skip", hint: "No baseline" },
    },
    startButton: "Deal the Deck",
    deckCountLabel: "10 Cards",
    estimatedTime: "1 min",
  },
  deck: {
    undoLabel: "Back",
    undoHint: "Previous card (Backspace)",
    keyboardHint: "Press 1 to 4 to choose",
    swipeHint: "Swipe left to go back",
    swipeBackCue: "Previous",
    swipeKeepCue: "Keep pick",
    previousAnswerTag: "Last pick",
    cardCounterSuffix: "Card",
    progressLabel: "Progress",
  },
  reveal: {
    sealedTitle: "Your card is ready",
    sealedLead: "Flip to uncover your match.",
    openCardButton: "Flip Result Card",
    sharedBanner: "Shared result card.",
    takeOwnTestButton: "Try Yourself",
    primaryBadge: "Your Match",
    runnerUpLabel: "Closest runner-up",
    tabs: {
      overview: "Summary",
      spectrum: "Heptagon",
      comparison: "Matches",
    },
    deepDiveHeading: "Pattern",
    keywordsHeading: "Traits",
    differentialHeading: "Why This Card",
    differentialCardBadge: "Key Card",
    neighborNoteHeading: "Nearby Difference",
    compatibilityHeading: "Compatible Types",
    rhythmHeading: "Best Relationship Rhythm",
    spectrumHeading: "7-Axis Heptagon",
    spectrumLead: "Tap or hover any axis to inspect it.",
    shareButton: "Copy Link",
    shareCopiedToast: "Summary link copied.",
    shareFailedToast: "Could not copy. Please copy from the address bar.",
    sharePrivacyHint: "Raw card answers are never included",
    restartButton: "Play Again",
    glossaryAction: "All 13 Cards",
  },
  vectors: {
    attrFem: {
      label: "Feminine",
      shortLabel: "Feminine",
      description: "Pull toward women or feminine energy",
    },
    attrMasc: {
      label: "Masculine",
      shortLabel: "Masculine",
      description: "Pull toward men or masculine energy",
    },
    attrNb: {
      label: "Nonbinary",
      shortLabel: "Nonbinary",
      description: "Openness to androgynous or nonbinary presence",
    },
    genderBlindness: {
      label: "Gender-Blind",
      shortLabel: "Gender-Blind",
      description: "How much the person matters over gender",
    },
    sexualDrive: {
      label: "Sexual Drive",
      shortLabel: "Sexual Drive",
      description: "How often physical sexual pull shows up",
    },
    bondPrerequisite: {
      label: "Bond First",
      shortLabel: "Bond First",
      description: "How strongly trust must form before desire",
    },
    fluidity: {
      label: "Fluidity",
      shortLabel: "Fluidity",
      description: "Room for rare exceptions or shifts over time",
    },
  },
  sublabels: {
    panromantic: { label: "Panromantic", detail: "Romance opens freely regardless of gender." },
    omniromantic: { label: "Omniromantic", detail: "Romance spans all genders with distinct charm." },
    biromantic: { label: "Biromantic", detail: "Romance extends across two or more genders." },
    heteroromantic: { label: "Heteroromantic", detail: "Romance flows mostly toward another gender." },
    homoromantic: { label: "Homoromantic", detail: "Romance flows mostly toward the same gender." },
    gyneromantic: { label: "Gyneromantic", detail: "Romance responds mostly to feminine energy." },
    androromantic: { label: "Androromantic", detail: "Romance responds mostly to masculine energy." },
    aromantic_leaning: { label: "Aromantic Lean", detail: "Independent closeness fits better than romance." },
    pan_leaning: { label: "Pansexual Lean", detail: "Once close, attraction has no gender filter." },
    omni_leaning: { label: "Omnisexual Lean", detail: "Once close, you enjoy every gender's nuance." },
    bi_leaning: { label: "Bisexual Lean", detail: "Once close, pull opens across multiple genders." },
    hetero_leaning: { label: "Cross-Gender Lean", detail: "Once close, pull centers on another gender." },
    homo_leaning: { label: "Same-Gender Lean", detail: "Once close, pull centers on the same gender." },
    gyne_leaning: { label: "Feminine-Led", detail: "Once close, feminine expression drives pull." },
    andro_leaning: { label: "Masculine-Led", detail: "Once close, masculine expression drives pull." },
    fluid_leaning: { label: "Fluid Lean", detail: "Direction adapts across chapters and people." },
    romantic_wider: { label: "Wider Romance", detail: "Romantic range spans more genders than sexual pull." },
    aligned_spectrum: { label: "Aligned Pull", detail: "Romance and sexual pull point the same way." },
  },
  rhythms: {
    slow_deep_trust: {
      label: "Slow, trust-first pace",
      detail: "Best with partners who enjoy building real closeness without rushing.",
    },
    gentle_low_pressure: {
      label: "Low-pressure warmth",
      detail: "Best with partners who prize emotional closeness and respect boundaries.",
    },
    open_beyond_labels: {
      label: "Unboxed, honest flow",
      detail: "Clicks naturally with people who care about character over roles.",
    },
    expressive_chemistry: {
      label: "Nuanced chemistry",
      detail: "Thrives with partners who notice and celebrate distinct personal style.",
    },
    flexible_evolving: {
      label: "Adaptable rhythm",
      detail: "Fits smoothly with open-minded partners comfortable with evolving dynamics.",
    },
    clear_steady_bond: {
      label: "Clear, steady bond",
      detail: "Feels grounded with straightforward partners who share steady affection.",
    },
  },
  differentialTemplates: {
    gender_filter_off:
      "Card {card} put the person ahead of gender, choosing {primary} over {runnerUp}.",
    gender_nuance_active:
      "Card {card} highlighted distinct gender nuances, choosing {primary} over {runnerUp}.",
    multi_axis_balance:
      "Card {card} reflected your own balance across genders, fitting {primary} over {runnerUp}.",
    nonbinary_openness:
      "Card {card} showed openness beyond binary lines, favoring {primary} over {runnerUp}.",
    bond_prerequisite:
      "Card {card} showed trust must come before desire, choosing {primary} over {runnerUp}.",
    sexual_drive_low:
      "Card {card} showed little to no daily sexual pull, separating {primary} from {runnerUp}.",
    sexual_drive_rare:
      "Card {card} showed rare sparks in special moments, placing {primary} ahead of {runnerUp}.",
    exception_openness:
      "Card {card} left space for one rare exception, choosing {primary} over {runnerUp}.",
    single_axis_steady:
      "Card {card} kept your main direction steady, confirming {primary} over {runnerUp}.",
    expression_centered:
      "Card {card} focused on outward expression over labels, choosing {primary} over {runnerUp}.",
    fluid_shift:
      "Card {card} showed attraction moving over time, fitting {primary} better than {runnerUp}.",
    romantic_sexual_split:
      "Card {card} separated romantic range from sexual pull, fitting {primary} over {runnerUp}.",
  },
  glossary: {
    title: "13-Card Atlas",
    description: "Compare every orientation in the deck.",
    closeLabel: "Back to Deck",
    yourResultTag: "Your Match",
    categories: {
      all: "All 13",
      multisexual: "Multi",
      ace_spectrum: "Ace",
      monosexual_flexible: "Single",
      expression_fluid: "Fluid",
    },
    searchPlaceholder: "Search card or trait",
    emptyText: "No matching cards.",
    neighborsLabel: "Nearby",
  },
  questions: {
    1: {
      scene: "Across the Room",
      situation: "You lock eyes with an attractive woman.",
      question: "What happens as she steps closer?",
      options: {
        A: "Instant rush and strong pull",
        B: "Warm, sweet butterflies",
        C: "Occasional spark if the mood clicks",
        D: "Admiration without romantic spark",
      },
    },
    2: {
      scene: "Close Quarters",
      situation: "You stand close to an attractive man.",
      question: "How do you react?",
      options: {
        A: "Clear jolt of physical pull",
        B: "Soft, warm flutter",
        C: "Rare spark on occasion",
        D: "Looks great, zero romantic spark",
      },
    },
    3: {
      scene: "Beyond Labels",
      situation: "You meet someone strikingly androgynous.",
      question: "How strongly do they pull you in?",
      options: {
        A: "Deeply drawn to that energy",
        B: "Clearly attractive and open to date",
        C: "Intriguing, unsure about romance",
        D: "Cool style, no personal spark",
      },
    },
    4: {
      scene: "What Draws You",
      situation: "Think of someone who truly captivated you.",
      question: "Does their gender flavor the spark?",
      options: {
        A: "Gender disappears completely",
        B: "Person first, gender fades out",
        C: "Each gender hits differently and I like it",
        D: "A specific gender leads my attraction",
      },
    },
    5: {
      scene: "Voice First",
      situation: "You fall for someone by voice, then learn their gender surprised you.",
      question: "What happens to the spark?",
      options: {
        A: "Nothing changes at all",
        B: "Brief pause, then still drawn",
        C: "Depends on how deep we click",
        D: "Settles cleanly into friendship",
      },
    },
    6: {
      scene: "First Sight",
      situation: "A stranger who matches your ideal walks in.",
      question: "Can sexual tension switch on right away?",
      options: {
        A: "Never without deep trust first",
        B: "Rarely early, needs real closeness",
        C: "Light spark early, stronger later",
        D: "Yes, right away on sight",
      },
    },
    7: {
      scene: "Everyday Pull",
      situation: "Set emotional love aside for a second.",
      question: "How often do you feel physical sexual pull?",
      options: {
        A: "Almost never or never",
        B: "Only rarely in special moments",
        C: "Naturally when someone clicks",
        D: "Often and vividly",
      },
    },
    8: {
      scene: "Heart vs Body",
      situation: "Compare who you want to date against who sparks desire.",
      question: "Do those two circles match?",
      options: {
        A: "Yes, almost identically",
        B: "My romantic circle is wider",
        C: "Deep romance, sex is optional",
        D: "Neither feels very strong",
      },
    },
    9: {
      scene: "One Exception",
      situation: "Picture one extraordinary person outside your usual type.",
      question: "Could they pull you past your usual line?",
      options: {
        A: "Yes, without hesitation",
        B: "Maybe for that one rare person",
        C: "Close emotionally, not romantically",
        D: "No, always strictly friendship",
      },
    },
    10: {
      scene: "Looking Back",
      situation: "Think about everyone who has caught your eye over time.",
      question: "Which sounds most like you?",
      options: {
        A: "It shifts with moods and seasons",
        B: "Feminine or masculine vibe over identity",
        C: "Open and slightly different each time",
        D: "Clear and steady over the years",
      },
    },
  },
  orientations: {
    pansexual: {
      name: "Pansexual",
      shortTag: "Person-first beyond gender",
      summary: "Attracted to people regardless of gender.",
      deepDive:
        "Gender fades out once you connect with someone. Authentic resonance leads both romance and physical pull across every gender.",
      keywords: ["Gender-blind", "Person-first", "Open"],
      comparisonTip:
        "Omnisexual people notice each gender's distinct flavor, while pansexual pull sets gender aside.",
    },
    bisexual: {
      name: "Bisexual",
      shortTag: "Attracted to more than one gender",
      summary: "Romantic and sexual pull across two or more genders.",
      deepDive:
        "It never needs a 50/50 split. Your attraction can carry different rhythms across genders while remaining steady and core.",
      keywords: ["Multi-gender", "Own balance", "Nuanced"],
      comparisonTip:
        "Flexible types involve rare exceptions, while bisexuality reflects sustained pull across genders.",
    },
    omnisexual: {
      name: "Omnisexual",
      shortTag: "All genders with vivid nuance",
      summary: "Open to every gender while enjoying each gender's distinct charm.",
      deepDive:
        "Feminine, masculine, and androgynous energies each carry their own color for you without closing off any gender.",
      keywords: ["All genders", "Gender-aware", "Plural"],
      comparisonTip:
        "Pansexual attraction sets gender aside, while omnisexual attraction actively appreciates it.",
    },
    demisexual: {
      name: "Demisexual",
      shortTag: "Desire unlocked by deep trust",
      summary: "Sexual pull stays off until deep emotional closeness builds.",
      deepDive:
        "Strangers rarely spark physical desire. Once genuine safety and trust take root, attraction can switch on vividly.",
      keywords: ["Bond-first", "Trust needed", "Ace spectrum"],
      comparisonTip:
        "More than choosing to wait: before closeness forms, instinctive sexual pull stays silent.",
    },
    asexual: {
      name: "Asexual",
      shortTag: "Full connection without sexual pull",
      summary: "Little to no instinctive sexual attraction toward others.",
      deepDive:
        "No sexual pull never means less warmth or love. You can build rich romantic or non-romantic bonds on your own terms.",
      keywords: ["Non-sexual", "Split love", "Self-defined"],
      comparisonTip:
        "Graysexual people feel occasional sparks, while asexual pull stays consistently absent.",
    },
    graysexual: {
      name: "Graysexual",
      shortTag: "Rare, fleeting sparks",
      summary: "Sexual pull appears only rarely or under special moments.",
      deepDive:
        "Most days stay quiet without sexual pull, yet rare dynamics can spark clear desire at your own natural pace.",
      keywords: ["Rare sparks", "Middle ground", "Contextual"],
      comparisonTip:
        "Unlike demisexuality's bond gate, graysexuality is defined by low frequency overall.",
    },
    heterosexual: {
      name: "Heterosexual",
      shortTag: "Steady pull toward another gender",
      summary: "Clear, consistent pull toward a different gender.",
      deepDive:
        "Romance and physical spark align steadily with another gender while friendships stay wide open.",
      keywords: ["Cross-gender", "Steady", "Clear"],
      comparisonTip:
        "Unlike heteroflexible profiles, even remarkable same-gender chemistry stays platonic.",
    },
    homosexual: {
      name: "Homosexual",
      shortTag: "Steady pull toward the same gender",
      summary: "Clear, consistent pull toward the same gender.",
      deepDive:
        "Your deepest emotional flutter and physical resonance show up reliably with people of the same gender.",
      keywords: ["Same-gender", "Steady", "Clear"],
      comparisonTip:
        "Unlike homoflexible profiles, attraction rarely shifts across gender lines.",
    },
    heteroflexible: {
      name: "Heteroflexible",
      shortTag: "Mostly cross-gender, rare exception",
      summary: "Mostly attracted to another gender, open to one rare exception.",
      deepDive:
        "Your everyday pull centers on another gender while leaving quiet space if an extraordinary connection appears.",
      keywords: ["Primary anchor", "Rare edge", "Flexible"],
      comparisonTip:
        "More one-sided than bisexuality, yet more open to exceptions than strictly straight.",
    },
    homoflexible: {
      name: "Homoflexible",
      shortTag: "Mostly same-gender, rare exception",
      summary: "Mostly attracted to the same gender, open to one rare exception.",
      deepDive:
        "Same-gender connection forms your center while leaving room for an unexpected spark.",
      keywords: ["Same anchor", "Rare edge", "Flexible"],
      comparisonTip:
        "More one-sided than bisexuality, yet more open to exceptions than strictly homosexual.",
    },
    gynesexual: {
      name: "Gynesexual",
      shortTag: "Drawn to feminine energy",
      summary: "Attracted to femininity and feminine expression itself.",
      deepDive:
        "Names the feminine energy that draws you in directly without tying your attraction to binary labels.",
      keywords: ["Feminine", "Expression", "Unboxed"],
      comparisonTip:
        "Points straight to feminine expression regardless of your own gender.",
    },
    androsexual: {
      name: "Androsexual",
      shortTag: "Drawn to masculine energy",
      summary: "Attracted to masculinity and masculine expression itself.",
      deepDive:
        "Names the masculine warmth and presence you gravitate toward without relying on binary terms.",
      keywords: ["Masculine", "Expression", "Unboxed"],
      comparisonTip:
        "Points straight to masculine expression regardless of your own gender.",
    },
    fluid_questioning: {
      name: "Fluid & Exploring",
      shortTag: "Shifting across seasons",
      summary: "Attraction moves with time or stays free of a fixed label.",
      deepDive:
        "Attraction does not have to stay still to be real. Leaving room to evolve is an honest answer in itself.",
      keywords: ["Shifting", "Exploring", "Open"],
      comparisonTip:
        "Honors movement and discovery rather than rushing into a static box.",
    },
  },
}
