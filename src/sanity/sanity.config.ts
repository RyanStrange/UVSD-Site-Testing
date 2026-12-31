"use client";

// The studio config holds functions (validation rules and so on), so it has to be
// client code. The /studio page passes it to <NextStudio>.
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { apiVersion, dataset, projectId } from "./env";
import { schemaTypes } from "./schemaTypes";

export default defineConfig({
  name: "default",
  title: "UVSD Website",
  basePath: "/studio",

  projectId,
  dataset,

  plugins: [structureTool(), visionTool({ defaultApiVersion: apiVersion })],

  schema: {
    types: schemaTypes,
  },
});
