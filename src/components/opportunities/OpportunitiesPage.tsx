import { getOpportunitiesPage } from "@/sanity/lib/content";

import OpportunitiesHero from "./OpportunitiesHero";
import StudentRoles from "./StudentRoles";
import Workshops from "./Workshops";
import Pathways from "./Pathways";
import Employment from "./Employment";
import MeetingInfo from "./MeetingInfo";

export default async function OpportunitiesPage() {
  const data = await getOpportunitiesPage();

  return (
    <main>
      <OpportunitiesHero data={data.hero} signupUrl={data.signupUrl} />

      <StudentRoles
        intro={data.rolesIntro}
        footnote={data.rolesFootnote}
        roles={data.roles}
      />

      <Workshops intro={data.workshopsIntro} workshops={data.workshops} />

      <Pathways
        intro={data.pathwaysIntro}
        coOp={data.coOpPathways}
        research={data.researchPathways}
      />

      <Employment data={data.employment} />

      <MeetingInfo intro={data.meetingsIntro} data={data.meetings} />
    </main>
  );
}
