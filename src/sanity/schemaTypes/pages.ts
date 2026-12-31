import { defineArrayMember, defineField, defineType } from "sanity";
import { hrefField, imageField } from "./objects";

// One-off documents: each exists exactly once and holds the text and images
// for one page (or for the whole site). The studio sidebar lists them by name
// and doesn't let editors create or delete them.

function intro(name: string, title: string, description?: string) {
  return defineField({ name, title, description, type: "sectionIntro" });
}

function titled(name: string, title: string) {
  return defineField({ name, title, type: "titledText" });
}

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  groups: [
    { name: "general", title: "General", default: true },
    { name: "contact", title: "Contact details" },
    { name: "cta", title: "Join banner" },
  ],
  fields: [
    defineField({ name: "name", title: "Site name", type: "string", group: "general" }),
    defineField({
      name: "description",
      title: "Description",
      description: "Shown in the footer.",
      type: "text",
      rows: 2,
      group: "general",
    }),
    defineField({
      name: "contact",
      title: "Contact details",
      description: "Used in the footer, the contact page and the sponsors page. Leave a field empty to hide that link.",
      type: "object",
      group: "contact",
      fields: [
        defineField({ name: "generalEmail", title: "General email", type: "string" }),
        defineField({ name: "managementEmail", title: "Management email", type: "string" }),
        defineField({ name: "sponsorEmail", title: "Sponsorship email", type: "string" }),
        defineField({ name: "instagramUrl", title: "Instagram", type: "url" }),
        defineField({ name: "linkedinUrl", title: "LinkedIn", type: "url" }),
        defineField({ name: "joinFormUrl", title: "Sign-up form", type: "url" }),
      ],
    }),
    defineField({
      name: "cta",
      title: "Join banner",
      description: "The banner above the footer on every page.",
      type: "object",
      group: "cta",
      fields: [
        defineField({ name: "eyebrow", title: "Label", type: "string" }),
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({ name: "body", title: "Text", type: "text", rows: 3 }),
        defineField({ name: "buttonLabel", title: "Button text", type: "string" }),
        hrefField("buttonHref", "Button link"),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});

export const homePageType = defineType({
  name: "homePage",
  title: "Home page",
  type: "document",
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "featured", title: "Featured projects" },
    { name: "groundStations", title: "Ground stations" },
    { name: "projects", title: "More projects" },
    { name: "sponsors", title: "Sponsors" },
    { name: "join", title: "Join" },
  ],
  fields: [
    defineField({
      name: "hero",
      title: "Hero",
      type: "object",
      group: "hero",
      fields: [
        defineField({ name: "eyebrow", title: "Label", type: "string" }),
        defineField({ name: "title", title: "Title", type: "string" }),
        imageField("image", "Background image"),
        defineField({
          name: "links",
          title: "Buttons",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "heroLink",
              fields: [
                defineField({ name: "label", title: "Text", type: "string" }),
                hrefField(),
                defineField({
                  name: "primary",
                  title: "Highlighted",
                  description: "Shows the button in solid blue.",
                  type: "boolean",
                  initialValue: false,
                }),
              ],
              preview: { select: { title: "label", subtitle: "href" } },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "featuredProjects",
      title: "Featured projects",
      description: "The large image and text blocks under the hero. They're numbered 01, 02, … in this order.",
      type: "array",
      group: "featured",
      of: [
        defineArrayMember({
          type: "object",
          name: "featuredProject",
          fields: [
            defineField({ name: "eyebrow", title: "Label", type: "string" }),
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "description", title: "Text", type: "text", rows: 3 }),
            imageField("image", "Image", {
              description:
                "Optional. Without one, the photo from the linked mission is used, or a UVSD logo panel.",
            }),
            hrefField(),
            defineField({ name: "buttonText", title: "Link text", type: "string" }),
            defineField({
              name: "alignment",
              title: "Image side",
              type: "string",
              options: {
                list: [
                  { title: "Image on the left", value: "left" },
                  { title: "Image on the right", value: "right" },
                ],
                layout: "radio",
              },
              initialValue: "left",
            }),
          ],
          preview: { select: { title: "title", subtitle: "eyebrow", media: "image" } },
        }),
      ],
    }),
    { ...intro("groundStationsIntro", "Ground stations section"), group: "groundStations" },
    defineField({
      name: "groundStations",
      title: "Ground station cards",
      type: "array",
      group: "groundStations",
      of: [defineArrayMember({ type: "titledText" })],
    }),
    { ...intro("projectsIntro", "More projects section"), group: "projects" },
    defineField({
      name: "projects",
      title: "Project cards",
      description: "Numbered 01, 02, … in this order.",
      type: "array",
      group: "projects",
      of: [defineArrayMember({ type: "titledText" })],
    }),
    { ...intro("sponsorsIntro", "Sponsors section"), group: "sponsors" },
    { ...intro("joinIntro", "Join section"), group: "join" },
    { ...imageField("joinImage", "Join section background photo", { description: "Optional. A team photo works best, shown dimmed behind the text. Without one, the background is plain." }), group: "join" },
  ],
  preview: { prepare: () => ({ title: "Home page" }) },
});

export const missionsPageType = defineType({
  name: "missionsPage",
  title: "Missions pages",
  type: "document",
  groups: [
    { name: "hub", title: "Mission hub", default: true },
    { name: "past", title: "Past projects" },
  ],
  fields: [
    { ...intro("hubHero", "Hero"), group: "hub" },
    { ...intro("hubFeatured", "Featured missions section", "The label isn't used here."), group: "hub" },
    { ...intro("pastHero", "Hero"), group: "past" },
    { ...intro("pastArchive", "Project archive section", "The label isn't used here."), group: "past" },
  ],
  preview: { prepare: () => ({ title: "Missions pages" }) },
});

export const aboutPageType = defineType({
  name: "aboutPage",
  title: "About page",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "subtitle", title: "Subtitle", type: "string" }),
    defineField({ name: "heroImage", title: "Hero image", type: "image", options: { hotspot: true } }),
    titled("overview", "Overview"),
    defineField({ name: "navigationHeading", title: "Cards heading", type: "string" }),
    defineField({
      name: "navigation",
      title: "Cards",
      description: "The image cards linking to other About pages.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "aboutCard",
          fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "description", title: "Text", type: "text", rows: 2 }),
            hrefField(),
            defineField({ name: "image", title: "Image", type: "image", options: { hotspot: true } }),
          ],
          preview: { select: { title: "title", subtitle: "href", media: "image" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "About page" }) },
});

