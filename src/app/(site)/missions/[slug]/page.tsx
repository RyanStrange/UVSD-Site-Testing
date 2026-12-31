import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getMissionBySlug, getMissionMetadata, getMissionSlugs } from "@/sanity/lib/content";
import { MissionPage } from "@/components/missions/MissionPage";
import { PastProjectsHub } from "@/components/missions/PastProjectsHub";

interface MissionRouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getMissionSlugs();

  return [
    ...slugs.map((slug) => ({ slug })),
    { slug: "past-projects" },
  ];
}

export async function generateMetadata({ params }: MissionRouteProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "past-projects") return { title: "Past Projects" };

  const mission = await getMissionMetadata(slug);
  return mission ? { title: mission.title, description: mission.subtitle } : {};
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
