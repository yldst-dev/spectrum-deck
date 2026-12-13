import type {
  CardNumber,
  ChoiceKey,
  DifferentialReasonKey,
  Locale,
  OrientationCategory,
  OrientationId,
  RelationshipRhythmKey,
  SublabelKey,
  UserGender,
  VectorKey,
} from "../orientation/types.ts"

export interface QuestionCopy {
  scene: string
  situation: string
  question: string
  options: Record<ChoiceKey, string>
}

export interface OrientationCopy {
  name: string
  shortTag: string
  summary: string
  deepDive: string
  keywords: readonly [string, string, string]
  comparisonTip: string
}

export interface Dictionary {
  locale: Locale
  localeName: string
  meta: {
    title: string
    description: string
  }
  brand: {
    name: string
    subtitle: string
  }
  header: {
    glossaryButton: string
    menuLabel: string
    languageLabel: string
    themeLight: string
    themeDark: string
    themeToggleLabel: string
  }
  setup: {
    headline: string
    lead: string
    privacyNotice: string
    genderLabel: string
    genderHelper: string
    genders: Record<
      UserGender,
      {
        label: string
        hint: string
      }
    >
    startButton: string
    deckCountLabel: string
    estimatedTime: string
  }
  deck: {
    undoLabel: string
    undoHint: string
    keyboardHint: string
    swipeHint: string
    swipeBackCue: string
    swipeKeepCue: string
    previousAnswerTag: string
    cardCounterSuffix: string
    progressLabel: string
  }
  reveal: {
    sealedTitle: string
    sealedLead: string
    openCardButton: string
    sharedBanner: string
    takeOwnTestButton: string
    primaryBadge: string
    runnerUpLabel: string
    tabs: {
      overview: string
      spectrum: string
      comparison: string
    }
    deepDiveHeading: string
    keywordsHeading: string
    differentialHeading: string
    differentialCardBadge: string
    neighborNoteHeading: string
    compatibilityHeading: string
    rhythmHeading: string
    spectrumHeading: string
    spectrumLead: string
    shareButton: string
    shareCopiedToast: string
    shareFailedToast: string
    sharePrivacyHint: string
    restartButton: string
    glossaryAction: string
  }
  vectors: Record<
    VectorKey,
    {
      label: string
      shortLabel: string
      description: string
    }
  >
  sublabels: Record<
    SublabelKey,
    {
      label: string
      detail: string
    }
  >
  rhythms: Record<
    RelationshipRhythmKey,
    {
      label: string
      detail: string
    }
  >
  differentialTemplates: Record<DifferentialReasonKey, string>
  glossary: {
    title: string
    description: string
    closeLabel: string
    yourResultTag: string
    categories: Record<"all" | OrientationCategory, string>
    searchPlaceholder: string
    emptyText: string
    neighborsLabel: string
  }
  questions: Record<CardNumber, QuestionCopy>
  orientations: Record<OrientationId, OrientationCopy>
}
