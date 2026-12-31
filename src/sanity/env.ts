// Shared Sanity settings, read from .env.local locally and from the Vercel project's
// environment variables in deploys. The NEXT_PUBLIC_ prefix lets the embedded studio
// (a browser component) read them too.
export const projectId = assertValue(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  "NEXT_PUBLIC_SANITY_PROJECT_ID",
);

export const dataset = assertValue(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  "NEXT_PUBLIC_SANITY_DATASET",
);

export const apiVersion = "2025-02-19";

function assertValue(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Add it to .env.local (and to the Vercel project's environment variables).`,
    );
  }

  return value;
}
