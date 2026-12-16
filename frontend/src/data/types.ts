import type { Locale } from '../i18n/copy';

export type { Locale };
/** Every visible professional string carries both languages. */
export type Localized = Record<Locale, string>;
export const text = (en: string, vi: string): Localized => ({ en, vi });
/** A technology or proper name that is the same in both languages. */
export const same = (value: string): Localized => ({ en: value, vi: value });

export type EmployerId = 'home-credit' | 'inceptionlabs' | 'pls';
export type ProjectId =
  | 'apexvoid-trading'
  | 'ccss'
  | 'infomart-stream'
  | 'aws-kubernetes'
  | 'callcraft'
  | 'contact-center'
  | 'zalo-genesys'
  | 'vpbank'
  | 'fe-credit';

export type MetricUnit =
  | 'percent'
  | 'years'
  | 'users'
  | 'workloads'
  | 'minutes'
  | 'hours'
  | 'days'
  | 'incidents-per-month';

export type EngineeringMetric = {
  value: number;
  unit: MetricUnit;
  /** Starting point of a before-and-after figure. */
  from?: { value: number; unit: MetricUnit };
  approximate?: boolean;
  atLeast?: boolean;
  label: Localized;
  context: Localized;
  reference: EmployerId | ProjectId | 'career';
  /** Where the figure is stated in the résumé. */
  source: string;
};

/** A sentence, with **emphasis** marks and the metrics it quotes. */
export type Statement = { text: Localized; metrics?: readonly string[] };

export type ProfessionalExperience = {
  id: EmployerId;
  company: string;
  role: string;
  /** Inclusive months, YYYY-MM. No end means the role is current. */
  start: string;
  end?: string;
  positioning: Localized;
  highlights: Statement[];
  more: Statement[];
  recognition?: Localized;
};

/** An architecture drawing by the owner, approved for publication. */
export type ProjectDiagram = {
  id: 'ccss' | 'sip-proxy' | 'zalo-genesys';
  alt: Localized;
  caption: Localized;
};

export type ProjectSummary = {
  id: ProjectId;
  name: Localized;
  subtitle?: Localized;
  domain: Localized;
  role: Localized;
  summary: Statement;
  highlights: Statement[];
  /** Metric ids shown as headline results. */
  outcomes: readonly string[];
  /** A verified result that has no number. */
  outcomeNote?: Localized;
  stack: string[];
  start?: string;
  end?: string;
  featured?: boolean;
  links?: { label: Localized; href: string }[];
  diagram?: ProjectDiagram;
};

export type TechnicalCapability = {
  id: string;
  name: Localized;
  skills: string[];
  /** Networking and enterprise platforms sit beside the six core groups. */
  specialized?: boolean;
};

export type Education = {
  place: string;
  subject: Localized;
  start: string;
  end: string;
  details: Localized[];
};
export type Certification = { name: Localized; year: number };
export type Award = { name: Localized; year: number };
