"use client"

import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"
import { visionTool } from "@sanity/vision"
import { apiVersion, dataset, projectId } from "./sanity/env"
import { schemaTypes, singletons } from "./sanity/schemaTypes"
import { structure } from "./sanity/structure"

export default defineConfig({
  name: "default",
  title: "Auto Servis Reaktor",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [
    structureTool({ structure }),
    // The GROQ playground is for development, not for the shop owner.
    ...(process.env.NODE_ENV === "development" ? [visionTool({ defaultApiVersion: apiVersion })] : []),
  ],
  schema: { types: schemaTypes },
  document: {
    singletons,
    // Deleting or unpublishing a singleton would take that part of the site down.
    actions: (actions, { singleton }) =>
      singleton ? actions.filter(({ action }) => action !== "delete" && action !== "unpublish") : actions,
  },
})
