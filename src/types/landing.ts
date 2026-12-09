export type Audience = 'professores' | 'especialistas';

export type FeatureStatus = 'live' | 'validating';

export type FeatureIconKey =
  | 'sparkles'
  | 'printer'
  | 'layers'
  | 'fileText'
  | 'barChart'
  | 'clipboardCheck'
  | 'compass'
  | 'eye'
  | 'messageSquare'
  | 'school';

export type SectionNavIconKey =
  | 'listChecks'
  | 'barChart'
  | 'sliders'
  | 'sparkles'
  | 'shield'
  | 'building'
  | 'help';

export interface SectionNavItem {
  id: string;
  label: string;
  icon: SectionNavIconKey;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface DemoOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface DemoTab {
  id: string;
  interest: string;
  subject: string;
  topic: string;
  question: string;
  options: DemoOption[];
}

export interface FeatureItem {
  id: string;
  icon: FeatureIconKey;
  title: string;
  description: string;
  status: FeatureStatus;
}

export interface WhereItem {
  title: string;
  description: string;
  emphasis?: string;
  descriptionAfter?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface HighlightDocumentData {
  variant: 'pei' | 'relatorio';
  docLabel: string;
  docTitle: string;
  studentLabel: string;
  periodLabel: string;
  bars: Array<{
    label: string;
    value: number;
    accent?: boolean;
  }>;
  transferNote: string;
  blocks: Array<{
    title: string;
    detail: string;
  }>;
}

export interface HighlightConfig {
  badgeStatus: FeatureStatus;
  badgeLabel: string;
  title: string;
  bodyBeforeBold: string;
  bodyBold: string;
  bodyAfterBold: string;
  checklist: string[];
  note?: string;
  document: HighlightDocumentData;
}

export interface PageContent {
  audience: Audience;
  meta: {
    title: string;
    description: string;
  };
  switchAudience: {
    prompt: string;
    linkLabel: string;
    to: string;
  };
  hero: {
    title: string;
    subtitleBeforeItalic?: string;
    subtitleItalic?: string;
    subtitleAfterItalic: string;
    primaryCta: string;
    secondaryCta: string;
    trialNote: string;
  };
  sectionNav: SectionNavItem[];
  video: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  howItWorks: {
    title: string;
    subtitle: string;
    steps: StepItem[];
  };
  highlight: HighlightConfig;
  features: {
    title: string;
    subtitle: string;
    items: FeatureItem[];
  };
  whereItFits: {
    title: string;
    subtitle: string;
    items: WhereItem[];
  };
  socialProof: {
    title: string;
    subtitle: string;
    items: string[];
  };
  security: {
    title: string;
    subtitle: string;
    items: string[];
  };
  whatItIsNot: {
    title: string;
    subtitle: string;
    items: string[];
  };
  networks?: {
    title: string;
    subtitle: string;
    items: string[];
    ctaLabel: string;
  };
  faq: {
    title: string;
    items: FaqItem[];
  };
  finalCta: {
    title: string;
    description: string;
    primaryButton: string;
    secondaryButton: string;
    whatsappPrompt: string;
  };
}
