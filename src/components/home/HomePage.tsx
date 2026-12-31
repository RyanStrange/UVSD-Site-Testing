import HeroSection from "./HeroSection";
import FeatureSection from "./FeatureSection";
import GroundStationsSection from "./GroundStationsSection";
import ProjectGrid from "./ProjectGrid";
import SponsorPreview from "./SponsorPreview";
import JoinSection from "./JoinSection";
import { getHomePage } from "@/sanity/lib/content";

export default async function HomePage() {
  const home = await getHomePage();

  return (
    <main>
      <HeroSection hero={home.hero} />

      <div id="missions">
        {home.featuredProjects.map((project) => (
          <FeatureSection key={project.title} {...project} />
        ))}
      </div>

      <GroundStationsSection
        intro={home.groundStationsIntro}
        projects={home.groundStations}
      />

      <ProjectGrid intro={home.projectsIntro} projects={home.projects} />

      <SponsorPreview intro={home.sponsorsIntro} sponsors={home.sponsors} />

      <JoinSection intro={home.joinIntro} image={home.joinImage} imageAlt={home.joinImageAlt} />
    </main>
  );
}