export const teamPageType = defineType({
  name: "teamPage",
  title: "Team page",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 3 }),
    defineField({ name: "groupPhoto", title: "Group photo", type: "image", options: { hotspot: true } }),
    defineField({
      name: "sectionTitles",
      title: "Section headings",
      description: "Team members are listed under these, by their Section.",
      type: "object",
      fields: [
        defineField({ name: "executive", title: "Executive Team", type: "string" }),
        defineField({ name: "technicalLead", title: "Technical Leads", type: "string" }),
        defineField({ name: "generalMember", title: "General Members", type: "string" }),
        defineField({ name: "alumni", title: "Alumni", type: "string" }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Team page" }) },
});

export const opportunitiesPageType = defineType({
  name: "opportunitiesPage",
  title: "Opportunities page",
  type: "document",
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "roles", title: "Roles" },
    { name: "workshops", title: "Workshops" },
    { name: "pathways", title: "Pathways" },
    { name: "employment", title: "Employment" },
    { name: "meetings", title: "Meetings" },
  ],
  fields: [
    defineField({
      name: "hero",
      title: "Hero",
      type: "object",
      group: "hero",
      fields: [
        defineField({ name: "eyebrow", title: "Label", type: "string" }),
        defineField({ name: "title", title: "Title", type: "string" }),
        defineField({ name: "subtitle", title: "Subtitle", type: "text", rows: 2 }),
        imageField("image", "Background image"),
      ],
    }),
    defineField({
      name: "signupUrl",
      title: "Join button link",
      description: "Where the hero's Join the Team button goes. Leave empty to scroll down the page instead.",
      type: "string",
      group: "hero",
    }),
    { ...intro("rolesIntro", "Roles section"), group: "roles" },
    defineField({ name: "rolesFootnote", title: "Note under the roles", type: "string", group: "roles" }),
    { ...intro("workshopsIntro", "Workshops section"), group: "workshops" },
    { ...intro("pathwaysIntro", "Pathways section"), group: "pathways" },
    { ...titled("coOpPathway", "Co-op card"), group: "pathways" },
    { ...titled("researchPathway", "Research card"), group: "pathways" },
    defineField({
      name: "employment",
      title: "Employment",
      type: "object",
      group: "employment",
      fields: [
        defineField({ name: "eyebrow", title: "Label", type: "string" }),
        defineField({ name: "title", title: "Heading", type: "string" }),
        defineField({ name: "description", title: "Text", type: "text", rows: 3 }),
        defineField({
          name: "opportunities",
          title: "Opportunities",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "employmentOpportunity",
              fields: [
                defineField({ name: "title", title: "Title", type: "string" }),
                defineField({ name: "description", title: "Text", type: "text", rows: 2 }),
                defineField({ name: "url", title: "Link", type: "url" }),
              ],
            }),
          ],
        }),
        defineField({
          name: "emptyText",
          title: "Text when there are none",
          type: "string",
        }),
      ],
    }),
    { ...intro("meetingsIntro", "Meetings section"), group: "meetings" },
    defineField({
      name: "meetings",
      title: "Meeting details",
      description: "Empty details show as Details coming soon.",
      type: "object",
      group: "meetings",
      fields: [
        defineField({ name: "schedule", title: "Schedule", type: "string" }),
        defineField({ name: "location", title: "Location", type: "string" }),
        defineField({ name: "calendarUrl", title: "Calendar link", type: "url" }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Opportunities page" }) },
});

export const sponsorsPageType = defineType({
  name: "sponsorsPage",
  title: "Sponsors page",
  type: "document",
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "sponsors", title: "Sponsors" },
    { name: "impact", title: "Impact" },
    { name: "donate", title: "Donate" },
    { name: "become", title: "Become a sponsor" },
  ],
  fields: [
    { ...intro("hero", "Hero"), group: "hero" },
    { ...intro("sponsorsIntro", "Sponsors section"), group: "sponsors" },
    { ...intro("impactIntro", "Impact section"), group: "impact" },
    defineField({
      name: "supportAreas",
      title: "Support areas",
      description: "Numbered 01, 02, … in this order.",
      type: "array",
      group: "impact",
      of: [defineArrayMember({ type: "titledText" })],
    }),
    { ...intro("donateIntro", "Donate section"), group: "donate" },
    defineField({
      name: "donationUrl",
      title: "Donation link",
      description: "Leave empty to show the button greyed out.",
      type: "url",
      group: "donate",
    }),
    { ...intro("becomeIntro", "Become a sponsor section"), group: "become" },
    defineField({
      name: "contactEmail",
      title: "Contact email",
      description: "For the Contact UVSD button. Leave empty to show it greyed out.",
      type: "string",
      group: "become",
    }),
    defineField({
      name: "sponsorshipPackageUrl",
      title: "Sponsorship package link",
      description: "Leave empty to show the button greyed out.",
      type: "url",
      group: "become",
    }),
  ],
  preview: { prepare: () => ({ title: "Sponsors page" }) },
});

export const contactPageType = defineType({
  name: "contactPage",
  title: "Contact page",
  type: "document",
  fields: [
    intro("hero", "Hero"),
    intro("optionsIntro", "Contact options section"),
    defineField({
      name: "cards",
      title: "Contact cards",
      description: "The links in each card come from Site settings → Contact details.",
      type: "object",
      fields: [
        titled("general", "General inquiries"),
        titled("join", "Join UVSD"),
        titled("sponsorship", "Sponsorship"),
        titled("instagram", "Instagram"),
        titled("linkedin", "LinkedIn"),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Contact page" }) },
});

export const pageTypes = [
  siteSettingsType,
  homePageType,
  missionsPageType,
  aboutPageType,
  teamPageType,
  opportunitiesPageType,
  sponsorsPageType,
  contactPageType,
];

// Each one-off document is stored under an ID equal to its type name.
export const singletonTypes = new Set<string>(pageTypes.map((type) => type.name));
