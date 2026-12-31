"use client";

// The studio config holds functions (validation rules and so on), so it has to be
// client code. The /studio page passes it to <NextStudio>.
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { presentationTool } from "sanity/presentation";
import { resolve } from "./presentation";
import { apiVersion, dataset, projectId } from "./env";
import { schemaTypes } from "./schemaTypes";
import { singletonTypes } from "./schemaTypes/pages";
import { structure } from "./structure";

export default defineConfig({
  name: "default",
  title: "UVSD Website",
  basePath: "/studio",

  projectId,
  dataset,

  plugins: [
    structureTool({ structure }),
    // Live preview of the site beside the editor, with click-to-edit, and a
    // "Used on" banner on each document linking to the pages that show it.
    presentationTool({
      title: "Preview",
      resolve,
      previewUrl: {
        previewMode: {
          enable: "/api/draft-mode/enable",
          disable: "/api/draft-mode/disable",
        },
      },
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],

  schema: {
    types: schemaTypes,
    // One-off page documents can't be created from the "+" menu.
    templates: (templates) =>
      templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },

  document: {
    // ...and can't be duplicated or deleted, only edited and published.
    actions: (actions, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? actions.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action))
        : actions,
  },
});
