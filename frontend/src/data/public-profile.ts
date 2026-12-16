/**
 * The allowlist behind apexvoid.net/portfolio/. Each exported value is picked
 * here by name; no content object is copied whole. `pnpm export:public-profile`
 * writes the result to contract/public-profile.json, which that site pins by
 * commit. Neither site calls the other at runtime.
 */
import { capabilities } from './background';
import {
  formatMetric,
  metric,
  resumeSource,
  type MetricId,
} from './metrics';
import { profile } from './profile';
import { projects } from './projects';
import {
  publicProfileSchema,
  publicProfileVersion,
  type PublicProfile,
} from './public-profile-schema';
import { text, type Locale, type Localized } from './types';

/** The content the export reads; tests pass altered copies. */
export interface ProfileSources {
  profile: typeof profile;
  projects: typeof projects;
  capabilities: typeof capabilities;
}

const sources: ProfileSources = { profile, projects, capabilities };

const pick = (value: Localized) => ({ en: value.en, vi: value.vi });
const plainText = (value: Localized) => ({
  en: value.en.replaceAll('**', ''),
  vi: value.vi.replaceAll('**', ''),
});
const byLocale = <T>(build: (locale: Locale) => T) => ({
  en: build('en'),
  vi: build('vi'),
});

const founderTitle = text('Founder of ApexVoid', 'Nhà sáng lập ApexVoid');
const introduction = text(
  'I design, build and operate scalable infrastructure, distributed systems and independent software products — combining software engineering, automation and solution architecture.',
  'Tôi thiết kế, xây dựng và vận hành hạ tầng có khả năng mở rộng, hệ thống phân tán và sản phẩm phần mềm độc lập — kết hợp kỹ thuật phần mềm, tự động hóa và kiến trúc giải pháp.',
);

const impact: MetricId[] = [
  'careerYears',
  'availability',
  'ccssTickets',
  'awsCost',
];

const exportedMetric = (id: MetricId) => {
  const item = metric(id);
  return {
    id,
    value: item.value,
    unit: item.unit,
    approximate: item.approximate ?? false,
    reference: item.reference,
    display: byLocale((locale) => formatMetric(item, locale).value),
    label: pick(item.label),
    context: pick(item.context),
  };
};

const exportedOutcome = (id: MetricId) => ({
  id,
  display: byLocale((locale) => {
    const { from, value } = formatMetric(metric(id), locale);
    return from ? `${from} → ${value}` : value;
  }),
  label: pick(metric(id).label),
});

/** Four capability areas, each naming the technology groups it draws from. */
const areas = [
  {
    id: 'cloud',
    name: text('Cloud & Infrastructure', 'Đám mây & Hạ tầng'),
    from: ['cloud'],
    technologies: ['AWS', 'EKS', 'VPC', 'CloudFront', 'IAM', 'Linux'],
  },
  {
    id: 'platform',
    name: text(
      'Platform Engineering & Automation',
      'Kỹ thuật nền tảng & Tự động hóa',
    ),
    from: ['platform', 'automation'],
    technologies: [
      'Kubernetes',
      'Docker',
      'Helm',
      'Terraform',
      'Ansible',
      'Argo CD',
    ],
  },
  {
    id: 'data',
    name: text('Distributed Systems & Data', 'Hệ thống phân tán & Dữ liệu'),
    from: ['data'],
    technologies: [
      'Apache Kafka',
      'Redis',
      'PostgreSQL',
      'Event-driven microservices',
    ],
  },
  {
    id: 'software',
    name: text(
      'Software Engineering & Reliability',
      'Kỹ thuật phần mềm & Độ tin cậy',
    ),
    from: ['software', 'observability'],
    technologies: [
      'Go',
      'Python',
      'TypeScript',
      'C# / .NET 8',
      'Prometheus',
      'Grafana',
    ],
  },
];

interface Showcase {
  id: (typeof projects)[number]['id'];
  category: Localized;
  technologies: string[];
  outcome?: MetricId;
}

