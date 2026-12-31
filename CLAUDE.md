# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# UVSD website

Website for the UVic Satellite Design club. Next.js 16 (App Router, Turbopack), React 19, Tailwind 4, shadcn/ui. Content comes from Sanity (project `y6keoxrw`, dataset `production`), and the Sanity Studio is built into the site at `/studio`.

## Git remotes and deploys

There are two remotes:

- `personal` is https://github.com/RyanStrange/UVSD-Site-Testing, deployed on a free (Hobby) Vercel project, `uvsd-site-demo`. It's the test site for seeing changes live.
- `origin` is https://github.com/UVicSatelliteDesign/uvsd-website, the club's real site. It's a private repo in a GitHub org, and it isn't on Vercel yet. Vercel's Hobby plan can't deploy private org repos, so the club needs Pro or a public repo.

Push to `personal` first and check the test deploy. Push to `origin` only once it looks right. Keep the two `main` branches in sync.

## Environment

`.env.local` (git ignores it) needs:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=y6keoxrw
NEXT_PUBLIC_SANITY_DATASET=production
```

Both Vercel projects need the same two variables. The build fails without them (`Configuration must contain projectId`).

## Layout

- `src/app/(site)/` holds the public pages and their layout (header, footer, theme, Tailwind).
- `src/app/(studio)/studio/` holds the embedded Sanity Studio, with its own bare root layout so the site's styles don't leak in.
- All site content (text, images, lists, contact details, the Missions menu) comes from Sanity. There is no hard-coded content left besides generic UI labels (button text like "Explore", "Learn more") and the unlinked legacy pages `/alumni`, `/careers`, `/facilities`, `/team`.
- `src/types/content.ts` defines the content shapes the components take.
- `src/sanity/lib/content.ts` has every GROQ query, one function per page (`getHomePage`, `getMissions`, …), each returning those shapes. Images come back as CDN URLs of the original files (`asset->url`). Empty fields come back as missing (nulls are stripped), and components show their placeholder when an image is missing.
- `src/sanity/schemaTypes/`: `pages.ts` (one-off page documents, stored under an ID equal to the type name, like `homePage`), `collections.ts` (list documents sorted by an `order` field), `missionTypes.ts` (missions, sorted by `displayOrder`), `objects.ts` (shared pieces).
- `src/sanity/structure.ts` lays out the studio sidebar by page. `sanity.config.ts` stops one-off pages from being created, duplicated or deleted.
- When you add or change a field: update the schema, the query in `content.ts`, the type in `content.ts` (types), and the component.
- `src/app/(site)/missions/[slug]/page.tsx` serves every mission by its Sanity slug, plus the reserved slug `past-projects`, which shows the past projects hub. Don't give a mission that slug.
- Components render images with `next/image` (all but `MissionImage.tsx`, which uses a plain `<img>`). `next.config.ts` allows only `cdn.sanity.io` as a remote host.
- Pages revalidate every 60 seconds (`export const revalidate = 60` in `src/app/(site)/layout.tsx`), so studio edits appear within about a minute without a redeploy.

## Commands

- `npm run dev` runs the site at http://localhost:3000 and the studio at http://localhost:3000/studio
- `npm run build` does a production build. Run it before pushing.
- `npm run lint`
- There are no tests. Check changes with `npm run lint`, `npm run build`, and the dev server (`.claude/launch.json` has it as `website`).
- `npx sanity ...` (or `npx.cmd sanity ...` in PowerShell) runs the Sanity CLI with this project's settings (`sanity.cli.ts` loads `.env.local`). Needs `npx sanity login` once. Useful: `npx sanity dataset export production backup.tar.gz` for a backup, `npx sanity documents query '<GROQ>'` to inspect content.

## Notes

- Next 16 differs from older Next.js versions. Before using a Next API you're unsure of, read the matching guide in `node_modules/next/dist/docs/` (see `AGENTS.md`). `next dev` rewrites the managed blocks in `AGENTS.md`, so a diff there is expected. Leave it alone.
- shadcn's `components.json` points `css` at `src/app/globals.css`, but the real file is `src/app/(site)/globals.css`. If `npx shadcn add` tries to write theme variables, make sure they end up in the real file.

- The studio is embedded with `next-sanity`'s `<NextStudio>` (`src/app/(studio)/studio/[[...tool]]/page.tsx`). `src/sanity/sanity.config.ts` starts with `"use client"` because the config holds functions.
- Sanity v6 needs React 19.2 or newer *as bundled inside Next*. App Router pages use Next's own copy of React, not the `react` package. Next 15 bundled a React 19.2 canary that lacks `Activity`, which crashed the studio. That's why the site is on Next 16.
- `next build` no longer runs ESLint, so run `npm run lint` yourself.
- Studio users sign in with their Sanity account. Access is managed in sanity.io/manage, not GitHub. Each site's address has to be listed in the project's CORS origins (with credentials allowed) for `/studio` to work there.
