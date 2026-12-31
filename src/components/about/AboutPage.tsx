import type { About } from "@/types/content";
import { AboutHero } from "./AboutHero";
import { AboutOverview } from "./AboutOverview";
import { AboutNavigation } from "./AboutNavigation";

interface AboutPageProps {
  about: About;
}

export function AboutPage({ about }: AboutPageProps) {
  return (
    <main>
      <AboutHero
        title={about.title}
        subtitle={about.subtitle}
        heroImage={about.heroImage}
      />

      <AboutOverview overview={about.overview} />

      <AboutNavigation
        heading={about.navigationHeading}
        items={about.navigation}
      />
    </main>
  );
}
