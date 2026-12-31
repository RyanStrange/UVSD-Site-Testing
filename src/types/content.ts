// The shapes of the site's content, as the components use them. The Sanity
// queries in src/sanity/lib/ return data in these shapes.

// ---------- shared ----------

export interface SectionIntro {
  eyebrow?: string;
  heading?: string;
  body?: string;
}

export interface TitledText {
  title: string;
  description: string;
}

// ---------- site ----------

export interface SiteContact {
  generalEmail?: string;
  managementEmail?: string;
  sponsorEmail?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  joinFormUrl?: string;
}

export interface SiteSettings {
  name: string;
  description: string;
  contact: SiteContact;
  cta: {
    eyebrow?: string;
    heading?: string;
    body?: string;
    buttonLabel?: string;
    buttonHref?: string;
  };
}

export interface NavItem {
  title: string;
  href: string;
  children?: { title: string; href: string }[];
}

// ---------- home ----------

export interface HeroLink {
  label: string;
  href: string;
  primary: boolean;
}

export interface FeaturedProject {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt: string;
  href: string;
  buttonText: string;
  alignment: "left" | "right";
}

export interface NumberedProject {
  number: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

// A home page card with an optional photo (ground stations, more projects).
export interface ImageCard extends TitledText {
  image?: string;
  imageAlt?: string;
}

export interface HomePageData {
  hero: {
    eyebrow?: string;
    title?: string;
    image?: string;
    imageAlt: string;
    links: HeroLink[];
  };
  featuredProjects: FeaturedProject[];
  groundStationsIntro: SectionIntro;
  groundStations: ImageCard[];
  projectsIntro: SectionIntro;
  projects: NumberedProject[];
  sponsorsIntro: SectionIntro;
  sponsors: Sponsor[];
  joinIntro: SectionIntro;
  joinImage?: string;
  joinImageAlt?: string;
}

// ---------- missions ----------

export type MissionStatus =
  | "Completed"
  | "In Orbit"
  | "In Development"
  | "In Testing"
  | "In Planning";

export interface MissionImage {
  src?: string;
  alt: string;
  caption?: string;
}

export interface MissionSpec {
  label: string;
  value: string;
}

export interface Mission {
  slug: string;
  title: string;
  subtitle: string;
  status: MissionStatus;
  heroImage?: string;
  overview: {
    heading: string;
    description: string[];
    image?: MissionImage;
    externalLink?: {
      label: string;
      url: string;
    };
  };
  specifications?: MissionSpec[];
  gallery: MissionImage[];
}

export interface PastProject {
  title: string;
  description: string;
  image?: MissionImage;
  status?: string;
}

export interface MissionsPageData {
  hubHero: SectionIntro;
  hubFeatured: SectionIntro;
  pastHero: SectionIntro;
  pastArchive: SectionIntro;
}

// ---------- about ----------

export interface AboutNavigationItem {
  title: string;
  description: string;
  href: string;
  image?: string;
}

export interface About {
  title: string;
  subtitle: string;
  heroImage?: string;
  overview: {
    title: string;
    description: string;
  };
  navigationHeading: string;
  navigation: AboutNavigationItem[];
}

export type PersonnelCategory =
  | "executive"
  | "technical-lead"
  | "general-member"
  | "alumni";

export interface Personnel {
  name: string;
  position?: string;
  discipline?: string;
  year?: string;
  category: PersonnelCategory;
  image?: string;
  linkedIn?: string;
  order: number;
}

export interface TeamPageData {
  title: string;
  intro: string;
  groupPhoto?: string;
  sectionTitles: Record<PersonnelCategory, string>;
  personnel: Personnel[];
}

export interface Facility {
  name: string;
  description: string;
  image?: string;
  details?: string[];
  order: number;
}

// ---------- opportunities ----------

export interface OpportunityImage {
  src?: string;
  alt: string;
}

export interface StudentRole {
  slug: string;
  name: string;
  description: string;
  image: OpportunityImage;
  skills?: string[];
  order: number;
}

export interface Workshop {
  slug: string;
  name: string;
  description: string;
  image: OpportunityImage;
  category?: string;
  order: number;
}

export interface Pathway {
  title: string;
  description: string;
  image?: OpportunityImage;
}

export interface MeetingInformation {
  schedule?: string;
  location?: string;
  calendarUrl?: string;
}

export interface OpportunitiesPageData {
  hero: {
    eyebrow?: string;
    title: string;
    subtitle: string;
    image: OpportunityImage;
  };
  signupUrl?: string;
  rolesIntro: SectionIntro;
  rolesFootnote?: string;
  roles: StudentRole[];
  workshopsIntro: SectionIntro;
  workshops: Workshop[];
  pathwaysIntro: SectionIntro;
  coOpPathways: Pathway;
  researchPathways: Pathway;
  employment: {
    eyebrow?: string;
    title: string;
    description: string;
    opportunities: {
      title: string;
      description: string;
      url?: string;
    }[];
    emptyText?: string;
  };
  meetingsIntro: SectionIntro;
  meetings: MeetingInformation;
}

// ---------- sponsors ----------

export interface Sponsor {
  name: string;
  logo?: string;
  websiteUrl?: string;
}

export interface SponsorsPageData {
  hero: SectionIntro;
  sponsorsIntro: SectionIntro;
  sponsors: Sponsor[];
  impactIntro: SectionIntro;
  supportAreas: TitledText[];
  donateIntro: SectionIntro;
  donationUrl?: string;
  becomeIntro: SectionIntro;
  contactEmail?: string;
  sponsorshipPackageUrl?: string;
}

// ---------- contact ----------

export interface ContactPageData {
  hero: SectionIntro;
  optionsIntro: SectionIntro;
  cards: {
    general: TitledText;
    join: TitledText;
    sponsorship: TitledText;
    instagram: TitledText;
    linkedin: TitledText;
  };
}
