# UVSD website

Website for the UVic Satellite Design club. Next.js 16 (App Router, Turbopack), React 19, Tailwind 4, shadcn/ui. Content comes from Sanity (project `y6keoxrw`, dataset `production`), and the Sanity Studio is built into the site at `/studio`.

## Git remotes and deploys

There are two remotes, and both deploy to Vercel:

- `personal` is https://github.com/RyanStrange/UVSD-Site-Testing, on a free Vercel. It's the test site for seeing changes live.
- `origin` is https://github.com/UVicSatelliteDesign/uvsd-website, the club's real site, on the club's Vercel (paid tier).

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
- `src/sanity/` holds the Sanity client, queries, and mappers from Sanity documents to the site's types (`src/sanity/lib/missions.ts`).
- `src/sanity/schemaTypes/` holds the Studio schema. When you change a schema, update the GROQ query and mapper in `src/sanity/lib/` to match.
- `src/data/` holds hard-coded content. Missions now come from Sanity. The rest is still static.

## Commands

- `npm run dev` runs the site at http://localhost:3000 and the studio at http://localhost:3000/studio
- `npm run build` does a production build. Run it before pushing.
- `npm run lint`

## Notes

- The studio is embedded with `next-sanity`'s `<NextStudio>` (`src/app/(studio)/studio/[[...tool]]/page.tsx`). `src/sanity/sanity.config.ts` starts with `"use client"` because the config holds functions.
- Sanity v6 needs React 19.2 or newer *as bundled inside Next*. App Router pages use Next's own copy of React, not the `react` package. Next 15 bundled a React 19.2 canary that lacks `Activity`, which crashed the studio. That's why the site is on Next 16.
- `next build` no longer runs ESLint, so run `npm run lint` yourself.
- Studio users sign in with their Sanity account. Access is managed in sanity.io/manage, not GitHub. Each site's address has to be listed in the project's CORS origins (with credentials allowed) for `/studio` to work there.
