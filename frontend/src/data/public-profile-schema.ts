/**
 * Schema of the public profile that apexvoid.net copies at build time. Every
 * object is strict: a field that is not listed here cannot be exported.
 */
import { z } from 'astro/zod';

export const publicProfileVersion = '2.0.0';

/** Plain text: no markup, no emphasis marks, no surrounding space. */
const plain = z
  .string()
  .min(1)
  .max(600)
  .refine((value) => value === value.trim() && !/\*\*|[<>]/.test(value), {
    message: 'must be plain, trimmed text',
  });

const https = z.url({ protocol: /^https$/ }).refine(
  (value) => {
    const url = new URL(value);
    return !url.username && !url.password;
  },
  { message: 'must not carry credentials' },
);

const localized = <T extends z.ZodType>(value: T) =>
  z.strictObject({ en: value, vi: value });

const text = localized(plain);
const id = z.string().regex(/^[A-Za-z][A-Za-z0-9-]*$/);
const technologies = z.array(plain).min(1).max(7);

const metric = z.strictObject({
  id,
  value: z.number().positive(),
  unit: z.enum(['percent', 'years', 'users', 'workloads']),
  approximate: z.boolean(),
  /** The employer, project or career span the figure belongs to. */
  reference: id,
  display: text,
  label: text,
  context: text,
});

const project = z.strictObject({
  id,
  name: text,
  category: text,
  role: text,
  summary: text,
  technologies,
  outcome: z.strictObject({ id, display: text, label: text }).optional(),
  url: localized(https),
  links: z
    .array(z.strictObject({ kind: z.enum(['source', 'website']), url: https }))
    .max(2),
});

const entry = z.strictObject({
  headline: plain,
  founderTitle: plain,
  introduction: plain,
  profileUrl: https,
});

export const publicProfileSchema = z.strictObject({
  schemaVersion: z.literal(publicProfileVersion),
  identity: z.strictObject({
    handle: plain,
    displayName: plain,
    vietnameseName: plain,
    canonicalUrl: https,
  }),
  localized: localized(entry),
  disciplines: z.array(text).min(1).max(4),
  /** The month the figures are stated for. */
  metricsAsOf: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
  metrics: z.array(metric).length(4),
  capabilities: z
    .array(z.strictObject({ id, name: text, technologies }))
    .length(4),
  featuredProjects: z.array(project).length(4),
  professionalLinks: z
    .array(
      z.strictObject({
        id: z.enum(['github', 'linkedin']),
        label: plain,
        url: https,
      }),
    )
    .min(1),
  ecosystem: z.strictObject({
    name: z.literal('ApexVoid'),
    url: z.literal('https://apexvoid.net'),
    relationship: z.literal('founder'),
  }),
});

export type PublicProfile = z.infer<typeof publicProfileSchema>;
