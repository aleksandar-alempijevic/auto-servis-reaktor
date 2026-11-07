import type { StructureResolver } from "sanity/structure"

// Lists every singleton registered in sanity.config.ts, in registration order.
export const structure: StructureResolver = (S) => S.list().title("Sadržaj").singletons()
