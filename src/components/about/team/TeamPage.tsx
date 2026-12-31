import Image from "next/image";
import type { PersonnelCategory } from "@/types/content";
import { PersonnelSection } from "./PersonnelSection";
import { getTeamPage } from "@/sanity/lib/content";

// The order the sections appear in. Their headings come from Sanity.
const categories: PersonnelCategory[] = [
  "executive",
  "technical-lead",
  "general-member",
  "alumni",
];

export async function TeamPage() {
  const { title, intro, groupPhoto, sectionTitles, personnel } =
    await getTeamPage();

  return (
    <main className="min-h-screen bg-uvic-dark-blue">
      {/* Team introduction */}
      <section className="relative flex min-h-[65svh] items-end overflow-hidden px-6 pb-16 pt-32 text-white md:px-12 lg:px-20">
        {groupPhoto && (
          <Image
            src={groupPhoto}
            alt="UVSD team group photo"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/20" />

        <div className="relative mx-auto w-full max-w-7xl">
          <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">
            {title}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
            {intro}
          </p>
        </div>
      </section>

      {/* Personnel categories */}
      {categories.map((category) => {
        const members = personnel
          .filter((person) => person.category === category)
          .sort((a, b) => a.order - b.order);

        return (
          <PersonnelSection
            key={category}
            title={sectionTitles[category]}
            personnel={members}
          />
        );
      })}
    </main>
  );
}
