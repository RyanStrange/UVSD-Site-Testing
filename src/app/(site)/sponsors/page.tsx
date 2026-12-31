import Image from "next/image";
import type { Metadata } from "next";
import { getSponsorsPage } from "@/sanity/lib/content";

export const metadata: Metadata = {
  title: "Sponsors | UVSD",
  description:
    "Support student-led space technology at the University of Victoria.",
};

function ActionButton({
  href,
  children,
  variant = "primary",
}: {
  href?: string | null;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  const styles =
    variant === "primary"
      ? "bg-sky-600 text-white hover:bg-sky-500"
      : "border border-slate-400 text-slate-900 hover:bg-slate-200";

  const className = `inline-flex items-center justify-center gap-3 px-6 py-3 text-sm font-semibold transition ${styles}`;

  if (!href) {
    return (
      <button
        type="button"
        disabled
        className={`${className} cursor-not-allowed opacity-50`}
        title="This link will be available soon"
      >
        {children}
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <span aria-hidden="true">→</span>
    </a>
  );
}

export default async function SponsorsPage() {
  const page = await getSponsorsPage();
  const { sponsors, supportAreas } = page;

  const sponsorEmail = page.contactEmail
    ? `mailto:${page.contactEmail}?subject=Sponsorship%20Inquiry`
    : null;

  return (
    <main>
      {/* Hero */}
      <section className="relative flex min-h-[65vh] items-center bg-slate-950 px-6 py-24 text-white md:px-12 lg:px-20">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/40" />

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
            {page.hero.eyebrow}
          </p>

          <h1 className="max-w-3xl text-5xl font-semibold tracking-tight md:text-7xl">
            {page.hero.heading}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            {page.hero.body}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#become-a-sponsor"
              className="inline-flex items-center gap-3 bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-500"
            >
              Become a Sponsor <span aria-hidden="true">→</span>
            </a>

            <a
              href="#donate"
              className="inline-flex items-center gap-3 border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Donate to UVSD <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Current sponsors */}
      <section className="bg-slate-100 px-6 py-20 dark:bg-slate-900 md:px-12 md:py-24 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700 dark:text-sky-400">
              {page.sponsorsIntro.eyebrow}
            </p>

            <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
              {page.sponsorsIntro.heading}
            </h2>

            <p className="mt-6 leading-7 text-slate-600 dark:text-slate-300">
              {page.sponsorsIntro.body}
            </p>
          </div>

          {sponsors.length > 0 ? (
            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {sponsors.map((sponsor) => {
                const logo = (
                  <div className="relative flex h-32 items-center justify-center bg-white p-6 transition hover:shadow-md">
                    {sponsor.logo && (
                      <Image
                        src={sponsor.logo}
                        alt={`${sponsor.name} logo`}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-contain p-6"
                      />
                    )}
                  </div>
                );

                return (
                  <div key={sponsor.name}>
                    {sponsor.websiteUrl ? (
                      <a
                        href={sponsor.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${sponsor.name}`}
                      >
                        {logo}
                      </a>
                    ) : (
                      logo
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="mt-10 text-sm text-slate-500 dark:text-slate-400">
              Sponsor logos will be displayed here.
            </p>
          )}
        </div>
      </section>

      {/* What support makes possible */}
      <section className="bg-white px-6 py-20 dark:bg-slate-950 md:px-12 md:py-24 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700 dark:text-sky-400">
              {page.impactIntro.eyebrow}
            </p>

            <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
              {page.impactIntro.heading}
            </h2>

            <p className="mt-6 leading-7 text-slate-600 dark:text-slate-300">
              {page.impactIntro.body}
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {supportAreas.map((area, index) => (
              <div
                key={area.title}
                className="border-t border-slate-200 pt-6 dark:border-slate-800"
              >
                <p className="text-sm font-semibold text-sky-700 dark:text-sky-400">
                  0{index + 1}
                </p>

                <h3 className="mt-4 text-xl font-semibold">{area.title}</h3>

                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donations */}
      <section
        id="donate"
        className="bg-slate-100 px-6 py-20 dark:bg-slate-900 md:px-12 md:py-24 lg:px-20"
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700 dark:text-sky-400">
              {page.donateIntro.eyebrow}
            </p>

            <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
              {page.donateIntro.heading}
            </h2>

            <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">
              {page.donateIntro.body}
            </p>
          </div>

          <ActionButton href={page.donationUrl}>
            Donate to UVSD
          </ActionButton>
        </div>
      </section>

      {/* Become a sponsor */}
      <section
        id="become-a-sponsor"
        className="bg-slate-950 px-6 py-20 text-white md:px-12 md:py-24 lg:px-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
              {page.becomeIntro.eyebrow}
            </p>

            <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
              {page.becomeIntro.heading}
            </h2>

            <p className="mt-6 leading-7 text-slate-300">
              {page.becomeIntro.body}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <ActionButton href={sponsorEmail}>Contact UVSD</ActionButton>

              <ActionButton
                href={page.sponsorshipPackageUrl}
                variant="secondary"
              >
                Download Sponsorship Package
              </ActionButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
