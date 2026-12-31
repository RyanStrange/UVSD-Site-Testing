import { loadEnvConfig } from "@next/env";
import { defineCliConfig } from "sanity/cli";

// Config for the Sanity command line (npx sanity ...): dataset backups,
// imports and running scripts with `sanity exec`. Loads .env.local the same
// way Next does, so it uses the same project and dataset as the site.
loadEnvConfig(process.cwd());

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  },
});
