/**
 * One-time import of the site's hard-coded content into Sanity.
 *
 * Run with your own Sanity login (no token needed):
 *   npx sanity login
 *   npx sanity exec scripts/import-content.ts --with-user-token
 *
 * Every document gets a fixed ID, so running it again updates the same
 * documents instead of making duplicates. Images are uploaded from public/;
 * paths that don't exist there are skipped and listed at the end.
 */
import fs from "node:fs";
import path from "node:path";
import { getCliClient } from "sanity/cli";

import { siteData } from "../src/data/site";
import { featuredProjects, groundStationProjects, otherProjects } from "../src/data/home";
import { sponsors, sponsorPageData } from "../src/data/sponsors";
import { missions } from "../src/data/missions";
import { pastProjects } from "../src/data/missions/pastprojects";
import { aboutLandingData } from "../src/data/about";
import { personnel, teamGroupPhoto } from "../src/data/about/team";
import { facilities } from "../src/data/about/facilities";
import { opportunitiesData } from "../src/data/opportunities";

const client = getCliClient({ apiVersion: "2025-02-19" });
const publicDir = path.join(process.cwd(), "public");

// ---------- helpers ----------

const missingImages = new Set<string>();
const uploaded = new Map<string, string>();

async function uploadImage(src: string | null | undefined): Promise<string | undefined> {
  if (!src) return undefined;
  if (uploaded.has(src)) return uploaded.get(src);
  const file = path.join(publicDir, src);
  if (!fs.existsSync(file)) {
    missingImages.add(src);
    return undefined;
  }
  try {
    const asset = await client.assets.upload("image", fs.createReadStream(file), {
      filename: path.basename(file),
    });
    uploaded.set(src, asset._id);
    console.log(`  uploaded ${src}`);
    return asset._id;
  } catch (error) {
    console.log(`  FAILED to upload ${src}: ${(error as Error).message}`);
    missingImages.add(src);
    return undefined;
  }
}

type ImageValue = {
  _type: "image";
  asset?: { _type: "reference"; _ref: string };
  alt?: string;
  caption?: string;
};

// Returns an image value for Sanity. When the file is missing but there's alt
// text or a caption, it still returns those (with no picture), so they aren't
// lost and the site keeps showing its placeholder with the same text.
async function image(
  src: string | null | undefined,
  extra: { alt?: string; caption?: string } = {},
): Promise<ImageValue | undefined> {
  const ref = await uploadImage(src);
  if (!ref && !extra.alt && !extra.caption) return undefined;
  const value: ImageValue = { _type: "image" };
  if (ref) value.asset = { _type: "reference", _ref: ref };
  if (extra.alt) value.alt = extra.alt;
  if (extra.caption) value.caption = extra.caption;
  return value;
}

function keyed<T extends object>(items: T[], prefix: string) {
  return items.map((item, index) => ({ _key: `${prefix}${index + 1}`, ...item }));
}

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function intro(eyebrow: string | undefined, heading: string, body?: string) {
  return { _type: "sectionIntro", eyebrow, heading, body };
}

function titled(title: string, description: string) {
  return { _type: "titledText", title, description };
}

// Drop undefined values so Sanity doesn't store empty keys.
function clean<T>(value: T): T {
  return JSON.parse(JSON.stringify(value));
}

const docs: Record<string, unknown>[] = [];
const add = (doc: Record<string, unknown>) => docs.push(clean(doc));

// ---------- one-off page documents ----------

