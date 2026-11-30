# CLAUDE.md: maskawatalsium.github.io

Personal academic portfolio of Maskawat Al Sium, built with Astro (originally the as-folio
template) and deployed to GitHub Pages (`https://maskawatalsium.github.io`, repo
`maskawatalsium/maskawatalsium.github.io`). Pushing to `main` deploys.

## Commands

Use `corepack yarn …` (Yarn 4); never npm/npx.

```bash
corepack yarn dev --host 127.0.0.1   # local preview (IPv4 bind needed on this machine)
corepack yarn build                  # must exit 0
corepack yarn lint:ci                # ESLint + Prettier, must be clean
corepack yarn astro check            # 0 type errors
corepack yarn test                   # vitest unit tests
```

## Structure

- `src/config/site.ts`: identity, socials, menu, theme colour (accent `#9b1c31`, font IBM Plex Sans), CV PDF path.
- `src/content/projects/*.md`: research entries (`category: research`) and projects. Front matter
  holds `period`, `affiliation`, `methods`, `tools`, `status`, `figures`, `links`.
- `src/content/announcements/*.md`: home-page news (newest three shown).
- `src/components/Study.astro`: one research/project entry. `Gallery.astro`: Swiper carousel +
  PhotoSwipe lightbox + Plyr video (videos play muted on hover); `layout="grid"` for certificates.
- `src/data/`: `about.mdx`, `cv.yml` (education, experience, awards, recognition, seminars),
  `skills.yml`, `papers.bib` (`selected = {true}` shows on home).
- Images: originals in `assets-src/img/`; published as `public/assets/img/{md,full}/<name>.webp`
  and `thumbs/<name>.jpg`. Video posters stay in `public/assets/img/{research,projects}/`.

## Content rules

- Never publish unpublished research data or detailed results without the owner's approval.
- Don't touch the CV PDF in `public/assets/pdf/`.
- Write "E×B" in visible text, percentages as "10%", and British spelling (oxidiser, modelling).
- Keep the design plain: no gradients, glows or glassmorphism.
