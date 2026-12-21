# Akshat Tripathi's portfolio

Next.js, TypeScript, Tailwind CSS, shadcn/ui, Motion, GSAP, Lenis and React Three Fiber.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run preview  # production version: slower to start, then fast
```

`npm run dev` is for editing. It compiles each page the first time you open it, which is slow on a PC where Smart App Control blocks the fast compiler. Use `npm run preview` to see the real speed (stop `npm run dev` first).

## Edit your content

Everything you'd want to change is in [`data/portfolio.ts`](data/portfolio.ts). An empty value (`""` or `[]`) hides that part of the page. Fill it in and it appears.

| What | Where in `data/portfolio.ts` | File to add |
|---|---|---|
| Resume | `profile.resumeUrl` | replace `public/Akshat_Tripathi_Resume.pdf` |
| School name, board, years | `education.school` | |
| Photo | `profile.photoUrl` | replace `public/photo.webp` (portrait, 4:5) |
| Job history and its card animation | `experience` (`demo` is any skill name) | |
| Splash screen | `splash` | set `enabled` to `false` to turn it off |
| Paper presentation, certificate | `education.presentations` | `public/education` |
| Role intro, interests | `about.role`, `about.interests` | |
| Contact form | `formspreeId` (the ID from formspree.io). While empty, the form opens the visitor's email app | |
| "Open to work" line | `profile.availability` | |
| Hide your phone number | set `profile.phone` to `""` | |
| Project problem, role, links | `projects[].problem`, `role`, `github`, `demo` | |
| Screenshots | `projects[].screenshots` | `public/projects/...` |
| Certifications, achievements | `education.certifications`, `education.achievements` | |

A screenshot entry looks like this. Use the image's real pixel size:

```ts
screenshots: [
  { src: "/projects/songzy-1.png", caption: "Leaderboard", alt: "Songzy leaderboard with the top ten players", width: 1080, height: 2400 },
],
```

With three or more screenshots, the first three replace the drawn cover on the project's card.
**Check every screenshot for names, phone numbers and IDs before adding it. Anything in `public/` is public.**

Each page's background is a scene in `src/components/backdrops/scenes.ts`. `--backdrop` in `src/app/globals.css` sets how strong it looks in each theme.

Adding a new skill also needs a demo with the same name in `src/components/skills/demos`.
Colours are at the top of `src/app/globals.css`, and fonts are in `src/app/layout.tsx`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com, choose **Add New > Project** and import the repository. The default settings work.
3. In **Settings > Environment Variables**, add `NEXT_PUBLIC_SITE_URL` with your live address, such as `https://your-site.vercel.app`. The sitemap and social previews need it.
4. Redeploy so the new variable takes effect.

## Checks

With the site running on port 3000:

```bash
npm run typecheck
npm run lint
npm run check:visual         # screenshots of every page at 1440px and 390px
npm run check:interactions   # forms, menus, filters, demos and accessibility
```

Screenshots go to `.screenshots/`. On Windows the checks use Microsoft Edge.

## Why the scripts use `--webpack`

Windows Smart App Control can block Next's native compiler. The project then falls back to Next's WebAssembly compiler, which `scripts/prepare-compiler.mjs` puts in place after `npm install`, and that compiler needs webpack. Warnings about a blocked `swc-win32` file are expected and harmless. When you upgrade `next`, install the same version of `@next/swc-wasm-nodejs`.