async function buildPages() {
  add({
    _id: "siteSettings",
    _type: "siteSettings",
    name: siteData.name,
    description: siteData.description,
    contact: siteData.contact,
    cta: {
      eyebrow: "Get involved",
      heading: "Help build what comes next.",
      body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Join our student team and contribute to future space technology projects.",
      buttonLabel: "Join UVSD",
      buttonHref: "/opportunities",
    },
  });

  add({
    _id: "homePage",
    _type: "homePage",
    hero: {
      eyebrow: "University of Victoria",
      title: "UVic Satellite Design",
      image: await image("/ORCASat-Hero-Image.jpg", { alt: "ORCASat with Earth in the background" }),
      links: keyed(
        [
          { _type: "heroLink", label: "Explore Missions", href: "/missions", primary: true },
          { _type: "heroLink", label: "Join UVSD", href: "/opportunities", primary: false },
          { _type: "heroLink", label: "Support UVSD", href: "/sponsors", primary: false },
        ],
        "link",
      ),
    },
    featuredProjects: keyed(
      await Promise.all(
        featuredProjects.map(async (project) => ({
          _type: "featuredProject",
          eyebrow: project.eyebrow,
          title: project.title,
          description: project.description,
          image: await image(project.image, { alt: project.imageAlt }),
          href: project.href,
          buttonText: project.buttonText,
          alignment: project.alignment,
        })),
      ),
      "featured",
    ),
    groundStationsIntro: intro(
      "Beyond the spacecraft",
      "Ground Stations",
      "Space missions depend on more than the spacecraft itself. UVSD students work on ground station technology and infrastructure, including portable systems and S-band communications development.",
    ),
    groundStations: keyed(
      groundStationProjects.map((p) => titled(p.title, p.description)),
      "gs",
    ),
    projectsIntro: intro(
      "Research and development",
      "More projects. More possibilities.",
      "From spacecraft subsystems to experimental technologies, UVSD provides opportunities for students to explore a wide range of engineering challenges.",
    ),
    projects: keyed(
      otherProjects.map((p) => titled(p.title, p.description)),
      "project",
    ),
    sponsorsIntro: intro(
      "Our supporters",
      "Building the future, together.",
      "UVSD relies on the support of sponsors, donors, university partners, and the community. Their contributions help students access the tools, hardware, and opportunities needed to develop real aerospace technology.",
    ),
    joinIntro: intro(
      "Get involved",
      "Your place in space starts here.",
      "You don't need to be an aerospace expert to get involved. Join students from across the University of Victoria and build the skills, experience, and technology that make space exploration possible.",
    ),
  });

  add({
    _id: "missionsPage",
    _type: "missionsPage",
    hubHero: intro(
      "University of Victoria Satellite Design",
      "Missions & Projects",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Discover the missions and technical projects developed by UVSD students.",
    ),
    hubFeatured: intro(undefined, "Featured missions", "Explore our current and completed missions."),
    pastHero: intro(
      "UVSD / Projects",
      "Past Projects",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Explore projects, experiments, and technical work from across the history of UVSD.",
    ),
    pastArchive: intro(
      undefined,
      "Project archive",
      "A collection of notable student projects and technical developments.",
    ),
  });

  add({
    _id: "aboutPage",
    _type: "aboutPage",
    title: aboutLandingData.title,
    subtitle: aboutLandingData.subtitle,
    heroImage: await image(aboutLandingData.heroImage),
    overview: titled(aboutLandingData.overview.title, aboutLandingData.overview.description),
    navigationHeading: "Discover UVSD",
    navigation: keyed(
      await Promise.all(
        aboutLandingData.navigation.map(async (item) => ({
          _type: "aboutCard",
          title: item.title,
          description: item.description,
          href: item.href,
          image: await image(item.image),
        })),
      ),
      "card",
    ),
  });

  add({
    _id: "teamPage",
    _type: "teamPage",
    title: "Our Team",
    intro: "Meet the students working together to design, develop, and advance student-led space technologies at UVic.",
    groupPhoto: await image(teamGroupPhoto),
    sectionTitles: {
      executive: "Executive Team",
      technicalLead: "Technical Leads",
      generalMember: "General Members",
      alumni: "Alumni",
    },
  });

  const opp = opportunitiesData;
  add({
    _id: "opportunitiesPage",
    _type: "opportunitiesPage",
    hero: {
      eyebrow: "University of Victoria",
      title: opp.hero.title,
      subtitle: opp.hero.subtitle,
      image: await image(opp.hero.image.src, { alt: opp.hero.image.alt }),
    },
    signupUrl: opp.contact.signupUrl,
    rolesIntro: intro(
      "Find your place",
      "Find Your Team",
      "There are many ways to contribute to UVSD. Whether you're interested in engineering, software, research, or outreach, there's a place for you.",
    ),
    rolesFootnote: "You don't need to be an expert to get started. We're here to learn and build together.",
    workshopsIntro: intro(
      "Learn by doing",
      "Develop New Skills",
      "UVSD provides opportunities to develop practical technical skills through workshops and hands-on training.",
    ),
    pathwaysIntro: intro(
      "Beyond the classroom",
      "Build Your Future",
      "The experience you gain at UVSD can extend beyond your time at the university.",
    ),
    coOpPathway: titled(opp.coOpPathways.title, opp.coOpPathways.description),
    researchPathway: titled(opp.researchPathways.title, opp.researchPathways.description),
    employment: {
      eyebrow: "Take the next step",
      title: opp.employment.title,
      description: opp.employment.description,
      opportunities: keyed(
        opp.employment.opportunities.map((o) => ({ _type: "employmentOpportunity", ...o })),
        "job",
      ),
      emptyText: "Check back for future opportunities.",
    },
    meetingsIntro: intro(
      "Get involved",
      "Meet the Team",
      "Come meet fellow students, learn about our projects, and discover how you can contribute to UVSD.",
    ),
    meetings: opp.meetings,
  });

  add({
    _id: "sponsorsPage",
    _type: "sponsorsPage",
    hero: intro(
      "Support UVSD",
      "Help build what comes next.",
      "Your support helps University of Victoria students develop practical engineering skills and build the technologies behind future space missions.",
    ),
    sponsorsIntro: intro(
      "Our Partners",
      "Our Sponsors",
      "UVSD is grateful for the organizations and individuals who support our work. Their contributions help provide students with opportunities to develop, build, and test real aerospace technologies.",
    ),
    impactIntro: intro(
      "Making an Impact",
      "What your support makes possible.",
      "Contributions help give students access to the resources, equipment, and experiences needed to take ideas from the drawing board to real-world engineering projects.",
    ),
    supportAreas: keyed(
      [
        titled("Satellite Hardware", "Developing and building the hardware that makes student satellite missions possible."),
        titled("Ground Station Infrastructure", "Building the systems needed to communicate with and support spacecraft."),
        titled("Testing and Manufacturing", "Supporting prototyping, testing, fabrication, and integration."),
        titled("Tools and Equipment", "Providing students with the tools and equipment needed to develop practical skills."),
        titled("Workshops and Training", "Giving students opportunities to learn technical skills and work with new technologies."),
        titled("Outreach and Travel", "Supporting educational events, conferences, testing trips, and other team activities."),
      ],
      "area",
    ),
    donateIntro: intro(
      "Make a Contribution",
      "Support student spaceflight.",
      "Every contribution helps UVSD students gain hands-on experience while developing technologies for space exploration and research.",
    ),
    donationUrl: sponsorPageData.donationUrl,
    becomeIntro: intro(
      "Work With Us",
      "Become a Sponsor.",
      "Partner with UVSD to support student-led engineering, technical development, and the next generation of aerospace talent. We welcome organizations and individuals interested in supporting our projects and students.",
    ),
    contactEmail: sponsorPageData.managementEmail,
    sponsorshipPackageUrl: sponsorPageData.sponsorshipPackageUrl,
  });

  add({
    _id: "contactPage",
    _type: "contactPage",
    hero: intro(
      "Contact UVSD",
      "Get in touch.",
      "Whether you're interested in joining the team, learning about our projects, or exploring a potential partnership, we'd love to hear from you.",
    ),
    optionsIntro: intro(
      "Reach Out",
      "How can we help?",
      "Choose the contact method that best fits your inquiry.",
    ),
    cards: {
      general: titled("General Inquiries", "Questions about UVSD, our projects, or the team? Get in touch with us."),
      join: titled("Join UVSD", "Interested in getting involved? Students from a variety of disciplines and experience levels are welcome."),
      sponsorship: titled("Sponsorship", "Interested in supporting student-led space technology? We'd be happy to discuss sponsorship opportunities."),
      instagram: titled("Instagram", "Follow our work, see project updates, and get a look at what our team is building."),
      linkedin: titled("LinkedIn", "Connect with UVSD and keep up with our projects, opportunities, and team news."),
    },
  });
}

