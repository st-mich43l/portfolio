import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import * as content from '../../src/data/content';
import {
  awards,
  capabilities,
  careerYears,
  certifications,
  experience,
  formatMetric,
  impactMetrics,
  metric,
  metrics,
  profile,
  projects,
  publicProfile,
  type Locale,
  type Localized,
  type Statement,
} from '../../src/data/content';
import { copy } from '../../src/i18n/copy';
import { formatPeriod } from '../../src/i18n/routes';

const locales: Locale[] = ['en', 'vi'];
const words = (value: string) =>
  value.replaceAll('**', '').split(/\s+/).filter(Boolean).length;

/** Every { en, vi } pair in the content modules, with its path. */
function localized(
  node: unknown,
  path = 'content',
  seen = new Set<unknown>(),
): [string, Localized][] {
  if (!node || typeof node !== 'object' || seen.has(node)) return [];
  seen.add(node);
  const record = node as Record<string, unknown>;
  if ('en' in record && 'vi' in record && typeof record.en === 'string')
    return [[path, record as Localized]];
  return Object.entries(record).flatMap(([key, value]) =>
    localized(value, `${path}.${key}`, seen),
  );
}

const statements: { owner: string; statement: Statement }[] = [
  ...experience.flatMap((item) =>
    [...item.highlights, ...item.more].map((statement) => ({
      owner: item.id,
      statement,
    })),
  ),
  ...projects.flatMap((project) =>
    [project.summary, ...project.highlights].map((statement) => ({
      owner: project.id,
      statement,
    })),
  ),
];

describe('content schema', () => {
  it('has complete English and Vietnamese text', () => {
    const pairs = localized(content);
    expect(pairs.length).toBeGreaterThan(100);
    for (const [path, pair] of pairs) {
      expect(pair.en.trim(), path).not.toBe('');
      expect(pair.vi?.trim(), path).toBeTruthy();
    }
    expect(Object.keys(copy.en).sort()).toEqual(Object.keys(copy.vi).sort());
  });

  it('translates every sentence', () => {
    for (const { owner, statement } of statements)
      expect(statement.text.vi, owner).not.toBe(statement.text.en);
  });

  it('keeps the résumé employers, titles and dates, overlap included', () => {
    expect(
      experience.map((item) => [
        item.company,
        item.role,
        formatPeriod(item.start, item.end, 'en'),
      ]),
    ).toEqual([
      ['Home Credit Vietnam', 'DevOps Engineer', 'Oct 2024 — Present'],
      ['INCEPTIONLABS', 'DevOps Engineer', 'May 2022 — Oct 2024'],
      [
        'PLS Integrated Technology Services JSC',
        'System / Operation Engineer',
        'Dec 2018 — Jan 2023',
      ],
    ]);
    expect(formatPeriod('2024-10', undefined, 'vi')).toBe(
      'Tháng 10/2024 — Hiện tại',
    );
    // Counted from the first role; concurrent roles are not added together.
    expect(careerYears).toBe(8);
  });

  it('never presents Solution Architect as an employment title', () => {
    for (const item of experience) expect(item.role).not.toMatch(/architect/i);
    expect(profile.headline.en).toBe('DevOps & Platform Engineer');
  });

  it('keeps homepage copy compact', () => {
    for (const item of experience) {
      expect(item.highlights.length, item.id).toBeGreaterThanOrEqual(4);
      expect(item.highlights.length, item.id).toBeLessThanOrEqual(5);
      for (const statement of [...item.highlights, ...item.more])
        expect(words(statement.text.en), statement.text.en).toBeLessThanOrEqual(
          30,
        );
    }
    for (const project of projects.filter((entry) => entry.featured)) {
      const count = words(project.summary.text.en);
      expect(count, project.id).toBeGreaterThanOrEqual(25);
      expect(count, project.id).toBeLessThanOrEqual(45);
    }
  });
});

