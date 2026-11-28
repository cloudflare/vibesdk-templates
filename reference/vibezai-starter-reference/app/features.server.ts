import type { ServerFeature } from "../shared/feature";
import { notesFeature } from "../features/notes";

/** The server half of every feature. Add a feature here to create its tables and mount its routes. */
export const serverFeatures: readonly ServerFeature[] = [notesFeature];
