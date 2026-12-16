import { describe, expect, it } from 'vitest';
import {
  capabilities,
  experience,
  projects,
  publicProfile,
} from '../../src/data/content';
import { copy } from '../../src/i18n/copy';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

describe('public portfolio content', () => {
  it('contains public, localized profile fields only', () => {
    expect(publicProfile.schemaVersion).toBe('1.0.0');
    expect(publicProfile.canonicalUrl).toBe('https://mich43l.pro');
    expect(publicProfile.localized.en.headline).toBeTruthy();
    expect(publicProfile.localized.vi.headline).toBeTruthy();
    expect(JSON.stringify(publicProfile)).not.toMatch(
      /phone|bank|account|token/i,
    );
  });

  it('has matching English and Vietnamese interface dictionaries', () => {
    expect(Object.keys(copy.en).sort()).toEqual(Object.keys(copy.vi).sort());
  });

  it('has bilingual descriptions for every public item', () => {
    expect(capabilities.every((item) => item.detail && item.detailVi)).toBe(
      true,
    );
    expect(
      experience.every(
        (item) => item.summary && item.summaryVi && item.highlightsVi.length,
      ),
    ).toBe(true);
    expect(
      projects.every((item) => item.description && item.descriptionVi),
    ).toBe(true);
  });

  it('does not include project media pending enterprise review', () => {
    expect(projects.every((project) => !('images' in project))).toBe(true);
  });

  it('maps Astro static directory routes while preserving file requests', () => {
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
