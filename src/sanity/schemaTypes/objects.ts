import { defineField, defineType } from "sanity";

// Reusable building blocks for the page schemas.

// The small label, heading and paragraph that open most sections on the site.
export const sectionIntroType = defineType({
  name: "sectionIntro",
  title: "Section intro",
  type: "object",
  options: { collapsible: true, collapsed: false },
  fields: [
    defineField({
      name: "eyebrow",
      title: "Label",
      description: "The small uppercase text above the heading.",
      type: "string",
    }),
    defineField({ name: "heading", title: "Heading", type: "string" }),
    defineField({ name: "body", title: "Text", type: "text", rows: 3 }),
  ],
});

// A title and description pair, used for simple cards and list items.
export const titledTextType = defineType({
  name: "titledText",
  title: "Title and text",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "description", title: "Text", type: "text", rows: 3 }),
    // Only the home page's cards (ground stations, more projects) show a photo.
    {
      ...imageField("image", "Image", {
        description:
          "Optional. Project cards borrow the matching past project's photo; without any, a UVSD logo card shows.",
      }),
      hidden: ({ document }: { document?: { _type?: string } }) => document?._type !== "homePage",
    },
  ],
  preview: { select: { title: "title", subtitle: "description", media: "image" } },
});

export const objectTypes = [sectionIntroType, titledTextType];

// An image field with alternative text (and optionally a caption).
export function imageField(
  name: string,
  title: string,
  options: { caption?: boolean; description?: string } = {},
) {
  return defineField({
    name,
    title,
    description: options.description,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Alternative text",
        description: "Describes the image for screen readers.",
        type: "string",
      }),
      ...(options.caption
        ? [defineField({ name: "caption", title: "Caption", type: "string" })]
        : []),
    ],
  });
}

// A link to a page on this site (like /missions) or a full web address.
export function hrefField(name = "href", title = "Link") {
  return defineField({
    name,
    title,
    description: "A page on this site, like /missions, or a full address starting with https://.",
    type: "string",
  });
}