// ---------- lists ----------

async function buildCollections() {
  for (const [index, mission] of missions.entries()) {
    add({
      _id: `mission-${mission.slug}`,
      _type: "mission",
      slug: { _type: "slug", current: mission.slug },
      title: mission.title,
      subtitle: mission.subtitle,
      status: mission.status,
      heroImage: await image(mission.heroImage),
      overview: {
        heading: mission.overview.heading,
        description: mission.overview.description,
        image: await image(mission.overview.image?.src, { alt: mission.overview.image?.alt }),
        externalLink: mission.overview.externalLink,
      },
      specifications: keyed(mission.specifications ?? [], "spec"),
      gallery: keyed(
        // Gallery images without a file are kept as empty slots so the
        // gallery still shows its placeholders and captions.
        (await Promise.all(
          (mission.gallery ?? []).map((g) => image(g.src, { alt: g.alt, caption: g.caption })),
        )).filter((g): g is ImageValue => Boolean(g)),
        "img",
      ),
      featuredOnHome: false,
      displayOrder: index + 1,
    });
  }

  for (const [index, project] of pastProjects.entries()) {
    add({
      _id: `pastProject-${slugify(project.title)}`,
      _type: "pastProject",
      title: project.title,
      description: project.description,
      image: await image(project.image?.src, { alt: project.image?.alt }),
      status: project.status,
      order: index + 1,
    });
  }

  for (const person of personnel) {
    add({
      _id: `person-${slugify(person.name)}`,
      _type: "person",
      name: person.name,
      position: person.position,
      discipline: person.discipline,
      year: person.year,
      category: person.category,
      image: await image(person.image),
      linkedIn: person.linkedIn,
      order: person.order,
    });
  }

  for (const facility of facilities) {
    add({
      _id: `facility-${slugify(facility.name)}`,
      _type: "facility",
      name: facility.name,
      description: facility.description,
      image: await image(facility.image),
      details: facility.details,
      order: facility.order,
    });
  }

  for (const role of opportunitiesData.roles) {
    add({
      _id: `studentRole-${role.slug}`,
      _type: "studentRole",
      name: role.name,
      slug: { _type: "slug", current: role.slug },
      description: role.description,
      image: await image(role.image.src, { alt: role.image.alt }),
      order: role.order,
    });
  }

  for (const workshop of opportunitiesData.workshops) {
    add({
      _id: `workshop-${workshop.slug}`,
      _type: "workshop",
      name: workshop.name,
      slug: { _type: "slug", current: workshop.slug },
      description: workshop.description,
      image: await image(workshop.image.src, { alt: workshop.image.alt }),
      category: workshop.category,
      order: workshop.order,
    });
  }

  for (const [index, sponsor] of sponsors.entries()) {
    add({
      _id: `sponsor-${slugify(sponsor.name)}`,
      _type: "sponsor",
      name: sponsor.name,
      logo: await image(sponsor.logo),
      websiteUrl: sponsor.websiteUrl,
      // The home page has always skipped the .tif logo, which browsers can't show.
      showOnHomepage: !sponsor.logo.toLowerCase().endsWith(".tif"),
      order: index + 1,
    });
  }
}

// ---------- run ----------

await buildPages();
await buildCollections();

const transaction = client.transaction();
for (const doc of docs) transaction.createOrReplace(doc as { _id: string; _type: string });
await transaction.commit();

console.log(`\nImported ${docs.length} documents into "${client.config().dataset}".`);
if (missingImages.size) {
  console.log(`\n${missingImages.size} image paths don't exist in public/ and were left empty:`);
  for (const src of [...missingImages].sort()) console.log(`  ${src}`);
}
