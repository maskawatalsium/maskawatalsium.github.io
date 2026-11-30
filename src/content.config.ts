import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

// ─── Posts ─────────────────────────────────────────────────────────────────

// ─── Projects and research entries ─────────────────────────────────────────

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    /** Thumbnail image path. */
    img: z.string().optional(),
    /** Alt text for image. */
    img_alt: z.string().optional(),
    /** External URL (e.g. GitHub repo). */
    url: z.string().url().optional(),
    /** GitHub repo in format owner/repo — auto-links to repo. */
    github: z.string().optional(),
    /** GitHub repo path (owner/repo) for fetching live star count. */
    github_stars: z.string().optional(),
    /** Sort order (lower = shown first). */
    importance: z.number().optional().default(999),
    /** Badge label shown on card (e.g. 'open source'). 'research' entries are listed on /research/. */
    category: z.string().optional(),
    /** Time span shown in the metadata block, e.g. 'Sep 2025 – present'. */
    period: z.coerce.string().optional(),
    /** Institution, lab or course the work belongs to. */
    affiliation: z.string().optional(),
    /** The author's own role in the work. */
    role: z.string().optional(),
    /** Methods, shown in the spec table. */
    methods: z.array(z.string()).optional(),
    /** Software and tools, shown in the spec table. */
    tools: z.array(z.string()).optional(),
    /** Publication / disclosure status line, e.g. 'Ongoing — results not yet published'. */
    status: z.string().optional(),
    /** Figures and videos for the entry's gallery (first one is shown large). */
    figures: z
      .array(
        z.object({
          src: z.string(),
          type: z.enum(['image', 'video']).optional().default('image'),
          poster: z.string().optional(),
          caption: z.string(),
          alt: z.string().optional(),
        }),
      )
      .optional(),
    /** Outbound links shown under the text, e.g. a paper or poster. */
    links: z.array(z.object({ label: z.string(), href: z.string() })).optional(),
    /** Show redirect to external url instead of project page. */
    redirect: z.string().url().optional(),
    /** Citation keys from papers.bib to show as References at the bottom of the project page. */
    related_publications: z.array(z.string()).optional(),
    /** Enable Giscus comments on the project page. */
    giscus_comments: z.boolean().optional().default(false),
  }),
});

// ─── News (home page) ──────────────────────────────────────────────────────

const announcements = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/announcements' }),
  schema: z.object({
    date: z.coerce.date(),
    /** Pin this announcement to the top. */
    pinned: z.boolean().optional().default(false),
    /** Hide from the announcements list. */
    hidden: z.boolean().optional().default(false),
  }),
});

export const collections = { projects, announcements };
