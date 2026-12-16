import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  capabilities,
  formatMetric,
  metric,
  profile,
  projects,
  type MetricId,
} from '../../src/data/content';
import {
  buildPublicProfile,
  serializePublicProfile,
  type ProfileSources,
} from '../../src/data/public-profile';
import {
  publicProfileSchema,
  publicProfileVersion,
} from '../../src/data/public-profile-schema';

const committed = readFileSync('contract/public-profile.json', 'utf8');
const exported = buildPublicProfile();
// Deliberately untyped: these cases build values the type forbids.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Loose = Record<string, any>;
const altered = (change: (value: Loose) => void) => {
  const value = structuredClone(exported) as Loose;
  change(value);
  return publicProfileSchema.safeParse(value).success;
};

describe('public profile contract', () => {
  it('is committed exactly as the content generates it', () => {
    expect(committed).toBe(serializePublicProfile());
  });

  it('is deterministic and carries no timestamp', () => {
    expect(serializePublicProfile()).toBe(serializePublicProfile());
    expect(committed).not.toMatch(/\d{4}-\d{2}-\d{2}T\d{2}:/);
  });

  it('states the figures the metric registry states', () => {
    for (const item of exported.metrics) {
      const source = metric(item.id as MetricId);
      expect(item.value).toBe(source.value);
      for (const locale of ['en', 'vi'] as const)
        expect(item.display[locale]).toBe(formatMetric(source, locale).value);
    }
    expect(exported.metrics.map((item) => item.display.en)).toEqual([
      '8',
      '99.95%',
      '80%',
      '~12%',
    ]);
  });

  it('shows four projects in a short, localized form', () => {
    expect(exported.featuredProjects.map((item) => item.id)).toEqual([
      'apexvoid-trading',
      'ccss',
      'aws-kubernetes',
      'infomart-stream',
    ]);
    for (const project of exported.featuredProjects) {
      const words = project.summary.en.split(/\s+/).length;
      expect(words, project.id).toBeGreaterThanOrEqual(25);
      expect(words, project.id).toBeLessThanOrEqual(45);
    }
  });

  it('omits every private or unlisted source field', () => {
    const secret = 'PRIVATE_FIXTURE_7f3a';
    const sources = structuredClone({
      profile,
      projects,
      capabilities,
    }) as ProfileSources;
    for (const record of [
      sources.profile,
      ...sources.profile.socials,
      ...sources.projects,
      ...sources.capabilities,
    ])
      Object.assign(record, { phone: secret, bankAccount: secret });
    Object.assign(sources.profile, { email: `${secret}@invalid.test` });
    Object.assign(sources.profile, { resume: `/${secret}.pdf` });
    expect(JSON.stringify(buildPublicProfile(sources))).not.toContain(secret);
  });

  it('holds no email address, phone number, résumé or internal address', () => {
    expect(committed).not.toMatch(/[\w.+-]+@[\w-]+\.[a-z]{2,}/i);
    expect(committed).not.toMatch(/(?<![\d./])(?:\+84|0)\d{9}(?!\d)/);
    expect(committed).not.toMatch(/\.pdf|localhost|\.local\b|mailto:|tel:/i);
    for (const [, host] of committed.matchAll(/"https:\/\/([^/"]+)/g))
      expect([
        'mich43l.pro',
        'apexvoid.net',
        'trading.apexvoid.net',
        'github.com',
        'www.linkedin.com',
      ]).toContain(host);
  });

  it('rejects unknown fields, other versions and unsafe addresses', () => {
    expect(altered(() => {})).toBe(true);
    expect(altered((v) => (v.phone = '0000'))).toBe(false);
    expect(altered((v) => (v.identity.email = 'a@b.co'))).toBe(false);
    expect(altered((v) => (v.featuredProjects[0].internalUrl = 'x'))).toBe(
      false,
    );
    expect(altered((v) => (v.schemaVersion = '3.0.0'))).toBe(false);
    for (const url of [
      'http://mich43l.pro',
      'javascript:alert(1)',
      'https://user:pass@mich43l.pro',
    ])
      expect(
        altered((v) => (v.identity.canonicalUrl = url)),
        url,
      ).toBe(false);
  });

  it('requires both languages', () => {
    expect(altered((v) => delete v.localized.vi)).toBe(false);
    expect(altered((v) => delete v.metrics[0].label.vi)).toBe(false);
    expect(altered((v) => (v.featuredProjects[1].summary.vi = ''))).toBe(false);
    expect(publicProfileVersion).toBe('2.0.0');
  });

  it('fails the export on content it cannot support', () => {
    const without = {
      profile,
      capabilities,
      projects: projects.filter((item) => item.id !== 'ccss'),
    };
    expect(() => buildPublicProfile(without)).toThrow(/Unknown project ccss/);
  });
});
