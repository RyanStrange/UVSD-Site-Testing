import type { Mission, MissionImage } from "@/data/missions/types";
import { sanityClient } from "./client";
import { urlForImage } from "./image";

const missionQuery = `*[_type == "mission"] | order(displayOrder asc) {
  _id,
  title,
  slug,
  subtitle,
  status,
  heroImage,
  overview {
    heading,
    description,
    image,
    externalLink {
      label,
      url
    }
  },
  specifications[],
  gallery[],
  featuredOnHome,
  displayOrder
}`;

interface SanityMissionImage {
  asset?: {
    _ref: string;
  };
  alt?: string;
  caption?: string;
}

interface SanityMission {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  subtitle: string;
  status: Mission["status"];
  heroImage?: SanityMissionImage;
  overview: {
    heading: string;
    description: string[];
    image?: SanityMissionImage;
    externalLink?: {
      label?: string;
      url?: string;
    };
  };
  specifications?:
    | {
        label: string;
        value: string;
      }[]
    | null;
  gallery?: SanityMissionImage[] | null;
  featuredOnHome?: boolean;
  displayOrder?: number;
}

function mapImage(
  image?: SanityMissionImage,
  fallbackAlt = "Mission image",
): MissionImage | undefined {
  if (!image) return undefined;

  return {
    src: urlForImage(image as Parameters<typeof urlForImage>[0]),
    alt: image.alt || fallbackAlt,
    caption: image.caption,
  };
}

function mapMission(document: SanityMission): Mission {
  return {
    slug: document.slug.current,
    title: document.title,
    subtitle: document.subtitle,
    status: document.status,
    heroImage: urlForImage(
      document.heroImage as Parameters<typeof urlForImage>[0],
    ),

    overview: {
      heading: document.overview.heading,
      description: document.overview.description ?? [],
      image: mapImage(document.overview.image, "Mission overview"),
      externalLink:
        document.overview.externalLink?.label &&
        document.overview.externalLink?.url
          ? {
              label: document.overview.externalLink.label,
              url: document.overview.externalLink.url,
            }
          : undefined,
    },

    specifications:
      document.specifications?.map((spec) => ({
        label: spec.label,
        value: spec.value,
      })) ?? [],

    gallery:
      document.gallery?.map(
        (image) => mapImage(image, "Mission gallery image")!,
      ) ?? [],
  };
}

export async function getMissions(): Promise<Mission[]> {
  const documents = await sanityClient.fetch<SanityMission[]>(missionQuery);

  return documents.map(mapMission);
}

export async function getMissionBySlug(
  slug: string,
): Promise<Mission | undefined> {
  const documents = await getMissions();

  return documents.find((mission) => mission.slug === slug);
}
