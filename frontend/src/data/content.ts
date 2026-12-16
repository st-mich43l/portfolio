import { capabilities } from './background';
import { formatMetric, impactMetrics, metric } from './metrics';
import { profile } from './profile';
import { projects } from './projects';
import { text, type Locale } from './types';

export * from './architecture';
export * from './background';
export * from './experience';
export * from './metrics';
export * from './profile';
export * from './projects';
export * from './types';

export const apexVoidProducts = [
  {
    name: 'Fate · Void Occult',
    mark: '/brand/products/fate.svg',
    href: 'https://fate.apexvoid.net',
    detail: text(
      'Cultural knowledge and metaphysics tools.',
      'Công cụ văn hóa và huyền học.',
    ),
  },
  {
    name: 'ApexVoid Trading',
    mark: '/brand/products/trading.svg',
    href: 'https://trading.apexvoid.net',
    detail: text(
      'Trading technology and education.',
      'Công nghệ và kiến thức giao dịch.',
    ),
  },
  {
    name: 'ApexVoid Ledger',
    mark: '/brand/products/ledger.svg',
    href: 'https://ledger.apexvoid.net',
    detail: text('Personal finance management.', 'Quản lý tài chính cá nhân.'),
  },
  {
    name: 'ApexVoid Photobooth',
    mark: '/brand/products/photobooth.svg',
    href: 'https://photobooth.apexvoid.net',
    detail: text(
      'Desktop photobooth software.',
      'Phần mềm photobooth trên máy tính.',
    ),
  },
];

export const projectAnchor = (id: string) => `project-${id}`;

const localizedProfile = (locale: Locale) => ({
  headline: profile.headline[locale],
  disciplines: profile.disciplines.map((item) => item[locale]),
  tagline: profile.tagline[locale],
  summary: profile.summary[locale],
  capabilities: capabilities
    .filter((item) => !item.specialized)
    .map((item) => item.name[locale]),
  selectedProjects: projects
    .filter((project) => project.featured)
    .map((project) => ({
      id: project.id,
      name: project.name[locale],
      url: `${profile.canonicalUrl}${locale === 'vi' ? '/vi' : ''}/portfolio/#${projectAnchor(project.id)}`,
    })),
  achievements: impactMetrics.map((id) => {
    const item = metric(id);
    return {
      id,
      value: formatMetric(item, locale).value,
      label: item.label[locale],
      context: item.context[locale],
    };
  }),
});

/**
 * The allowlisted summary for the future apexvoid.net/portfolio/ page. It is
 * copied at that site's build time; neither site calls the other at runtime.
 */
export const publicProfile = {
  schemaVersion: '1.1.0',
  handle: profile.handle,
  displayName: profile.displayName,
  canonicalUrl: profile.canonicalUrl,
  localized: { en: localizedProfile('en'), vi: localizedProfile('vi') },
  professionalLinks: {
    github: 'https://github.com/st-mich43l',
    linkedin: 'https://www.linkedin.com/in/mich43l',
  },
  ecosystem: {
    name: 'ApexVoid',
    url: 'https://apexvoid.net',
    relationship: 'founder',
  },
} as const;
