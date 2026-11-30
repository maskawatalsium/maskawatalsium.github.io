# maskawatalsium.github.io

Academic portfolio of **Maskawat Al Sium**, MSc student in Aerospace Engineering at Beijing
Institute of Technology, working on electric propulsion.

Live site: <https://maskawatalsium.github.io>

Built with [Astro](https://astro.build) on the [as-folio](https://github.com/dadangnh/as-folio)
template (MIT), and published to GitHub Pages by the workflow in `.github/workflows/deploy.yml` on
every push to `main`.

## Pages

| Page | Source |
| --- | --- |
| Profile (home) | `src/pages/index.astro`, bio in `src/data/about.mdx`, news in `src/content/announcements/` |
| Research | `src/pages/research/index.astro`, entries in `src/content/projects/*.md` with `category: research`, publications in `src/data/papers.bib` |
| Projects | `src/pages/projects/`, entries in `src/content/projects/*.md` (no `category`) |
| Education | `src/pages/education.astro`, data in `src/data/cv.yml` |
| Skills | `src/pages/skills.astro`, groups in `src/data/skills.yml`, recognition and seminars in `src/data/cv.yml` |
| Contact | `src/pages/contact.astro`, links in `src/config/site.ts` |

## Images and videos

Gallery figures are listed in each entry's front matter (`figures:`). For an image
`<name>.png|jpg` the site uses three generated files:

- `public/assets/img/md/<name>.webp`: display copy (max 1200 px) shown in galleries
- `public/assets/img/full/<name>.webp`: full resolution, opened in the lightbox
- `public/assets/img/thumbs/<name>.jpg`: thumbnail (max 320 px)

The original PNG/JPG files are kept in `assets-src/img/` (not published). Videos live in
`public/assets/video/` as both `.mp4` (H.264) and `.webm` (VP9), with a poster image.

## Local development

```bash
corepack enable
yarn install
yarn dev --host 127.0.0.1   # http://127.0.0.1:4321
yarn build                  # production build into dist/
```

Checks run in CI: `yarn test:types`, `yarn lint:ci`, `yarn test`, `yarn build`.

## Licence

Site code: MIT (inherited from as-folio, © Dadang NH). Text, figures, photos and videos
© Maskawat Al Sium; not for reuse without permission.