const showcase: Showcase[] = [
  {
    id: 'apexvoid-trading',
    category: text(
      'Distributed Systems & Product Engineering',
      'Hệ thống phân tán & Kỹ thuật sản phẩm',
    ),
    technologies: [
      'Go',
      'Python',
      'Apache Kafka',
      'Redis',
      'PostgreSQL',
      'Docker',
    ],
  },
  {
    id: 'ccss',
    category: text(
      'Enterprise Platform Engineering',
      'Kỹ thuật nền tảng doanh nghiệp',
    ),
    technologies: ['React', 'TypeScript', 'Node.js', 'Python', 'Keycloak'],
    outcome: 'ccssTickets',
  },
  {
    id: 'aws-kubernetes',
    category: text(
      'Cloud Architecture & Platform Engineering',
      'Kiến trúc đám mây & Kỹ thuật nền tảng',
    ),
    technologies: [
      'AWS',
      'Kubernetes',
      'Terraform',
      'Ansible',
      'Helm',
      'Argo CD',
    ],
    outcome: 'scaleUp',
  },
  {
    id: 'infomart-stream',
    category: text(
      'Data Engineering & Event-driven Integration',
      'Kỹ thuật dữ liệu & Tích hợp hướng sự kiện',
    ),
    technologies: ['Genesys InfoMart', 'Genesys Engage', 'Apache Kafka'],
  },
];

/** Builds and validates the public profile; throws on anything unsupported. */
export function buildPublicProfile(
  from: ProfileSources = sources,
): PublicProfile {
  const origin = from.profile.canonicalUrl;
  const prefix = (locale: Locale) => (locale === 'vi' ? '/vi' : '');
  const social = (label: string) => {
    const found = from.profile.socials.find((item) => item.label === label);
    if (!found) throw new Error(`No ${label} link in the profile`);
    return found.href;
  };
  const known = new Set(from.capabilities.flatMap((group) => group.skills));

  return publicProfileSchema.parse({
    schemaVersion: publicProfileVersion,
    identity: {
      handle: from.profile.handle,
      displayName: from.profile.displayName,
      vietnameseName: from.profile.vietnameseName,
      canonicalUrl: origin,
    },
    localized: byLocale((locale) => ({
      headline: from.profile.headline[locale],
      founderTitle: founderTitle[locale],
      introduction: introduction[locale],
      profileUrl: `${origin}${prefix(locale)}/`,
    })),
    disciplines: from.profile.disciplines.map(pick),
    metricsAsOf: resumeSource.date.slice(0, 7),
    metrics: impact.map(exportedMetric),
    capabilities: areas.map((area) => {
      const skills = new Set(
        area.from.flatMap((groupId) => {
          const group = from.capabilities.find((item) => item.id === groupId);
          if (!group) throw new Error(`Unknown capability group ${groupId}`);
          return group.skills;
        }),
      );
      for (const name of area.technologies)
        if (!skills.has(name))
          throw new Error(`${name} is not a listed skill of ${area.id}`);
      return {
        id: area.id,
        name: pick(area.name),
        technologies: area.technologies,
      };
    }),
    featuredProjects: showcase.map((item) => {
      const found = from.projects.find((project) => project.id === item.id);
      if (!found) throw new Error(`Unknown project ${item.id}`);
      // A technology must be one the project or the skills table names.
      for (const name of item.technologies)
        if (!known.has(name) && !found.stack.includes(name))
          throw new Error(`${name} is not backed by the content of ${item.id}`);
      return {
        id: found.id,
        name: pick(found.name),
        category: pick(item.category),
        role: pick(found.role),
        summary: plainText(found.summary.text),
        technologies: item.technologies,
        ...(item.outcome && { outcome: exportedOutcome(item.outcome) }),
        url: byLocale(
          (locale) =>
            `${origin}${prefix(locale)}/portfolio/#project-${found.id}`,
        ),
        links: (found.links ?? []).map((link) => ({
          kind: link.href.startsWith('https://github.com/')
            ? 'source'
            : 'website',
          url: link.href,
        })),
      };
    }),
    professionalLinks: [
      { id: 'github', label: 'GitHub', url: social('GitHub') },
      { id: 'linkedin', label: 'LinkedIn', url: social('LinkedIn') },
    ],
    ecosystem: {
      name: 'ApexVoid',
      url: 'https://apexvoid.net',
      relationship: 'founder',
    },
  });
}

/** The committed artifact, byte for byte. No timestamps, so it is repeatable. */
export const serializePublicProfile = (value = buildPublicProfile()) =>
  `${JSON.stringify(value, null, 2)}\n`;
