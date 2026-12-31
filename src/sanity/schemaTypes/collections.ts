import { defineArrayMember, defineField, defineType } from "sanity";
import { imageField } from "./objects";

// Content that comes in lists: each item is its own document, so admins can
// add, reorder (with the Order field) and remove them freely.

const orderField = defineField({
  name: "order",
  title: "Order",
  description: "Lower numbers are shown first.",
  type: "number",
  initialValue: 0,
});

const orderings = [
  {
    title: "Display order",
    name: "orderAsc",
    by: [{ field: "order", direction: "asc" as const }],
  },
];

export const pastProjectType = defineType({
  name: "pastProject",
  title: "Past project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    imageField("image", "Image", {
      description: "Optional. Also used on the matching home page project card. Without one, a UVSD logo card shows.",
    }),
    defineField({
      name: "status",
      title: "Status label",
      description: "For example, Past project.",
      type: "string",
    }),
    orderField,
  ],
  orderings,
  preview: { select: { title: "title", subtitle: "status", media: "image" } },
});

export const personType = defineType({
  name: "person",
  title: "Team member",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "position", title: "Position", type: "string" }),
    defineField({ name: "discipline", title: "Discipline", type: "string" }),
    defineField({
      name: "year",
      title: "Year",
      description: "For example, 3rd Year or Class of 2024.",
      type: "string",
    }),
    defineField({
      name: "category",
      title: "Section",
      type: "string",
      options: {
        list: [
          { title: "Executive Team", value: "executive" },
          { title: "Technical Leads", value: "technical-lead" },
          { title: "General Members", value: "general-member" },
          { title: "Alumni", value: "alumni" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "image", title: "Photo", type: "image", options: { hotspot: true } }),
    defineField({ name: "linkedIn", title: "LinkedIn profile", type: "url" }),
    orderField,
  ],
  orderings,
  preview: { select: { title: "name", subtitle: "position", media: "image" } },
});

export const facilityType = defineType({
  name: "facility",
  title: "Facility",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    defineField({
      name: "image",
      title: "Background image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "details",
      title: "Detail tags",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    orderField,
  ],
  orderings,
  preview: { select: { title: "name", media: "image" } },
});

export const studentRoleType = defineType({
  name: "studentRole",
  title: "Student role",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name" },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    imageField("image", "Image"),
    orderField,
  ],
  orderings,
  preview: { select: { title: "name", media: "image" } },
});

export const workshopType = defineType({
  name: "workshop",
  title: "Workshop",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name" },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    imageField("image", "Image"),
    defineField({ name: "category", title: "Category", type: "string" }),
    orderField,
  ],
  orderings,
  preview: { select: { title: "name", subtitle: "category", media: "image" } },
});

export const sponsorType = defineType({
  name: "sponsor",
  title: "Sponsor",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "websiteUrl", title: "Website", type: "url" }),
    defineField({
      name: "showOnHomepage",
      title: "Show on the home page",
      description: "The home page shows up to 8 sponsors.",
      type: "boolean",
      initialValue: true,
    }),
    orderField,
  ],
  orderings,
  preview: { select: { title: "name", media: "logo" } },
});


export const collectionTypes = [
  pastProjectType,
  personType,
  facilityType,
  studentRoleType,
  workshopType,
  sponsorType,
];
