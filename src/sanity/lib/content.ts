import { draftMode } from "next/headers";
import { sanityClient } from "./client";
import { readToken } from "./token";
import type {
  About,
  ContactPageData,
  Facility,
  HomePageData,
  Mission,
  MissionsPageData,
  NavItem,
  OpportunitiesPageData,
  PastProject,
  SiteSettings,
  SponsorsPageData,
  TeamPageData,
} from "@/types/content";

// Every query the site makes to Sanity, each returning data in the shape the
// components already use (src/types/content.ts). Images come back as plain
// CDN URLs of the original files.

// Sanity returns null for empty fields; the components expect them to be
// missing instead (like optional fields in the old data files).
function withoutNulls<T>(value: unknown): T {
  if (Array.isArray(value)) return value.map((item) => withoutNulls(item)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([, v]) => v !== null)
        .map(([k, v]) => [k, withoutNulls(v)]),
    ) as T;
  }
  return value as T;
}

// Fields the code reads as values (compares, or uses as links) rather than only
// showing. Click-to-edit markers are invisible characters added to strings, so
// they must stay out of these or the comparisons and links would break.
const VALUE_FIELD = /(href|url|email|slug|category|alignment)$/i;

// In draft mode (the studio's Presentation tool) queries read unpublished drafts,
// skip the cache, and carry click-to-edit markers. Otherwise they read the
// published content through the CDN, cached for the page's revalidate time.
async function fetchContent<T>(query: string, params: Record<string, unknown> = {}): Promise<T> {
  const { isEnabled: isDraft } = await draftMode();

  if (!isDraft) {
    return withoutNulls<T>(await sanityClient.fetch(query, params));
  }

  const draftClient = sanityClient.withConfig({
    token: readToken,
    useCdn: false,
    perspective: "drafts",
    stega: {
      enabled: true,
      studioUrl: "/studio",
      filter: (props) => {
        const key = props.sourcePath.at(-1);
        if (typeof key === "string" && VALUE_FIELD.test(key)) return false;
        return props.filterDefault(props);
      },
    },
  });

  return withoutNulls<T>(await draftClient.fetch(query, params, { cache: "no-store" }));
}

// Published values only, with no click-to-edit markers: for <title>, meta tags and
// the sitemap, which are read by browsers and search engines, not shown on the page.
async function fetchPublished<T>(query: string, params: Record<string, unknown> = {}): Promise<T> {
  return withoutNulls<T>(await sanityClient.fetch(query, params));
}

export async function getSiteMetadata(): Promise<{ name?: string; description?: string }> {
  return fetchPublished(`*[_id == "siteSettings"][0]{ name, description }`);
}

export async function getMissionMetadata(
  slug: string,
): Promise<{ title?: string; subtitle?: string } | undefined> {
  return (
    (await fetchPublished<{ title?: string; subtitle?: string } | null>(
      `*[_type == "mission" && slug.current == $slug][0]{ title, subtitle }`,
      { slug },
    )) ?? undefined
  );
}

// Two-digit numbers (01, 02, …) for numbered cards, from their position.
function numbered<T>(items: T[]): (T & { number: string })[] {
  return items.map((item, index) => ({ ...item, number: String(index + 1).padStart(2, "0") }));
}

const intro = (field: string) => `"${field}": coalesce(${field}{eyebrow, heading, body}, {})`;
const titled = `{ "title": coalesce(title, ""), "description": coalesce(description, "") }`;

// ---------- site ----------

export async function getSiteSettings(): Promise<SiteSettings> {
  return fetchContent<SiteSettings>(`*[_id == "siteSettings"][0]{
    "name": coalesce(name, ""),
    "description": coalesce(description, ""),
    "contact": coalesce(contact, {}),
    "cta": coalesce(cta, {})
  }`);
}

// The main menu. The Missions dropdown lists the missions from Sanity, in
// their display order, between Mission Hub and Past Projects.
export async function getNavigation(): Promise<NavItem[]> {
  const missions = await fetchContent<{ title: string; slug: string }[]>(
    `*[_type == "mission" && defined(slug.current)] | order(displayOrder asc, title asc){ title, "slug": slug.current }`,
  );

  return [
    { title: "Home", href: "/" },
    {
      title: "Missions",
      href: "/missions",
      children: [
        { title: "Mission Hub", href: "/missions" },
        ...missions.map((m) => ({ title: m.title, href: `/missions/${m.slug}` })),
        { title: "Past Projects", href: "/missions/past-projects" },
      ],
    },
    {
      title: "About",
      href: "/about",
      children: [
        { title: "About UVSD", href: "/about" },
        { title: "Team", href: "/about/team" },
        { title: "Facilities", href: "/about/facilities" },
      ],
    },
    { title: "Opportunities", href: "/opportunities" },
    { title: "Sponsors", href: "/sponsors" },
    { title: "Contact", href: "/contact" },
  ];
}

// ---------- home ----------

