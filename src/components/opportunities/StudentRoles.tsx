import type { SectionIntro, StudentRole } from "@/types/content";
import RoleCard from "./RoleCard";

interface Props {
  intro: SectionIntro;
  footnote?: string;
  roles: StudentRole[];
}

export default function StudentRoles({ intro, footnote, roles }: Props) {
  const sortedRoles = [...roles].sort((a, b) => a.order - b.order);

  return (
    <section id="roles" className="scroll-mt-24 py-24 bg-uvic-dark-blue">
      <div className="container mx-auto space-y-12 px-6">
        <div className="max-w-2xl space-y-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            {intro.eyebrow}
          </p>

          <h2 className="text-3xl font-bold md:text-5xl">{intro.heading}</h2>

          <p className="text-lg text-muted-foreground">
            {intro.body}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sortedRoles.map((role) => (
            <RoleCard key={role.slug} role={role} />
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground">
          {footnote}
        </p>
      </div>
    </section>
  );
}