describe('engineering metrics', () => {
  const references = new Set<string>([
    'career',
    ...experience.map((item) => item.id),
    ...projects.map((project) => project.id),
  ]);

  it('carry a value, unit, label, reference and source', () => {
    for (const [id, item] of Object.entries(metrics)) {
      expect(Number.isFinite(item.value), id).toBe(true);
      expect(item.unit, id).toBeTruthy();
      expect(item.label.en && item.label.vi, id).toBeTruthy();
      expect(item.source, id).toBeTruthy();
      expect(references.has(item.reference), id).toBe(true);
    }
  });

  it('show the six headline figures with their résumé values', () => {
    expect(
      impactMetrics.map((id) => formatMetric(metric(id), 'en').value),
    ).toEqual(['8', '99.95%', '80%', '~12%', '90%', '100+']);
    expect(formatMetric(metric('availability'), 'vi').value).toBe('99,95%');
    expect(formatMetric(metric('scaleUp'), 'en')).toEqual({
      from: '30',
      value: '7 min',
    });
    expect(formatMetric(metric('onboarding'), 'vi')).toEqual({
      from: '1 ngày',
      value: '2 giờ',
    });
  });

  it('is the only source of percentages in prose', () => {
    for (const { owner, statement } of statements) {
      const quoted = (statement.metrics ?? []).map(metric);
      // A figure may only be quoted by its own employer or project.
      for (const item of quoted)
        expect(item.reference, statement.text.en).toBeOneOf([
          owner,
          ...(owner === 'home-credit' ? ['ccss'] : []),
        ]);
      for (const locale of locales) {
        for (const [found] of statement.text[locale].matchAll(
          /\d+(?:[.,]\d+)?%/g,
        )) {
          expect(
            quoted.map((item) =>
              formatMetric(item, locale).value.replace('~', ''),
            ),
            statement.text[locale],
          ).toContain(found);
        }
      }
    }
  });

  it('keeps every cited metric id valid', () => {
    for (const { statement } of statements)
      for (const id of statement.metrics ?? []) metric(id);
    for (const project of projects)
      for (const id of project.outcomes) metric(id);
  });

  it('places each supporting figure in a role or project', () => {
    const cited = new Set([
      ...statements.flatMap(({ statement }) => statement.metrics ?? []),
      ...projects.flatMap((project) => project.outcomes),
    ]);
    for (const id of Object.keys(metrics))
      if (id !== 'careerYears') expect(cited.has(id), id).toBe(true);
  });

  it('drops claims the latest résumé no longer makes', () => {
    expect(JSON.stringify([experience, projects])).not.toMatch(
      /99\.99|2,000\+|70% higher|\b65%|Sysadmin/,
    );
  });
});

describe('projects', () => {
  it('lead with the six featured projects, ApexVoid first', () => {
    expect(
      projects.filter((item) => item.featured).map((item) => item.id),
    ).toEqual([
      'apexvoid-trading',
      'ccss',
      'infomart-stream',
      'aws-kubernetes',
      'callcraft',
      'contact-center',
    ]);
    expect(projects.map((item) => item.id)).toEqual(
      expect.arrayContaining(['zalo-genesys', 'vpbank', 'fe-credit']),
    );
  });

  it('use six or fewer technology labels and secure links', () => {
    for (const project of projects) {
      expect(project.stack.length, project.id).toBeGreaterThanOrEqual(3);
      expect(project.stack.length, project.id).toBeLessThanOrEqual(6);
      for (const link of project.links ?? [])
        expect(link.href).toMatch(/^https:\/\//);
    }
  });

  it('does not describe the Infomart stream as CDC or instantaneous', () => {
    const stream = projects.find((item) => item.id === 'infomart-stream');
    expect(JSON.stringify(stream)).not.toMatch(
      /\bCDC\b|change data capture|real[- ]time|instant/i,
    );
  });
});

describe('publication safety', () => {
  it('holds no phone number and only the public email address', () => {
    const all = JSON.stringify([content, publicProfile]);
    expect(all).not.toMatch(/(?<![\d./])(?:\+84|0)\d{9}(?!\d)/);
    for (const [address] of all.matchAll(/[\w.+-]+@[\w-]+\.[a-z]{2,}/gi))
      expect(address).toBe(profile.email);
  });

  it('lists credentials from the résumé only', () => {
    expect(certifications).toHaveLength(2);
    expect(awards).toHaveLength(1);
    expect(capabilities.flatMap((group) => group.skills)).not.toContain('CEH');
  });

  it('publishes an allowlisted, localized profile contract', () => {
    expect(publicProfile.schemaVersion).toBe('1.1.0');
    expect(publicProfile.canonicalUrl).toBe('https://mich43l.pro');
    for (const locale of locales) {
      const entry = publicProfile.localized[locale];
      expect(entry.capabilities).toHaveLength(6);
      expect(entry.selectedProjects).toHaveLength(6);
      expect(entry.achievements).toHaveLength(6);
    }
    expect(JSON.stringify(publicProfile)).not.toMatch(
      /phone|bank|token|@gmail/i,
    );
  });
});

describe('static hosting', () => {
  it('maps Astro directory routes while preserving file requests', () => {
    const code = readFileSync('../infra/cloudfront-static-routes.js', 'utf8');
    const handler = runInNewContext(`${code}\nhandler`);
    const rewrite = (uri: string) => handler({ request: { uri } }).uri;
    expect(rewrite('/')).toBe('/');
    expect(rewrite('/portfolio')).toBe('/portfolio/index.html');
    expect(rewrite('/vi/portfolio/')).toBe('/vi/portfolio/index.html');
    expect(rewrite('/resume.pdf')).toBe('/resume.pdf');
    expect(rewrite('/_astro/page.css')).toBe('/_astro/page.css');
  });
});
