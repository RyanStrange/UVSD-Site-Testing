// Tells the studio's Presentation tool where each kind of document appears on the
// site. `locations` adds the "Used on N pages" banner at the top of a document,
// with links that open the page in the preview. `mainDocuments` does the reverse:
// browsing to a page in the preview opens the document that page is built from.
//
// When a page starts showing a new kind of document, or a route changes, update
// this file to match (see the queries in lib/content.ts).
import {
  defineDocuments,
  defineLocations,
  type DocumentLocation,
  type PresentationPluginOptions,
} from "sanity/presentation";

const HOME: DocumentLocation = { title: "Home", href: "/" };
const MISSIONS: DocumentLocation = { title: "Missions & Projects", href: "/missions" };
const PAST_PROJECTS: DocumentLocation = { title: "Past Projects", href: "/missions/past-projects" };
const ABOUT: DocumentLocation = { title: "About", href: "/about" };
const TEAM: DocumentLocation = { title: "Our Team", href: "/about/team" };
const FACILITIES: DocumentLocation = { title: "Facilities", href: "/about/facilities" };
const OPPORTUNITIES: DocumentLocation = { title: "Join UVSD", href: "/opportunities" };
const SPONSORS: DocumentLocation = { title: "Sponsors", href: "/sponsors" };
const CONTACT: DocumentLocation = { title: "Contact", href: "/contact" };

// A location resolver for a document that always appears on the same pages. A
// message replaces the banner's "Used on N pages" title, so use one only when the
// page list alone would mislead.
const fixed = (locations: DocumentLocation[], message?: string) =>
  defineLocations({ locations, message, tone: message ? "positive" : undefined });

export const resolve: PresentationPluginOptions["resolve"] = {
  locations: {
    // One-off pages.
    homePage: fixed([HOME]),
    aboutPage: fixed([ABOUT]),
    teamPage: fixed([TEAM]),
    missionsPage: fixed([MISSIONS, PAST_PROJECTS]),
    opportunitiesPage: fixed([OPPORTUNITIES]),
    sponsorsPage: fixed([SPONSORS]),
    contactPage: fixed([CONTACT]),
    siteSettings: fixed(
      [HOME, CONTACT],
      "Used on every page: the closing banner and footer. The contact details also fill the Contact page.",
    ),

    // Lists.
    mission: defineLocations({
      select: { title: "title", slug: "slug.current" },
      resolve: (doc) => ({
        locations: [
          ...(doc?.slug ? [{ title: doc.title || "Untitled mission", href: `/missions/${doc.slug}` }] : []),
          MISSIONS,
        ],
        // (Missions are also listed in the Missions menu at the top of every page.)
      }),
    }),
    pastProject: fixed([PAST_PROJECTS]),
    person: fixed([TEAM]),
    facility: fixed([FACILITIES]),
    studentRole: fixed([OPPORTUNITIES]),
    workshop: fixed([OPPORTUNITIES]),
    sponsor: defineLocations({
      select: { showOnHomepage: "showOnHomepage" },
      resolve: (doc) => ({
        // The home page shows the first 8 sponsors that aren't hidden from it.
        locations: doc?.showOnHomepage === false ? [SPONSORS] : [SPONSORS, HOME],
      }),
    }),
  },

  mainDocuments: defineDocuments([
    { route: "/", filter: `_id == "homePage"` },
    { route: "/about", filter: `_id == "aboutPage"` },
    { route: "/about/team", filter: `_id == "teamPage"` },
    { route: "/missions", filter: `_id == "missionsPage"` },
    { route: "/missions/past-projects", filter: `_id == "missionsPage"` },
    { route: "/missions/:slug", filter: `_type == "mission" && slug.current == $slug` },
    { route: "/opportunities", filter: `_id == "opportunitiesPage"` },
    { route: "/sponsors", filter: `_id == "sponsorsPage"` },
    { route: "/contact", filter: `_id == "contactPage"` },
  ]),
};