// Cards without their own photo borrow a related one: a featured project takes a
// photo from the mission it links to (or shares a title with), and a "More
// projects" card takes the matching past project's photo. Anything still without
// a photo shows the branded stand-in.
export async function getHomePage(): Promise<HomePageData> {
  const data = await fetchContent<
    Omit<HomePageData, "featuredProjects" | "projects"> & {
      featuredProjects: (Omit<HomePageData["featuredProjects"][number], "number"> & {
        mission?: { image?: string; alt?: string };
      })[];
      projects: Omit<HomePageData["projects"][number], "number">[];
    }
  >(`*[_id == "homePage"][0]{
    "hero": {
      "eyebrow": hero.eyebrow,
      "title": hero.title,
      "image": hero.image.asset->url,
      "imageAlt": coalesce(hero.image.alt, ""),
      "links": coalesce(hero.links[]{ "label": coalesce(label, ""), "href": coalesce(href, "/"), "primary": coalesce(primary, false) }, [])
    },
    "featuredProjects": coalesce(featuredProjects[]{
      "eyebrow": coalesce(eyebrow, ""),
      "title": coalesce(title, ""),
      "description": coalesce(description, ""),
      "mission": *[_type == "mission" && (title == ^.title || "/missions/" + slug.current == ^.href)][0]{
        "image": coalesce(heroImage.asset->url, overview.image.asset->url, gallery[defined(asset)][0].asset->url),
        "alt": coalesce(overview.image.alt, title)
      },
      "image": image.asset->url,
      "imageAlt": coalesce(image.alt, ""),
      "href": coalesce(href, "/"),
      "buttonText": coalesce(buttonText, ""),
      "alignment": coalesce(alignment, "left")
    }, []),
    ${intro("groundStationsIntro")},
    "groundStations": coalesce(groundStations[]{ "title": coalesce(title, ""), "description": coalesce(description, ""), "image": image.asset->url, "imageAlt": coalesce(image.alt, "") }, []),
    ${intro("projectsIntro")},
    "projects": coalesce(projects[]{
      "title": coalesce(title, ""),
      "description": coalesce(description, ""),
      "image": coalesce(image.asset->url, *[_type == "pastProject" && title == ^.title][0].image.asset->url),
      "imageAlt": coalesce(image.alt, *[_type == "pastProject" && title == ^.title][0].image.alt, "")
    }, []),
    ${intro("sponsorsIntro")},
    "sponsors": *[_type == "sponsor" && showOnHomepage != false] | order(order asc)[0...8]{
      "name": coalesce(name, ""), "logo": logo.asset->url, websiteUrl
    },
    ${intro("joinIntro")},
    "joinImage": joinImage.asset->url,
    "joinImageAlt": coalesce(joinImage.alt, "")
  }`);

  return {
    ...data,
    featuredProjects: numbered(
      data.featuredProjects.map(({ mission, ...project }) =>
        project.image || !mission?.image
          ? project
          : { ...project, image: mission.image, imageAlt: mission.alt ?? project.title },
      ),
    ),
    projects: numbered(data.projects),
  };
}

// ---------- missions ----------

const missionProjection = `{
  "slug": slug.current,
  "title": coalesce(title, ""),
  "subtitle": coalesce(subtitle, ""),
  status,
  "heroImage": heroImage.asset->url,
  "overview": {
    "heading": coalesce(overview.heading, ""),
    "description": coalesce(overview.description, []),
    "image": select(defined(overview.image) => {
      "src": overview.image.asset->url,
      "alt": coalesce(overview.image.alt, ""),
      "caption": overview.image.caption
    }),
    "externalLink": select(
      defined(overview.externalLink.label) && defined(overview.externalLink.url) => {
        "label": overview.externalLink.label,
        "url": overview.externalLink.url
      }
    )
  },
  "specifications": coalesce(specifications[]{ label, value }, []),
  "gallery": coalesce(gallery[]{ "src": asset->url, "alt": coalesce(alt, ""), caption }, [])
}`;

export async function getMissions(): Promise<Mission[]> {
  return fetchContent<Mission[]>(
    `*[_type == "mission" && defined(slug.current)] | order(displayOrder asc, title asc) ${missionProjection}`,
  );
}

// Published mission slugs, for generateStaticParams. That runs at build time,
// outside any request, where draftMode() can't be called, so this skips fetchContent.
export async function getMissionSlugs(): Promise<string[]> {
  return fetchPublished<string[]>(`*[_type == "mission" && defined(slug.current)].slug.current`);
}

export async function getMissionBySlug(slug: string): Promise<Mission | undefined> {
  const mission = await fetchContent<Mission | undefined>(
    `*[_type == "mission" && slug.current == $slug][0] ${missionProjection}`,
    { slug },
  );
  return mission ?? undefined;
}

export async function getMissionsPage(): Promise<MissionsPageData> {
  return fetchContent<MissionsPageData>(`*[_id == "missionsPage"][0]{
    ${intro("hubHero")}, ${intro("hubFeatured")}, ${intro("pastHero")}, ${intro("pastArchive")}
  }`);
}

