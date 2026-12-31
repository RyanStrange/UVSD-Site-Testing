"use client";

// The studio config holds functions (validation rules and so on), so it has to be
// client code. The /studio page passes it to <NextStudio>.
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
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

  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: apiVersion })],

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
