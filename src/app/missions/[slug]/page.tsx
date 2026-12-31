import { notFound } from "next/navigation";
import { getMissions, getMissionBySlug } from "@/sanity/lib/missions";
import { MissionPage } from "@/components/missions/MissionPage";
import { PastProjectsHub } from "@/components/missions/PastProjectsHub";

interface MissionRouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const missions = await getMissions();

  return [
    ...missions.map((mission) => ({ slug: mission.slug })),
    { slug: "past-projects" },
  ];
}

export default async function MissionRoutePage({ params }: MissionRouteProps) {
  const { slug } = await params;

  if (slug === "past-projects") {
    return <PastProjectsHub />;
  }

  const mission = await getMissionBySlug(slug);

  if (!mission) {
    notFound();
  }

  return <MissionPage mission={mission} />;
}