export async function getPastProjects(): Promise<PastProject[]> {
  return fetchContent<PastProject[]>(`*[_type == "pastProject"] | order(order asc){
    "title": coalesce(title, ""),
    "description": coalesce(description, ""),
    "image": select(defined(image) => { "src": image.asset->url, "alt": coalesce(image.alt, "") }),
    status
  }`);
}

// ---------- about ----------

export async function getAboutPage(): Promise<About> {
  return fetchContent<About>(`*[_id == "aboutPage"][0]{
    "title": coalesce(title, ""),
    "subtitle": coalesce(subtitle, ""),
    "heroImage": heroImage.asset->url,
    "overview": { "title": coalesce(overview.title, ""), "description": coalesce(overview.description, "") },
    "navigationHeading": coalesce(navigationHeading, ""),
    "navigation": coalesce(navigation[]{
      "title": coalesce(title, ""),
      "description": coalesce(description, ""),
      "href": coalesce(href, "/"),
      "image": image.asset->url
    }, [])
  }`);
}

export async function getTeamPage(): Promise<TeamPageData> {
  return fetchContent<TeamPageData>(`*[_id == "teamPage"][0]{
    "title": coalesce(title, ""),
    "intro": coalesce(intro, ""),
    "groupPhoto": groupPhoto.asset->url,
    "sectionTitles": {
      "executive": coalesce(sectionTitles.executive, ""),
      "technical-lead": coalesce(sectionTitles.technicalLead, ""),
      "general-member": coalesce(sectionTitles.generalMember, ""),
      "alumni": coalesce(sectionTitles.alumni, "")
    },
    "personnel": *[_type == "person"] | order(order asc){
      "name": coalesce(name, ""), position, discipline, year, category,
      "image": image.asset->url, linkedIn, "order": coalesce(order, 0)
    }
  }`);
}

export async function getFacilities(): Promise<Facility[]> {
  return fetchContent<Facility[]>(`*[_type == "facility"] | order(order asc){
    "name": coalesce(name, ""),
    "description": coalesce(description, ""),
    "image": image.asset->url,
    details,
    "order": coalesce(order, 0)
  }`);
}

// ---------- opportunities ----------

export async function getOpportunitiesPage(): Promise<OpportunitiesPageData> {
  const listItem = `{
    "slug": slug.current,
    "name": coalesce(name, ""),
    "description": coalesce(description, ""),
    "image": { "src": image.asset->url, "alt": coalesce(image.alt, "") },
    "order": coalesce(order, 0)
  }`;

  return fetchContent<OpportunitiesPageData>(`*[_id == "opportunitiesPage"][0]{
    "hero": {
      "eyebrow": hero.eyebrow,
      "title": coalesce(hero.title, ""),
      "subtitle": coalesce(hero.subtitle, ""),
      "image": { "src": hero.image.asset->url, "alt": coalesce(hero.image.alt, "") }
    },
    signupUrl,
    ${intro("rolesIntro")},
    rolesFootnote,
    "roles": *[_type == "studentRole"] | order(order asc) ${listItem},
    ${intro("workshopsIntro")},
    "workshops": *[_type == "workshop"] | order(order asc) ${listItem.replace(
      `"order"`,
      `category, "order"`,
    )},
    ${intro("pathwaysIntro")},
    "coOpPathways": coOpPathway${titled},
    "researchPathways": researchPathway${titled},
    "employment": {
      "eyebrow": employment.eyebrow,
      "title": coalesce(employment.title, ""),
      "description": coalesce(employment.description, ""),
      "opportunities": coalesce(employment.opportunities[]{
        "title": coalesce(title, ""), "description": coalesce(description, ""), url
      }, []),
      "emptyText": employment.emptyText
    },
    ${intro("meetingsIntro")},
    "meetings": coalesce(meetings, {})
  }`);
}

// ---------- sponsors ----------

export async function getSponsorsPage(): Promise<SponsorsPageData> {
  return fetchContent<SponsorsPageData>(`*[_id == "sponsorsPage"][0]{
    ${intro("hero")},
    ${intro("sponsorsIntro")},
    "sponsors": *[_type == "sponsor"] | order(order asc){
      "name": coalesce(name, ""), "logo": logo.asset->url, websiteUrl
    },
    ${intro("impactIntro")},
    "supportAreas": coalesce(supportAreas[]${titled}, []),
    ${intro("donateIntro")},
    donationUrl,
    ${intro("becomeIntro")},
    contactEmail,
    sponsorshipPackageUrl
  }`);
}

// ---------- contact ----------

export async function getContactPage(): Promise<ContactPageData> {
  const card = (name: string) => `"${name}": coalesce(cards.${name}${titled}, { "title": "", "description": "" })`;
  return fetchContent<ContactPageData>(`*[_id == "contactPage"][0]{
    ${intro("hero")},
    ${intro("optionsIntro")},
    "cards": {
      ${card("general")}, ${card("join")}, ${card("sponsorship")}, ${card("instagram")}, ${card("linkedin")}
    }
  }`);
}
